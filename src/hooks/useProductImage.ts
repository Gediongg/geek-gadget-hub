import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { allProductImageSources } from '@/data/productImageSources';

interface ProductImageResult {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const CACHE_KEY_PREFIX = 'product_image_';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

interface CachedImage {
  url: string;
  timestamp: number;
}

function getCachedImage(productTitle: string): string | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY_PREFIX + productTitle);
    if (cached) {
      const parsed: CachedImage = JSON.parse(cached);
      if (Date.now() - parsed.timestamp < CACHE_DURATION) {
        return parsed.url;
      }
    }
  } catch {
    // Ignore cache errors
  }
  return null;
}

function setCachedImage(productTitle: string, url: string): void {
  try {
    const cached: CachedImage = { url, timestamp: Date.now() };
    localStorage.setItem(CACHE_KEY_PREFIX + productTitle, JSON.stringify(cached));
  } catch {
    // Ignore cache errors
  }
}

export function useProductImage(
  productTitle: string,
  fallbackImage: string,
  preferredSource: 'newegg' | 'gsmarena' = 'newegg'
): ProductImageResult {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function fetchImage() {
      // Check cache first
      const cached = getCachedImage(productTitle);
      if (cached) {
        if (mounted) {
          setImageUrl(cached);
          setIsLoading(false);
        }
        return;
      }

      // Get search query for product
      const sources = allProductImageSources[productTitle];
      if (!sources) {
        if (mounted) {
          setImageUrl(fallbackImage);
          setIsLoading(false);
        }
        return;
      }

      const searchQuery = sources[preferredSource] || sources.newegg || sources.gsmarena;
      if (!searchQuery) {
        if (mounted) {
          setImageUrl(fallbackImage);
          setIsLoading(false);
        }
        return;
      }

      try {
        const { data, error: fnError } = await supabase.functions.invoke('scrape-product', {
          body: { searchQuery }
        });

        if (fnError) throw fnError;

        if (data?.products && data.products.length > 0) {
          // Find the first product with an image
          const productWithImage = data.products.find((p: any) => p.image);
          if (productWithImage?.image) {
            if (mounted) {
              setImageUrl(productWithImage.image);
              setCachedImage(productTitle, productWithImage.image);
            }
            return;
          }
        }

        // Fallback to local image
        if (mounted) {
          setImageUrl(fallbackImage);
        }
      } catch (err) {
        console.error('Error fetching product image:', err);
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Failed to fetch image');
          setImageUrl(fallbackImage);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    fetchImage();

    return () => {
      mounted = false;
    };
  }, [productTitle, fallbackImage, preferredSource]);

  return { imageUrl, isLoading, error };
}
