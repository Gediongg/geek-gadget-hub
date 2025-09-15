import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Sidebar = () => {
  const popularReviews = [
    {
      title: "Best Smartphones",
      description: "Our top picks for the best smartphones of 2024."
    },
    {
      title: "Best Wireless Earbuds", 
      description: "The best wireless earbuds for clear sound and comfort."
    },
    {
      title: "Comparing Wearables",
      description: "A detailed comparison of the top wearables in the market."
    }
  ];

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
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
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