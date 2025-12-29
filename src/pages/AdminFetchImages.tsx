import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle, XCircle, Image, Copy } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import {
  phoneImages,
  laptopImages,
  tabletImages,
  wearableImages,
  consoleImages,
} from "@/data/productImages";

type Category = "phone" | "laptop" | "tablet" | "wearable" | "console";

interface ProductStatus {
  name: string;
  category: Category;
  status: "pending" | "loading" | "success" | "error";
  imageUrl?: string;
  error?: string;
}

const categoryMap: Record<Category, Record<string, { url: string; fallback: string }>> = {
  phone: phoneImages,
  laptop: laptopImages,
  tablet: tabletImages,
  wearable: wearableImages,
  console: consoleImages,
};

const AdminFetchImages = () => {
  const { toast } = useToast();
  const [products, setProducts] = useState<ProductStatus[]>(() => {
    const allProducts: ProductStatus[] = [];
    
    (Object.keys(categoryMap) as Category[]).forEach((category) => {
      Object.keys(categoryMap[category]).forEach((name) => {
        allProducts.push({
          name,
          category,
          status: "pending",
        });
      });
    });
    
    return allProducts;
  });
  
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<string>("");

  const fetchSingleProduct = async (product: ProductStatus): Promise<ProductStatus> => {
    try {
      const { data, error } = await supabase.functions.invoke("fetch-product-images", {
        body: {
          productName: product.name,
          category: product.category,
        },
      });

      if (error) throw error;

      const result = data.results?.[0];
      if (result?.imageUrl) {
        return {
          ...product,
          status: "success",
          imageUrl: result.imageUrl,
        };
      } else {
        return {
          ...product,
          status: "error",
          error: "No image found",
        };
      }
    } catch (err) {
      return {
        ...product,
        status: "error",
        error: err instanceof Error ? err.message : "Failed to fetch",
      };
    }
  };

  const fetchAllImages = async () => {
    setIsRunning(true);
    
    // Reset all to loading
    setProducts((prev) =>
      prev.map((p) => ({ ...p, status: "loading" as const }))
    );

    const updatedProducts: ProductStatus[] = [];

    // Process one by one to avoid rate limits
    for (let i = 0; i < products.length; i++) {
      const product = products[i];
      
      // Update UI to show current product loading
      setProducts((prev) =>
        prev.map((p, idx) =>
          idx === i
            ? { ...p, status: "loading" as const }
            : idx < i
            ? updatedProducts[idx]
            : { ...p, status: "pending" as const }
        )
      );

      const result = await fetchSingleProduct(product);
      updatedProducts.push(result);

      // Update UI with result
      setProducts((prev) =>
        prev.map((p, idx) => (idx === i ? result : idx < i ? updatedProducts[idx] : p))
      );

      // Small delay between requests
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    setProducts(updatedProducts);
    setIsRunning(false);

    // Generate code output
    generateCodeOutput(updatedProducts);
    
    toast({
      title: "Fetch Complete",
      description: `Fetched ${updatedProducts.filter((p) => p.status === "success").length}/${updatedProducts.length} images`,
    });
  };

  const generateCodeOutput = (prods: ProductStatus[]) => {
    const byCategory: Record<Category, ProductStatus[]> = {
      phone: [],
      laptop: [],
      tablet: [],
      wearable: [],
      console: [],
    };

    prods.forEach((p) => {
      byCategory[p.category].push(p);
    });

    let output = "// Updated productImages.ts content\n\n";

    (Object.keys(byCategory) as Category[]).forEach((cat) => {
      output += `export const ${cat}Images: ProductImageMap = {\n`;
      byCategory[cat].forEach((p) => {
        const original = categoryMap[cat][p.name];
        output += `  "${p.name}": {\n`;
        output += `    url: "${p.imageUrl || ""}",\n`;
        output += `    source: "${p.imageUrl ? "fetched" : ""}",\n`;
        output += `    fallback: "${original.fallback}"\n`;
        output += `  },\n`;
      });
      output += `};\n\n`;
    });

    setResults(output);
  };

  const copyResults = () => {
    navigator.clipboard.writeText(results);
    toast({
      title: "Copied!",
      description: "Code copied to clipboard",
    });
  };

  const successCount = products.filter((p) => p.status === "success").length;
  const errorCount = products.filter((p) => p.status === "error").length;

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Fetch Product Images</h1>
            <p className="text-muted-foreground mt-2">
              Fetch images from Newegg/GSMArena for all {products.length} products
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <Badge variant="secondary">{successCount} found</Badge>
              <Badge variant="destructive">{errorCount} failed</Badge>
            </div>
            <Button onClick={fetchAllImages} disabled={isRunning} size="lg">
              {isRunning ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Fetching...
                </>
              ) : (
                <>
                  <Image className="w-4 h-4 mr-2" />
                  Fetch All Images
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map((product) => (
            <Card key={`${product.category}-${product.name}`} className="p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <Badge variant="outline" className="mb-2 capitalize">
                    {product.category}
                  </Badge>
                  <h3 className="font-medium text-sm text-foreground line-clamp-2">
                    {product.name}
                  </h3>
                </div>
                {product.status === "loading" && (
                  <Loader2 className="w-5 h-5 animate-spin text-primary" />
                )}
                {product.status === "success" && (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
                {product.status === "error" && (
                  <XCircle className="w-5 h-5 text-destructive" />
                )}
              </div>

              {product.imageUrl && (
                <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/placeholder.svg";
                    }}
                  />
                </div>
              )}

              {product.error && (
                <p className="text-xs text-destructive">{product.error}</p>
              )}
            </Card>
          ))}
        </div>

        {/* Code Output */}
        {results && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Generated Code</h2>
              <Button variant="outline" onClick={copyResults}>
                <Copy className="w-4 h-4 mr-2" />
                Copy Code
              </Button>
            </div>
            <pre className="bg-muted p-4 rounded-lg overflow-auto max-h-96 text-xs">
              {results}
            </pre>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AdminFetchImages;
