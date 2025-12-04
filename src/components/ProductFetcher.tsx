import { useState, useEffect } from "react";
import { Search, Link as LinkIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductCard, ProductData } from "./ProductCard";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const CACHE_KEY = 'product_cache';
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

interface CachedProduct extends ProductData {
  cachedAt: number;
}

export function ProductFetcher() {
  const [url, setUrl] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<CachedProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshingId, setRefreshingId] = useState<string | null>(null);
  const { toast } = useToast();

  // Load cached products on mount
  useEffect(() => {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        const parsed = JSON.parse(cached) as CachedProduct[];
        // Filter out expired cache entries
        const valid = parsed.filter(p => Date.now() - p.cachedAt < CACHE_DURATION);
        setProducts(valid);
      } catch (e) {
        console.error('Failed to parse cache:', e);
      }
    }
  }, []);

  // Save to cache when products change
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem(CACHE_KEY, JSON.stringify(products));
    }
  }, [products]);

  const fetchByUrl = async (productUrl: string, isRefresh = false) => {
    if (!productUrl.trim()) {
      toast({ title: "Please enter a product URL", variant: "destructive" });
      return;
    }

    try {
      new URL(productUrl);
    } catch {
      toast({ title: "Please enter a valid URL", variant: "destructive" });
      return;
    }

    if (isRefresh) {
      setRefreshingId(productUrl);
    } else {
      setIsLoading(true);
    }

    try {
      const { data, error } = await supabase.functions.invoke('scrape-product', {
        body: { url: productUrl }
      });

      if (error) throw error;

      if (data?.product) {
        const cachedProduct: CachedProduct = {
          ...data.product,
          cachedAt: Date.now()
        };

        setProducts(prev => {
          const filtered = prev.filter(p => p.link !== productUrl);
          return [cachedProduct, ...filtered];
        });

        toast({ title: "Product fetched successfully!" });
        setUrl("");
      } else if (data?.error) {
        throw new Error(data.error);
      }
    } catch (error: any) {
      console.error('Fetch error:', error);
      toast({
        title: "Failed to fetch product",
        description: error.message || "Please try again",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
      setRefreshingId(null);
    }
  };

  const searchProducts = async () => {
    if (!searchQuery.trim()) {
      toast({ title: "Please enter a search query", variant: "destructive" });
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('scrape-product', {
        body: { searchQuery }
      });

      if (error) throw error;

      if (data?.products && data.products.length > 0) {
        const cachedProducts: CachedProduct[] = data.products.map((p: ProductData) => ({
          ...p,
          cachedAt: Date.now()
        }));

        setProducts(prev => {
          const newLinks = new Set(cachedProducts.map(p => p.link));
          const filtered = prev.filter(p => !newLinks.has(p.link));
          return [...cachedProducts, ...filtered];
        });

        toast({ title: `Found ${data.products.length} products!` });
        setSearchQuery("");
      } else {
        toast({ title: "No products found", variant: "destructive" });
      }
    } catch (error: any) {
      console.error('Search error:', error);
      toast({
        title: "Search failed",
        description: error.message || "Please try again",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearCache = () => {
    setProducts([]);
    localStorage.removeItem(CACHE_KEY);
    toast({ title: "Cache cleared" });
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Product Finder</h2>
          <p className="text-muted-foreground">
            Fetch real-time product info from Amazon, Best Buy, Newegg & more
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-8">
          <Tabs defaultValue="url" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="url">
                <LinkIcon className="w-4 h-4 mr-2" />
                Enter URL
              </TabsTrigger>
              <TabsTrigger value="search">
                <Search className="w-4 h-4 mr-2" />
                Search
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="url" className="mt-4">
              <div className="flex gap-2">
                <Input
                  type="url"
                  placeholder="Paste product URL from Amazon, Best Buy, Newegg..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && fetchByUrl(url)}
                  disabled={isLoading}
                />
                <Button onClick={() => fetchByUrl(url)} disabled={isLoading}>
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Fetch'}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="search" className="mt-4">
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Search for products (e.g., iPhone 15, RTX 4090)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && searchProducts()}
                  disabled={isLoading}
                />
                <Button onClick={searchProducts} disabled={isLoading}>
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Search'}
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {products.length > 0 && (
          <>
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm text-muted-foreground">
                {products.length} product{products.length !== 1 ? 's' : ''} cached
              </span>
              <Button variant="ghost" size="sm" onClick={clearCache}>
                Clear All
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.link}
                  product={product}
                  onRefresh={() => fetchByUrl(product.link, true)}
                  isRefreshing={refreshingId === product.link}
                />
              ))}
            </div>
          </>
        )}

        {products.length === 0 && !isLoading && (
          <div className="text-center py-12 text-muted-foreground">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No products yet. Enter a URL or search for products to get started.</p>
          </div>
        )}
      </div>
    </section>
  );
}
