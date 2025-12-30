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
const MAX_REQUESTS = 20;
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

// Whitelist of allowed retailer domains
const ALLOWED_DOMAINS = [
  'amazon.com',
  'bestbuy.com',
  'newegg.com',
  'bhphotovideo.com',
  'bhphoto.com',
  'microcenter.com',
  'walmart.com',
  'target.com',
  'gsmarena.com'
];

interface ProductData {
  title: string;
  price: string;
  image: string;
  link: string;
  retailer: string;
  description?: string;
}

// Direct HTTP call to Firecrawl API (no SDK)
async function firecrawlScrape(url: string, apiKey: string): Promise<any> {
  const response = await fetch('https://api.firecrawl.dev/v1/scrape', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      url,
      formats: ['markdown'],
      onlyMainContent: true,
    }),
  });
  return response.json();
}

// Direct HTTP call to Firecrawl search API
async function firecrawlSearch(query: string, apiKey: string, limit: number = 2): Promise<any> {
  const response = await fetch('https://api.firecrawl.dev/v1/search', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      limit,
      scrapeOptions: { formats: ['markdown'] }
    }),
  });
  return response.json();
}

// Validate URL is from allowed domains
function isAllowedUrl(url: string): boolean {
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname.toLowerCase();
    return ALLOWED_DOMAINS.some(domain => hostname.includes(domain));
  } catch {
    return false;
  }
}

// Check if hostname resolves to private/internal IP ranges
function isPrivateOrReservedHostname(hostname: string): boolean {
  const privatePatterns = [
    /^localhost$/i,
    /^127\./,
    /^10\./,
    /^172\.(1[6-9]|2[0-9]|3[01])\./,
    /^192\.168\./,
    /^169\.254\./,
    /^0\./,
    /^::1$/,
    /^fc00:/i,
    /^fe80:/i,
    /^fd/i,
  ];
  return privatePatterns.some(pattern => pattern.test(hostname));
}

// Validate and sanitize URL
function validateUrl(url: string): { valid: boolean; error?: string; sanitizedUrl?: string } {
  if (!url || typeof url !== 'string') {
    return { valid: false, error: 'URL is required' };
  }

  const trimmedUrl = url.trim();
  if (trimmedUrl.length > 2048) {
    return { valid: false, error: 'URL is too long' };
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(trimmedUrl);
  } catch {
    return { valid: false, error: 'Invalid URL format' };
  }

  // Only allow http and https protocols
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    return { valid: false, error: 'Only HTTP and HTTPS protocols are allowed' };
  }

  // Block private/internal IP addresses
  if (isPrivateOrReservedHostname(parsedUrl.hostname)) {
    return { valid: false, error: 'Access to private or internal addresses is not allowed' };
  }

  // Check if domain is in whitelist
  if (!isAllowedUrl(trimmedUrl)) {
    return { 
      valid: false, 
      error: `Domain not allowed. Supported retailers: ${ALLOWED_DOMAINS.join(', ')}` 
    };
  }

  return { valid: true, sanitizedUrl: trimmedUrl };
}

// Validate and sanitize search query
function validateSearchQuery(query: string): { valid: boolean; error?: string; sanitizedQuery?: string } {
  if (!query || typeof query !== 'string') {
    return { valid: false, error: 'Search query is required' };
  }

  const trimmedQuery = query.trim();
  if (trimmedQuery.length === 0) {
    return { valid: false, error: 'Search query cannot be empty' };
  }

  if (trimmedQuery.length > 200) {
    return { valid: false, error: 'Search query is too long (max 200 characters)' };
  }

  // Remove potentially dangerous characters while preserving search functionality
  const sanitizedQuery = trimmedQuery
    .replace(/[<>\"'`;\\]/g, '')
    .substring(0, 200);

  return { valid: true, sanitizedQuery };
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
  if (domain.includes('gsmarena')) return 'GSMArena';
  return 'Unknown';
}

function extractProductData(scrapeResult: any, url: string): ProductData {
  const retailer = detectRetailer(url);
  const data = scrapeResult.data || scrapeResult;
  const metadata = data.metadata || {};
  
  // Extract title from metadata or markdown
  let title = metadata.title || metadata.ogTitle || '';
  
  // Clean up title (remove retailer name suffixes)
  title = title.replace(/\s*[-|:]\s*(Amazon|Best Buy|Newegg|B&H|Micro Center|Walmart|Target).*$/i, '').trim();
  
  // Extract price from markdown content
  const markdown = data.markdown || '';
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
  const origin = req.headers.get('origin');
  const corsHeaders = getCorsHeaders(origin);

  // Handle CORS preflight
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

    const { url, searchQuery } = body;
    console.log(`Received request from IP ${clientIp}:`, { hasUrl: !!url, hasSearchQuery: !!searchQuery });

    if (searchQuery) {
      // Validate search query
      const queryValidation = validateSearchQuery(searchQuery);
      if (!queryValidation.valid) {
        console.warn('Invalid search query:', queryValidation.error);
        return new Response(
          JSON.stringify({ error: queryValidation.error }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      console.log('Searching for:', queryValidation.sanitizedQuery);
      const searchQueries = [
        `${queryValidation.sanitizedQuery} site:amazon.com`,
        `${queryValidation.sanitizedQuery} site:bestbuy.com`,
        `${queryValidation.sanitizedQuery} site:newegg.com`,
      ];

      const results: ProductData[] = [];
      
      for (const query of searchQueries) {
        try {
          const searchResult = await firecrawlSearch(query, apiKey, 2);
          
          if (searchResult.success && searchResult.data) {
            for (const result of searchResult.data) {
              if (result.url && isAllowedUrl(result.url)) {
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
      // Validate URL
      const urlValidation = validateUrl(url);
      if (!urlValidation.valid) {
        console.warn('Invalid URL:', urlValidation.error);
        return new Response(
          JSON.stringify({ error: urlValidation.error }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      console.log('Scraping URL:', urlValidation.sanitizedUrl);
      const scrapeResult = await firecrawlScrape(urlValidation.sanitizedUrl!, apiKey);

      if (!scrapeResult.success) {
        console.error('Scrape failed:', scrapeResult);
        return new Response(
          JSON.stringify({ error: 'Failed to fetch product information' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      const productData = extractProductData(scrapeResult, urlValidation.sanitizedUrl!);
      console.log('Product data extracted successfully');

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
    console.error('Error processing request:', error);
    return new Response(
      JSON.stringify({ error: 'An error occurred while processing your request' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
