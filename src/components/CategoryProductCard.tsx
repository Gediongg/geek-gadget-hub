import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, ArrowRight, Bookmark, Smartphone, MemoryStick, Grid3X3, Battery } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PhoneSpecsType {
  screenSize: string;
  ram: string;
  pixelDensity: string;
  battery: string;
}

interface CategoryProductCardProps {
  title: string;
  image: string;
  rating?: number;
  reviewCount?: number;
  versusScore?: number;
  price?: string;
  excerpt: string;
  slug: string;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "destructive" | "outline";
  specs?: string[] | PhoneSpecsType;
}

const CategoryProductCard = ({
  title,
  image,
  rating,
  reviewCount,
  versusScore,
  price,
  excerpt,
  slug,
  badge,
  badgeVariant = "default",
  specs,
}: CategoryProductCardProps) => {
  const [imgSrc, setImgSrc] = useState(image);
  const [hasError, setHasError] = useState(false);

  return (
    <Card className="group relative overflow-hidden bg-card border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl">
      {/* Badge */}
      {badge && (
        <Badge 
          variant={badgeVariant} 
          className="absolute top-4 left-4 z-10 font-medium"
        >
          {badge}
        </Badge>
      )}
      
      {/* Bookmark Button */}
      <button className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background">
        <Bookmark className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
      </button>

      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-muted/30 to-muted/10">
        <img
          src={imgSrc}
          alt={title}
          className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500"
          onError={() => {
            if (!hasError) {
              setHasError(true);
              setImgSrc('/placeholder.svg');
            }
          }}
        />
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Versus Score or Rating */}
        {versusScore !== undefined ? (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-primary/10 px-3 py-1.5 rounded-full">
              <span className="text-lg font-bold text-primary">{versusScore}</span>
              <span className="text-xs text-primary/80">points</span>
            </div>
          </div>
        ) : rating !== undefined && reviewCount !== undefined ? (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(rating)
                      ? "fill-primary text-primary"
                      : "fill-muted/30 text-muted/30"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">{rating.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
          </div>
        ) : null}

        {/* Title */}
        <h3 className="font-semibold text-lg text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Phone Specs with Icons */}
        {specs && typeof specs === 'object' && !Array.isArray(specs) && (
          <div className="grid grid-cols-2 gap-2">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Smartphone className="w-3.5 h-3.5" />
              <span>{specs.screenSize}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MemoryStick className="w-3.5 h-3.5" />
              <span>{specs.ram}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Grid3X3 className="w-3.5 h-3.5" />
              <span>{specs.pixelDensity}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Battery className="w-3.5 h-3.5" />
              <span>{specs.battery}</span>
            </div>
          </div>
        )}

        {/* Array Specs Pills */}
        {specs && Array.isArray(specs) && specs.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {specs.slice(0, 3).map((spec, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs font-medium bg-muted/20 text-muted-foreground rounded-md"
              >
                {spec}
              </span>
            ))}
          </div>
        )}

        {/* Excerpt */}
        <p className="text-sm text-muted-foreground line-clamp-2">{excerpt}</p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          {price && (
            <span className="text-lg font-bold text-foreground">{price}</span>
          )}
          <Link to={`/review/${slug}`}>
            <Button variant="ghost" size="sm" className="gap-2 hover:gap-3 transition-all">
              Read Review
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default CategoryProductCard;
