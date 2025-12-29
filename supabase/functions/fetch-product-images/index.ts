import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ProductImageRequest {
  productName: string;
  category: 'phone' | 'laptop' | 'tablet' | 'wearable' | 'console';
}

interface ProductImageResult {
  productName: string;
  imageUrl: string | null;
  source: string;
  error?: string;
}

// Search Firecrawl for product image
async function searchProductImage(
  productName: string, 
  site: string, 
  apiKey: string
): Promise<{ imageUrl: string | null; source: string }> {
  try {
    const query = `${productName} site:${site}`;
    console.log(`Searching: ${query}`);
    
    const response = await fetch('https://api.firecrawl.dev/v1/search', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        limit: 3,
        scrapeOptions: { formats: ['markdown'] }
      }),
    });

    const result = await response.json();
    console.log(`Search result for ${productName}:`, JSON.stringify(result).substring(0, 500));

    if (result.success && result.data && result.data.length > 0) {
      for (const item of result.data) {
        const imageUrl = item.metadata?.ogImage || item.metadata?.image;
        if (imageUrl && imageUrl.startsWith('http')) {
          return { imageUrl, source: site };
        }
      }
    }
    
    return { imageUrl: null, source: site };
  } catch (error) {
    console.error(`Error searching ${site} for ${productName}:`, error);
    return { imageUrl: null, source: site };
  }
}

// Scrape GSMArena directly for phone images
async function scrapeGSMArenaImage(productName: string, apiKey: string): Promise<string | null> {
  try {
    // Clean product name for search
    const cleanName = productName
      .replace(/\s*\(\d{4}\)\s*/g, '') // Remove year in parentheses
      .replace(/\s+/g, ' ')
      .trim();
    
    const query = `${cleanName} specifications site:gsmarena.com`;
    console.log(`GSMArena search: ${query}`);
    
    const response = await fetch('https://api.firecrawl.dev/v1/search', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        limit: 5,
      }),
    });

    const result = await response.json();
    
    if (result.success && result.data && result.data.length > 0) {
      // Find the specs page URL
      const specsPage = result.data.find((item: any) => 
        item.url && item.url.includes('gsmarena.com') && 
        (item.url.includes('.php') || item.url.includes('-'))
      );
      
      if (specsPage?.url) {
        console.log(`Found GSMArena page: ${specsPage.url}`);
        
        // Now scrape that page
        const scrapeResponse = await fetch('https://api.firecrawl.dev/v1/scrape', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            url: specsPage.url,
            formats: ['markdown'],
          }),
        });
        
        const scrapeResult = await scrapeResponse.json();
        const data = scrapeResult.data || scrapeResult;
        
        if (data.metadata?.ogImage) {
          return data.metadata.ogImage;
        }
      }
    }
    
    return null;
  } catch (error) {
    console.error(`Error scraping GSMArena for ${productName}:`, error);
    return null;
  }
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('FIRECRAWL_API_KEY');
    if (!apiKey) {
      console.error('FIRECRAWL_API_KEY not configured');
      return new Response(
        JSON.stringify({ error: 'Firecrawl API key not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const body = await req.json();
    const products: ProductImageRequest[] = Array.isArray(body) ? body : [body];
    
    console.log(`Processing ${products.length} products`);
    
    const results: ProductImageResult[] = [];
    
    for (const product of products) {
      const { productName, category } = product;
      console.log(`\nFetching image for: ${productName} (${category})`);
      
      let imageUrl: string | null = null;
      let source = '';
      
      if (category === 'phone') {
        // Try GSMArena first for phones
        imageUrl = await scrapeGSMArenaImage(productName, apiKey);
        source = 'gsmarena.com';
        
        // Fallback to Newegg if GSMArena fails
        if (!imageUrl) {
          const neweggResult = await searchProductImage(productName, 'newegg.com', apiKey);
          imageUrl = neweggResult.imageUrl;
          source = neweggResult.source;
        }
      } else {
        // For other categories, try Newegg first
        const neweggResult = await searchProductImage(productName, 'newegg.com', apiKey);
        imageUrl = neweggResult.imageUrl;
        source = neweggResult.source;
        
        // Fallback to Amazon
        if (!imageUrl) {
          const amazonResult = await searchProductImage(productName, 'amazon.com', apiKey);
          imageUrl = amazonResult.imageUrl;
          source = amazonResult.source;
        }
      }
      
      results.push({
        productName,
        imageUrl,
        source,
        error: imageUrl ? undefined : 'No image found'
      });
      
      console.log(`Result for ${productName}: ${imageUrl ? 'Found' : 'Not found'}`);
      
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    return new Response(
      JSON.stringify({ results }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
    
  } catch (error) {
    console.error('Error in fetch-product-images:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Failed to fetch product images' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
