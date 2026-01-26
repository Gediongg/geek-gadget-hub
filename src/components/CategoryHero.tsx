import { ReactNode } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CategoryHeroProps {
  title: string;
  description: string;
  productCount: number;
  icon: ReactNode;
  accentColor?: string;
  filterTags?: string[];
  activeFilter?: string;
  onFilterChange?: (tag: string) => void;
}

const CategoryHero = ({
  title,
  description,
  productCount,
  icon,
  filterTags = [],
  activeFilter,
  onFilterChange,
}: CategoryHeroProps) => {
  return (
    <div className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-12 lg:py-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                {icon}
              </div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                {productCount} Products Reviewed
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
              {title}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {description}
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              className="pl-10 bg-card/80 backdrop-blur-sm border-border/50"
            />
          </div>
          
          <div className="flex gap-3">
            <Select defaultValue="latest">
              <SelectTrigger className="w-40 bg-card/80 backdrop-blur-sm border-border/50">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">Latest</SelectItem>
                <SelectItem value="rating">Top Rated</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="icon" className="bg-card/80 backdrop-blur-sm border-border/50">
              <SlidersHorizontal className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Quick Filter Tags */}
        {filterTags.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-2 mt-6 scrollbar-hide">
            {filterTags.map((tag) => (
              <button
                key={tag}
                onClick={() => onFilterChange?.(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeFilter === tag
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryHero;
