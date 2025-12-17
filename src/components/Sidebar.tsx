import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Star, Award, TrendingUp, Mail, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const popularReviews = [
    {
      title: "Best Smartphones",
      description: "Our top picks for the best smartphones of 2024.",
      rating: 5,
      timeAgo: "2 days ago",
      link: "/phones"
    },
    {
      title: "Best Wireless Earbuds", 
      description: "The best wireless earbuds for clear sound and comfort.",
      rating: 4,
      timeAgo: "4 days ago",
      link: "/top-review"
    },
    {
      title: "Comparing Wearables",
      description: "A detailed comparison of the top wearables in the market.",
      rating: 5,
      timeAgo: "1 week ago",
      link: "/wearables"
    }
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={12}
            className={`${
              star <= rating 
                ? "fill-primary text-primary" 
                : "fill-muted text-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <aside className="space-y-6">
      {/* Popular Reviews Section */}
      <div className="relative rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 overflow-hidden">
        {/* Decorative gradient */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative p-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
              <TrendingUp className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground">Popular Reviews</h3>
          </div>

          {/* Review Items */}
          <div className="space-y-4">
            {popularReviews.map((item, index) => (
              <Link 
                key={index} 
                to={item.link}
                className="block group"
              >
                <div className="p-3 -mx-3 rounded-xl hover:bg-primary/5 transition-colors duration-200">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h4>
                    {renderStars(item.rating)}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground/70">{item.timeAgo}</span>
                    <span className="text-xs font-medium text-primary flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      Read
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
                {index < popularReviews.length - 1 && (
                  <div className="border-b border-border/50 mt-1" />
                )}
              </Link>
            ))}
          </div>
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
            Get the latest tech reviews and buying guides delivered to your inbox.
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
