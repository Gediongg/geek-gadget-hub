import { ExternalLink, RefreshCw, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface ProductData {
  title: string;
  price: string;
  image: string;
  link: string;
  retailer: string;
  description?: string;
  cachedAt?: number;
}

interface ProductCardProps {
  product: ProductData;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

const retailerColors: Record<string, string> = {
  'Amazon': 'bg-orange-500',
  'Best Buy': 'bg-blue-600',
  'Newegg': 'bg-orange-600',
  'B&H Photo Video': 'bg-slate-800',
  'Micro Center': 'bg-red-600',
  'Walmart': 'bg-blue-500',
  'Target': 'bg-red-500',
  'Unknown': 'bg-muted',
};

export function ProductCard({ product, onRefresh, isRefreshing }: ProductCardProps) {
  const timeSinceCached = product.cachedAt 
    ? Math.round((Date.now() - product.cachedAt) / 60000) 
    : null;

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
      <div className="relative aspect-square bg-muted/30 overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/placeholder.svg';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Store className="w-16 h-16 text-muted-foreground/40" />
          </div>
        )}
        <Badge 
          className={`absolute top-3 left-3 ${retailerColors[product.retailer] || retailerColors['Unknown']} text-white border-0`}
        >
          {product.retailer}
        </Badge>
        {onRefresh && (
          <Button
            variant="secondary"
            size="icon"
            className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={onRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </Button>
        )}
      </div>
      <CardContent className="p-4 space-y-3">
        <h3 className="font-semibold text-foreground line-clamp-2 min-h-[2.5rem]">
          {product.title}
        </h3>
        {product.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        )}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xl font-bold text-primary">
            {product.price}
          </span>
          {timeSinceCached !== null && (
            <span className="text-xs text-muted-foreground">
              {timeSinceCached < 1 ? 'Just now' : `${timeSinceCached}m ago`}
            </span>
          )}
        </div>
        <Button asChild className="w-full">
          <a href={product.link} target="_blank" rel="noopener noreferrer">
            View on {product.retailer}
            <ExternalLink className="w-4 h-4 ml-2" />
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
