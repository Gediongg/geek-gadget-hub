import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Flame, TrendingUp, Tag, Clock, Zap } from "lucide-react";
import { deals } from "@/data/deals";

const Deals = () => {
  const categories = ["All Deals", "Laptops", "Audio", "Power Banks", "Accessories", "Smart Devices"];

  const getBadgeColor = (type: string) => {
    switch (type) {
      case "hot":
        return "bg-[#e63946] text-white";
      case "low":
        return "bg-emerald-500 text-white";
      case "discount":
        return "bg-[#e63946] text-white";
      default:
        return "bg-primary text-primary-foreground";
    }
  };

  const featuredDeal = deals.find((deal) => deal.isFeatured);
  const regularDeals = deals.filter((deal) => !deal.isFeatured);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4 justify-center animate-fade-in">
            <Flame className="w-8 h-8 text-[#e63946]" />
            <Badge variant="outline" className="text-sm font-bold border-[#e63946] text-[#e63946]">
              Limited Time Offers
            </Badge>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-center text-foreground mb-6 animate-fade-in">
            Exclusive Tech Deals
          </h1>
          <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in">
            Discover handpicked bargains on the latest tech. Save big on gadgets, accessories, and more — curated daily for tech enthusiasts.
          </p>
          
          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-8 animate-fade-in">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All Deals" ? "default" : "outline"}
                size="sm"
                className="rounded-full px-5 py-2 font-medium"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-in">
            <div className="text-center p-4 bg-card/50 backdrop-blur rounded-2xl border border-border">
              <TrendingUp className="w-6 h-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold text-foreground">{deals.length}+</div>
              <div className="text-sm text-muted-foreground">Active Deals</div>
            </div>
            <div className="text-center p-4 bg-card/50 backdrop-blur rounded-2xl border border-border">
              <Tag className="w-6 h-6 mx-auto mb-2 text-[#e63946]" />
              <div className="text-2xl font-bold text-foreground">Up to 71%</div>
              <div className="text-sm text-muted-foreground">Discount</div>
            </div>
            <div className="text-center p-4 bg-card/50 backdrop-blur rounded-2xl border border-border">
              <Clock className="w-6 h-6 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold text-foreground">Daily</div>
              <div className="text-sm text-muted-foreground">Updates</div>
            </div>
            <div className="text-center p-4 bg-card/50 backdrop-blur rounded-2xl border border-border">
              <Zap className="w-6 h-6 mx-auto mb-2 text-[#e63946]" />
              <div className="text-2xl font-bold text-foreground">Flash</div>
              <div className="text-sm text-muted-foreground">Deals</div>
            </div>
          </div>
        </div>
      </section>

      {/* Deals Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {/* Featured Deal - Spans 2 columns */}
          {featuredDeal && (
            <article className="col-span-1 sm:col-span-2 lg:col-span-2 group bg-card border border-border rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <Link to={`/deal/${featuredDeal.slug}`} className="block">
                <div className="relative h-80 md:h-96 lg:h-[450px] overflow-hidden">
                  <img 
                    src={featuredDeal.image}
                    alt={featuredDeal.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge className={`${getBadgeColor(featuredDeal.badgeType)} font-bold px-3 py-1 shadow-lg`}>
                      <Flame className="w-3 h-3 mr-1 inline" />
                      {featuredDeal.badge}
                    </Badge>
                    <Badge variant="secondary" className="font-bold px-3 py-1 shadow-lg">
                      Historic Low
                    </Badge>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-4 h-4 text-primary" />
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">{featuredDeal.category}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4 group-hover:text-primary transition-colors">
                    {featuredDeal.title}
                  </h2>
                  <p className="text-base text-muted-foreground mb-4 line-clamp-2">
                    {featuredDeal.shortDescription}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-foreground">{featuredDeal.salePrice}</span>
                      <span className="text-lg text-muted-foreground line-through">{featuredDeal.originalPrice}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">By {featuredDeal.author}</span>
                  </div>
                </div>
              </Link>
            </article>
          )}

          {/* Regular Deal Cards */}
          {regularDeals.map((deal) => (
            <article 
              key={deal.slug}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <Link to={`/deal/${deal.slug}`} className="block">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={deal.image} 
                    alt={deal.shortTitle} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <Badge className={`absolute top-3 right-3 ${getBadgeColor(deal.badgeType)} font-bold shadow-lg`}>
                    {deal.badge}
                  </Badge>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <Tag className="w-3 h-3 text-primary" />
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">{deal.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {deal.shortTitle}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {deal.shortDescription}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground">{deal.salePrice}</span>
                    <span className="text-sm text-muted-foreground line-through">{deal.originalPrice}</span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-16 text-center">
          <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-base font-semibold group">
            Load More Deals
            <TrendingUp className="ml-2 w-5 h-5 group-hover:translate-y-[-2px] transition-transform" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Deals;
