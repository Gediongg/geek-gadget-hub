import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// Allowed origins for CORS - restrict to your domains
const ALLOWED_ORIGINS = [
  'https://xqfxfqsgzfjxmnczxeto.lovableproject.com',
  'https://lovable.dev',
  'http://localhost:8080',
  'http://localhost:8081',
  'http://localhost:5173',
  'http://localhost:3000'
];

function getCorsHeaders(origin: string | null): Record<string, string> {
  const isAllowed = origin && ALLOWED_ORIGINS.some(allowed => 
    origin === allowed || origin.endsWith('.lovableproject.com') || origin.endsWith('.lovable.app')
  );
  
  return {
    'Access-Control-Allow-Origin': isAllowed ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
}

// Rate limiting: Track requests per IP
const requestCounts = new Map<string, { count: number; resetAt: number }>();
const MAX_REQUESTS = 15;
const WINDOW_MS = 60000; // 1 minute

function rateLimit(identifier: string): boolean {
  const now = Date.now();
  const record = requestCounts.get(identifier);
  
  if (!record || now > record.resetAt) {
    requestCounts.set(identifier, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  
  if (record.count >= MAX_REQUESTS) {
    console.warn(`Rate limit exceeded for IP: ${identifier}`);
    return false;
  }
  
  record.count++;
  return true;
}

// Clean up old entries periodically
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of requestCounts.entries()) {
    if (now > value.resetAt) {
      requestCounts.delete(key);
    }
  }
}, 60000);

// Allowed categories
const ALLOWED_CATEGORIES = ['phone', 'laptop', 'tablet', 'wearable', 'console'] as const;
type Category = typeof ALLOWED_CATEGORIES[number];

interface ProductImageRequest {
  productName: string;
  category: Category;
}

interface ProductImageResult {
  productName: string;
  imageUrl: string | null;
  source: string;
  error?: string;
}

function validateProductRequest(product: any): { valid: boolean; error?: string; sanitized?: ProductImageRequest } {
  if (!product || typeof product !== 'object') {
    return { valid: false, error: 'Invalid product request format' };
  }

  const { productName, category } = product;

  if (!productName || typeof productName !== 'string') {
    return { valid: false, error: 'productName is required and must be a string' };
  }

  const trimmedName = productName.trim();
  if (trimmedName.length === 0) {
    return { valid: false, error: 'productName cannot be empty' };
  }

  if (trimmedName.length > 200) {
    return { valid: false, error: 'productName is too long (max 200 characters)' };
  }

  // Sanitize product name - remove potentially harmful characters
  const sanitizedName = trimmedName.replace(/[<>{}|\\^`]/g, '');

  if (!category || typeof category !== 'string') {
    return { valid: false, error: 'category is required and must be a string' };
  }

  if (!ALLOWED_CATEGORIES.includes(category as Category)) {
    return { valid: false, error: `category must be one of: ${ALLOWED_CATEGORIES.join(', ')}` };
  }

  return {
    valid: true,
    sanitized: {
      productName: sanitizedName,
      category: category as Category
    }
  };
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
    console.log(`Search result for ${productName}: ${result.success ? 'success' : 'failed'}`);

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
  const origin = req.headers.get('origin');
  const corsHeaders = getCorsHeaders(origin);

  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // Rate limiting
  const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
                   req.headers.get('x-real-ip') || 
                   'unknown';
  
  if (!rateLimit(clientIp)) {
    console.warn(`Rate limit exceeded for ${clientIp}`);
    return new Response(
      JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
      { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  try {
    const apiKey = Deno.env.get('FIRECRAWL_API_KEY');
    if (!apiKey) {
      console.error('FIRECRAWL_API_KEY not configured');
      return new Response(
        JSON.stringify({ error: 'Service configuration error' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    let body: any;
    try {
      body = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ error: 'Invalid JSON body' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const rawProducts = Array.isArray(body) ? body : [body];
    
    // Limit batch size to prevent abuse
    const MAX_BATCH_SIZE = 10;
    if (rawProducts.length > MAX_BATCH_SIZE) {
      return new Response(
        JSON.stringify({ error: `Maximum ${MAX_BATCH_SIZE} products per request` }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate all products
    const validatedProducts: ProductImageRequest[] = [];
    for (const product of rawProducts) {
      const validation = validateProductRequest(product);
      if (!validation.valid) {
        return new Response(
          JSON.stringify({ error: validation.error }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      validatedProducts.push(validation.sanitized!);
    }
    
    console.log(`Processing ${validatedProducts.length} products from IP: ${clientIp}`);
    
    const results: ProductImageResult[] = [];
    
    for (const product of validatedProducts) {
      const { productName, category } = product;
      console.log(`Fetching image for: ${productName} (${category})`);
      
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
      
      // Small delay to avoid rate limiting external APIs
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    return new Response(
      JSON.stringify({ results }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
    
  } catch (error) {
    console.error('Error in fetch-product-images:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
