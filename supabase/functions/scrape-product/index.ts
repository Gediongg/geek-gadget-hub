import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import FirecrawlApp from "https://esm.sh/@mendable/firecrawl-js@4.7.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ProductData {
  title: string;
  price: string;
  image: string;
  link: string;
  retailer: string;
  description?: string;
}

function detectRetailer(url: string): string {
  const domain = new URL(url).hostname.toLowerCase();
  if (domain.includes('amazon')) return 'Amazon';
  if (domain.includes('bestbuy')) return 'Best Buy';
  if (domain.includes('newegg')) return 'Newegg';
  if (domain.includes('bhphotovideo') || domain.includes('bhphoto')) return 'B&H Photo Video';
  if (domain.includes('microcenter')) return 'Micro Center';
  if (domain.includes('walmart')) return 'Walmart';
  if (domain.includes('target')) return 'Target';
  return 'Unknown';
}

function extractProductData(scrapeResult: any, url: string): ProductData {
  const retailer = detectRetailer(url);
  const metadata = scrapeResult.metadata || {};
  
  // Extract title from metadata or markdown
  let title = metadata.title || metadata.ogTitle || '';
  
  // Clean up title (remove retailer name suffixes)
  title = title.replace(/\s*[-|:]\s*(Amazon|Best Buy|Newegg|B&H|Micro Center|Walmart|Target).*$/i, '').trim();
  
  // Extract price from markdown content
  const markdown = scrapeResult.markdown || '';
  let price = '';
  
  // Common price patterns
  const pricePatterns = [
    /\$[\d,]+\.?\d*/g,
    /USD\s*[\d,]+\.?\d*/gi,
    /Price:\s*\$?[\d,]+\.?\d*/gi,
  ];
  
  for (const pattern of pricePatterns) {
    const matches = markdown.match(pattern);
    if (matches && matches.length > 0) {
      // Get the first reasonable price (not too high, not too low)
      for (const match of matches) {
        const cleanPrice = match.replace(/[^\d.]/g, '');
        const numPrice = parseFloat(cleanPrice);
        if (numPrice > 0 && numPrice < 100000) {
          price = `$${numPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
          break;
        }
      }
      if (price) break;
    }
  }
  
  // Extract image
  let image = metadata.ogImage || metadata.image || '';
  
  // Extract description
  let description = metadata.description || metadata.ogDescription || '';
  description = description.substring(0, 200);
  
  return {
    title: title || 'Product Title Not Found',
    price: price || 'Price Not Available',
    image: image,
    link: url,
    retailer,
    description,
  };
}

serve(async (req) => {
  // Handle CORS preflight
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

    const { url, searchQuery } = await req.json();
    console.log('Received request:', { url, searchQuery });

    const firecrawl = new FirecrawlApp({ apiKey });

    if (searchQuery) {
      // Search for products across multiple retailers
      console.log('Searching for:', searchQuery);
      const searchQueries = [
        `${searchQuery} site:amazon.com`,
        `${searchQuery} site:bestbuy.com`,
        `${searchQuery} site:newegg.com`,
      ];

      const results: ProductData[] = [];
      
      for (const query of searchQueries) {
        try {
          const searchResult = await firecrawl.search(query, {
            limit: 2,
            scrapeOptions: { formats: ['markdown'] }
          });
          
          if (searchResult.success && searchResult.data) {
            for (const result of searchResult.data) {
              if (result.url) {
                results.push({
                  title: result.title || 'Unknown Product',
                  price: 'Click to view price',
                  image: result.metadata?.ogImage || '',
                  link: result.url,
                  retailer: detectRetailer(result.url),
                  description: result.description || '',
                });
              }
            }
          }
        } catch (e) {
          console.error('Search error for query:', query, e);
        }
      }

      return new Response(
        JSON.stringify({ products: results }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (url) {
      // Scrape a specific product URL
      console.log('Scraping URL:', url);
      const scrapeResult = await firecrawl.scrapeUrl(url, {
        formats: ['markdown'],
        onlyMainContent: true,
      });

      if (!scrapeResult.success) {
        console.error('Scrape failed:', scrapeResult);
        return new Response(
          JSON.stringify({ error: 'Failed to scrape product page' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const productData = extractProductData(scrapeResult, url);
      console.log('Extracted product data:', productData);

      return new Response(
        JSON.stringify({ product: productData }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ error: 'Please provide a URL or search query' }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'An error occurred' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
