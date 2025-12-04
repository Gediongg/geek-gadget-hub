import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Link as LinkIcon, Loader2, RefreshCw, ExternalLink, ShoppingCart } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const CACHE_KEY = 'deals_product_cache';
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

interface ProductData {
  title: string;
  price: string;
  image: string;
  link: string;
  source: string;
  description?: string;
  originalPrice?: string;
  discount?: string;
  cachedAt?: number;
}

const DealsSection = () => {
  const [url, setUrl] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<ProductData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshingId, setRefreshingId] = useState<string | null>(null);
  const { toast } = useToast();

  // Load cached products on mount
  useEffect(() => {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        const parsed = JSON.parse(cached) as ProductData[];
        const valid = parsed.filter(p => Date.now() - (p.cachedAt || 0) < CACHE_DURATION);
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
        const cachedProduct: ProductData = {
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
        const cachedProducts: ProductData[] = data.products.map((p: ProductData) => ({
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

  const calculateDiscount = (original: string, current: string): string | null => {
    const origNum = parseFloat(original.replace(/[^0-9.]/g, ''));
    const currNum = parseFloat(current.replace(/[^0-9.]/g, ''));
    if (origNum > currNum && origNum > 0) {
      const discount = Math.round(((origNum - currNum) / origNum) * 100);
      return `${discount}% OFF`;
    }
    return null;
  };

  return (
    <section id="deals" className="py-16 px-5 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            🔥 Live Product Prices
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Get real-time prices from Amazon, Best Buy, Newegg, B&H Photo & more
          </p>

          {/* Product Input Section */}
          <div className="max-w-2xl mx-auto">
            <Tabs defaultValue="url" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="url" className="flex items-center gap-2">
                  <LinkIcon className="w-4 h-4" />
                  Paste URL
                </TabsTrigger>
                <TabsTrigger value="search" className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Search Products
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="url">
                <div className="flex gap-2">
                  <Input
                    type="url"
                    placeholder="Paste product URL from Amazon, Best Buy, Newegg..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && fetchByUrl(url)}
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button 
                    onClick={() => fetchByUrl(url)} 
                    disabled={isLoading}
                    className="bg-[#e63946] hover:bg-[#d62839]"
                  >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Fetch'}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="search">
                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Search for products (e.g., iPhone 15, RTX 4090)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && searchProducts()}
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button 
                    onClick={searchProducts} 
                    disabled={isLoading}
                    className="bg-[#e63946] hover:bg-[#d62839]"
                  >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Search'}
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Products Display */}
        {products.length > 0 && (
          <>
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm text-muted-foreground">
                {products.length} product{products.length !== 1 ? 's' : ''} • Cached for 30 min
              </span>
              <Button variant="ghost" size="sm" onClick={clearCache}>
                Clear All
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => {
                const discount = product.originalPrice 
                  ? calculateDiscount(product.originalPrice, product.price)
                  : null;

                return (
                  <div
                    key={product.link}
                    className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                  >
                    <div className="relative bg-muted/30 p-6 h-64 flex items-center justify-center">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/placeholder.svg';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-muted rounded-lg">
                          <ShoppingCart className="w-16 h-16 text-muted-foreground/50" />
                        </div>
                      )}
                      {discount && (
                        <span className="absolute top-4 right-4 bg-[#e63946] text-white px-3 py-1 rounded-full text-sm font-bold">
                          {discount}
                        </span>
                      )}
                      <span className="absolute top-4 left-4 bg-background/90 text-foreground px-2 py-1 rounded text-xs font-medium">
                        {product.source}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 hover:bg-background"
                        onClick={() => fetchByUrl(product.link, true)}
                        disabled={refreshingId === product.link}
                      >
                        <RefreshCw className={`w-4 h-4 ${refreshingId === product.link ? 'animate-spin' : ''}`} />
                      </Button>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
                        {product.title}
                      </h3>
                      {product.description && (
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {product.description}
                        </p>
                      )}

                      <div className="flex items-baseline gap-3 mb-4">
                        <span className="text-3xl font-bold text-foreground">
                          {product.price}
                        </span>
                        {product.originalPrice && product.originalPrice !== product.price && (
                          <span className="text-lg text-muted-foreground line-through">
                            {product.originalPrice}
                          </span>
                        )}
                      </div>

                      <Button
                        className="w-full bg-[#e63946] hover:bg-[#d62839] text-white font-semibold"
                        size="lg"
                        asChild
                      >
                        <a href={product.link} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Deal
                        </a>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Empty State */}
        {products.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground text-lg">
              Paste a product URL or search to see real-time prices
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Supports Amazon, Best Buy, Newegg, B&H Photo, Micro Center & more
            </p>
          </div>
        )}

        {isLoading && products.length === 0 && (
          <div className="text-center py-12">
            <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-[#e63946]" />
            <p className="text-muted-foreground">Fetching product data...</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default DealsSection;
