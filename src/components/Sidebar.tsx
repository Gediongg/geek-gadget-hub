import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trophy, TrendingUp, Mail, ChevronRight, Sparkles, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { getHotComparisons, comparisonCategories } from "@/data/comparisons";

const Sidebar = () => {
  const hotComparisons = getHotComparisons(3);

  return (
    <aside className="space-y-6">
      {/* Hot Comparisons Section */}
      <div className="relative rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 overflow-hidden">
        {/* Decorative gradient */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative p-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
              <Trophy className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground">Hot Comparisons</h3>
          </div>

          {/* Comparison Items */}
          <div className="space-y-4">
            {hotComparisons.map((comparison, index) => (
              <Link 
                key={index} 
                to="/compare"
                className="block group"
              >
                <div className="p-3 -mx-3 rounded-xl hover:bg-primary/5 transition-colors duration-200">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-xs">VS</span>
                    </div>
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm line-clamp-1">
                      {comparison.product1.name.split(" ").slice(0, 2).join(" ")} vs {comparison.product2.name.split(" ").slice(0, 2).join(" ")}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between pl-11">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {comparison.viewCount} views
                    </span>
                    <span className="text-xs font-medium text-primary flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      Compare
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
                {index < hotComparisons.length - 1 && (
                  <div className="border-b border-border/50 mt-1" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Top Categories Section */}
      <div className="relative rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 overflow-hidden">
        <div className="relative p-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
              <Zap className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground">Top Categories</h3>
          </div>

          {/* Category Items */}
          <div className="space-y-3">
            {comparisonCategories.slice(0, 5).map((category, index) => (
              <Link 
                key={index} 
                to={`/${category.slug}`}
                className="flex items-center justify-between p-2 -mx-2 rounded-lg hover:bg-primary/5 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <category.icon className="w-4 h-4 text-primary" />
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors text-sm">
                    {category.name}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {category.productCount} products
                </span>
              </Link>
            ))}
          </div>

          <Link 
            to="/compare"
            className="mt-4 flex items-center justify-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View all categories
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Subscribe Section */}
      <div className="relative rounded-2xl bg-gradient-to-br from-primary/10 via-card/80 to-accent/10 backdrop-blur-sm border border-border/50 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent/20 to-transparent rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative p-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
              <Mail className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground">Subscribe</h3>
          </div>

          <p className="text-sm text-muted-foreground mb-5">
            Get the latest comparisons and buying guides delivered to your inbox.
          </p>

          <div className="space-y-3">
            <Input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full bg-background/50 border-border/50 focus:border-primary/50 rounded-xl"
            />
            <Button className="w-full rounded-xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
              <Sparkles className="w-4 h-4 mr-2" />
              Subscribe
            </Button>
          </div>

          <p className="mt-4 text-xs text-muted-foreground/70 text-center">
            Join 50,000+ tech enthusiasts
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
