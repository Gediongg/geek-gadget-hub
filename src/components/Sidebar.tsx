import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Star } from "lucide-react";

const Sidebar = () => {
  const popularReviews = [
    {
      title: "Best Smartphones",
      description: "Our top picks for the best smartphones of 2024.",
      rating: 5,
      timeAgo: "2 days ago"
    },
    {
      title: "Best Wireless Earbuds", 
      description: "The best wireless earbuds for clear sound and comfort.",
      rating: 4,
      timeAgo: "4 days ago"
    },
    {
      title: "Comparing Wearables",
      description: "A detailed comparison of the top wearables in the market.",
      rating: 5,
      timeAgo: "1 week ago"
    }
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            className={`${
              star <= rating 
                ? "fill-primary text-primary" 
                : "fill-muted text-muted-foreground"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <aside className="space-y-8">
      {/* Popular Reviews Section */}
      <div className="bg-white p-6 rounded-lg border border-border">
        <h3 className="text-xl font-bold text-foreground mb-6">Popular Reviews</h3>
        <div className="space-y-4">
          {popularReviews.map((item, index) => (
            <div key={index} className="border-b border-border last:border-0 pb-4 last:pb-0">
              <a href="#" className="block group">
                <h4 className="font-medium text-foreground group-hover:text-primary transition-colors duration-200 mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-3">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  {renderStars(item.rating)}
                  <span className="text-xs text-muted-foreground">{item.timeAgo}</span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Subscribe Section */}
      <div className="bg-white p-6 rounded-lg border border-border">
        <h3 className="text-xl font-bold text-foreground mb-4">Subscribe</h3>
        <p className="text-muted-foreground mb-6">
          Get the latest tech reviews and buying guides.
        </p>
        <div className="space-y-3">
          <Input 
            type="email" 
            placeholder="Email address" 
            className="w-full"
          />
          <Button className="w-full">
            Subscribe
          </Button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;