import { Trophy, ChevronRight, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { getHotComparisons } from "@/data/comparisons";

const LatestReviews = () => {
  const comparisons = getHotComparisons(3);

  return (
    <div className="relative space-y-8">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
            Popular Comparisons
          </h2>
        </div>
        <Link 
          to="/compare" 
          className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group"
        >
          View all
          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>

      {/* Comparisons List */}
      <div className="space-y-4">
        {comparisons.map((comparison, index) => (
          <Link 
            key={index}
            to="/compare"
            className="block group"
          >
            <div className="relative p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300">
              {/* Winner badge */}
              {comparison.winner !== "tie" && (
                <Badge className="absolute top-3 right-3 bg-amber-500/20 text-amber-600 border-amber-500/30 gap-1">
                  <Trophy className="w-3 h-3" />
                  Winner
                </Badge>
              )}
              
              <div className="flex items-center gap-4">
                {/* Product 1 Image */}
                <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 p-2">
                  <img 
                    src={comparison.product1.image} 
                    alt={comparison.product1.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* VS Badge */}
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-xs">VS</span>
                  </div>
                </div>

                {/* Product 2 Image */}
                <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 p-2">
                  <img 
                    src={comparison.product2.image} 
                    alt={comparison.product2.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base md:text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {comparison.product1.name} vs {comparison.product2.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                    {comparison.keyDifference}
                  </p>
                  <div className="mt-2 flex items-center gap-4">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
                      {comparison.product1.score} vs {comparison.product2.score}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {comparison.viewCount} views
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LatestReviews;
