import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Flame, TrendingUp, Tag, ExternalLink, Clock, Zap } from "lucide-react";

const Deals = () => {
  const categories = ["All Deals", "Laptops", "Audio", "Power Banks", "Accessories", "Smart Devices"];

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
              <div className="text-2xl font-bold text-foreground">250+</div>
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
          <article className="col-span-1 sm:col-span-2 lg:col-span-2 group bg-card border border-border rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <a href="https://gizmodo.com/massive-300w-anker-power-bank-powers-3-devices-at-once-drops-to-historic-low-on-amazon-2000680685" target="_blank" rel="noopener noreferrer" className="block">
              <div className="relative h-80 md:h-96 lg:h-[450px] overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/11/anker-deal.jpg"
                     alt="Massive 300W Anker Power Bank"
                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-[#e63946] text-white font-bold px-3 py-1 shadow-lg">
                    <Flame className="w-3 h-3 mr-1 inline" />
                    HOT DEAL
                  </Badge>
                  <Badge variant="secondary" className="font-bold px-3 py-1 shadow-lg">
                    Historic Low
                  </Badge>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Power Banks</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4 group-hover:text-primary transition-colors">
                  Massive 300W Anker Power Bank Powers 3 Devices at Once
                </h2>
                <p className="text-base text-muted-foreground mb-4 line-clamp-2">
                  Keep your devices charged while you're travelling. This powerhouse drops to an all-time low price on Amazon.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">By Jason Coles</span>
                  <ExternalLink className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          </article>

          {/* Regular Deal Cards */}
          <article className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <a href="https://gizmodo.com/amazon-hits-google-hard-pixel-buds-pro-2-drop-to-record-low-price-and-challenge-airpods-2000680669" target="_blank" rel="noopener noreferrer" className="block">
              <div className="relative h-56 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/11/buds-deal-1280x939.jpg" alt="Pixel Buds Pro 2 deal" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <Badge className="absolute top-3 right-3 bg-[#e63946] text-white font-bold shadow-lg">
                  Record Low
                </Badge>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-3 h-3 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Audio</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  Pixel Buds Pro 2 Drop to Record Low Price
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  A strong AirPods challenger at an unbeatable price.
                </p>
              </div>
            </a>
          </article>

          <article className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <a href="https://gizmodo.com/amazon-dumps-this-1500w-power-station-for-nearly-free-perfect-if-you-fear-winter-power-outages-2000680626" target="_blank" rel="noopener noreferrer" className="block">
              <div className="relative h-56 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/10/jackery-explorer-bonus-1280x853.jpg" alt="1500W Power Station deal" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <Badge className="absolute top-3 right-3 bg-[#e63946] text-white font-bold shadow-lg">
                  Nearly Free
                </Badge>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-3 h-3 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Power Stations</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  1500W Power Station for Nearly Free
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  Perfect if you fear winter power outages.
                </p>
              </div>
            </a>
          </article>

          <article className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <a href="https://gizmodo.com/official-magnetic-charger-for-iphone-is-40-off-now-cheaper-than-most-budget-wired-chargers-2000680613" target="_blank" rel="noopener noreferrer" className="block">
              <div className="relative h-56 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/07/anker-621-magnetic-charger-1280x853.jpg" alt="Magnetic Charger deal" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <Badge className="absolute top-3 right-3 bg-[#e63946] text-white font-bold shadow-lg">
                  40% OFF
                </Badge>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-3 h-3 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Accessories</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  Official Magnetic Charger for iPhone
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  Now cheaper than most budget wired chargers.
                </p>
              </div>
            </a>
          </article>

          <article className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <a href="https://gizmodo.com/ditch-your-old-windows-laptop-the-2025-macbook-air-is-now-cheaper-than-most-mid-range-laptops-2000680611" target="_blank" rel="noopener noreferrer" className="block">
              <div className="relative h-56 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/04/Apple2025MacBookAirM4-1280x853.jpg" alt="2025 MacBook Air deal" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <Badge className="absolute top-3 right-3 bg-[#e63946] text-white font-bold shadow-lg">
                  Best Price
                </Badge>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-3 h-3 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Laptops</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  2025 MacBook Air M4 Now Cheaper
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  Cheaper than most mid-range Windows laptops.
                </p>
              </div>
            </a>
          </article>

          <article className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <a href="https://gizmodo.com/samsung-nukes-the-990-evo-plus-4tb-price-this-monster-is-cheaper-than-most-2tb-drives-2000680571" target="_blank" rel="noopener noreferrer" className="block">
              <div className="relative h-56 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/11/samsung-ssd-4tb-1280x853.jpg" alt="Samsung 990 EVO Plus 4TB deal" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <Badge className="absolute top-3 right-3 bg-[#e63946] text-white font-bold shadow-lg">
                  Huge Deal
                </Badge>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-3 h-3 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Storage</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  Samsung 990 EVO Plus 4TB Price Drop
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  Cheaper than many 2TB options right now.
                </p>
              </div>
            </a>
          </article>

          <article className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <a href="https://gizmodo.com/hps-beastly-laptop-with-2tb-ssd-drops-71-off-amazon-dumping-this-power-monster-for-peanuts-2000680599" target="_blank" rel="noopener noreferrer" className="block">
              <div className="relative h-56 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/11/touch-hp-laptop-1280x853.jpg" alt="HP laptop deal" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <Badge className="absolute top-3 right-3 bg-[#e63946] text-white font-bold shadow-lg">
                  71% OFF
                </Badge>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-3 h-3 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Laptops</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  HP Beastly Laptop With 2TB SSD
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  Amazon dumping this power monster.
                </p>
              </div>
            </a>
          </article>

          <article className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <a href="https://gizmodo.com/fitbit-versa-4-hits-all-time-low-amazon-just-sold-8k-units-since-massive-price-drop-2000680591" target="_blank" rel="noopener noreferrer" className="block">
              <div className="relative h-56 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/10/Fitbit-Versa-4-Fitness-Smartwatch-1280x852.jpg" alt="Fitbit Versa 4 deal" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <Badge className="absolute top-3 right-3 bg-[#e63946] text-white font-bold shadow-lg">
                  All-Time Low
                </Badge>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-3 h-3 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Wearables</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  Fitbit Versa 4 Hits All-Time Low
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  Amazon sold 8K+ units after price drop.
                </p>
              </div>
            </a>
          </article>

          <article className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <a href="https://gizmodo.com/this-24h-bluetooth-speaker-is-practically-free-as-amazon-slashes-stock-by-44-until-gone-2000680583" target="_blank" rel="noopener noreferrer" className="block">
              <div className="relative h-56 overflow-hidden">
                <img src="https://gizmodo.com/app/uploads/2025/11/anker-soundcore-upgrade-1280x853.jpg" alt="Anker Soundcore speaker deal" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <Badge className="absolute top-3 right-3 bg-[#e63946] text-white font-bold shadow-lg">
                  44% OFF
                </Badge>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-3 h-3 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Audio</span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  24h Bluetooth Speaker Practically Free
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  Amazon slashes stock until gone.
                </p>
              </div>
            </a>
          </article>
        </div>

        {/* Load More */}
        <div className="mt-16 text-center">
          <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-base font-semibold group">
            Load More Deals
            <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Deals;
