import { Link } from "react-router-dom";
import { Star, ArrowRight, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface FeaturedProductBannerProps {
  title: string;
  subtitle: string;
  image: string;
  rating: number;
  slug: string;
  highlights: string[];
}

const FeaturedProductBanner = ({
  title,
  subtitle,
  image,
  rating,
  slug,
  highlights,
}: FeaturedProductBannerProps) => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-card via-card to-primary/5 border border-border/50">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      
      <div className="relative grid lg:grid-cols-2 gap-8 p-6 lg:p-10">
        {/* Content */}
        <div className="flex flex-col justify-center space-y-6">
          <div className="flex items-center gap-2">
            <Badge className="bg-primary/10 text-primary border-0 gap-1">
              <Award className="w-3 h-3" />
              Editor's Choice
            </Badge>
          </div>
          
          <div className="space-y-2">
            <p className="text-sm font-medium text-primary uppercase tracking-wider">
              Featured Review
            </p>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
              {title}
            </h2>
            <p className="text-muted-foreground">{subtitle}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(rating)
                      ? "fill-primary text-primary"
                      : "fill-muted/30 text-muted/30"
                  }`}
                />
              ))}
            </div>
            <span className="text-lg font-bold text-foreground">{rating}/5</span>
          </div>

          {/* Highlights */}
          <ul className="space-y-2">
            {highlights.map((highlight, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                {highlight}
              </li>
            ))}
          </ul>

          <Link to={`/review/${slug}`}>
            <Button className="gap-2 w-fit">
              Read Full Review
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Image */}
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-xl" />
          <img
            src={image}
            alt={title}
            className="relative max-h-80 w-auto object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
};

export default FeaturedProductBanner;
