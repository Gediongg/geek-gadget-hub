import { Link } from "react-router-dom";
import { Star, Award, TrendingUp, Crown, Zap, ArrowRight, Quote } from "lucide-react";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";

// Import images
import galaxyS25Ultra from "@/assets/galaxy-s25-ultra-real.png";
import macbookAir from "@/assets/macbook-air.png";
import ipadProM4 from "@/assets/ipad-pro-m4.png";
import appleWatchUltra from "@/assets/apple-watch-ultra.png";
import asusRogAllyX from "@/assets/asus-rog-ally-x.png";
import iphone17 from "@/assets/iphone17.png";
import garminFenix8 from "@/assets/garmin-fenix-8.png";
import dellLaptop from "@/assets/dell-laptop.png";

const editorsPicks = [
  {
    title: "Samsung Galaxy S25 Ultra",
    category: "Smartphone",
    rating: 4.9,
    image: galaxyS25Ultra,
    slug: "samsung-galaxy-s25-ultra-review",
    quote: "The ultimate Android flagship that redefines mobile photography.",
    award: "Best Smartphone 2024",
  },
  {
    title: "MacBook Air M3",
    category: "Laptop",
    rating: 4.8,
    image: macbookAir,
    slug: "macbook-air-m3-review",
    quote: "The perfect balance of power, portability, and all-day battery.",
    award: "Best Laptop 2024",
  },
  {
    title: "iPad Pro M4",
    category: "Tablet",
    rating: 4.9,
    image: ipadProM4,
    slug: "ipad-pro-m4-review",
    quote: "Apple's thinnest device ever with revolutionary tandem OLED.",
    award: "Best Tablet 2024",
  },
];

const topRated = [
  {
    title: "ASUS ROG Ally X",
    category: "Gaming",
    rating: 4.7,
    image: asusRogAllyX,
    slug: "asus-rog-xbox-ally-x-review",
    excerpt: "The definitive Windows gaming handheld with doubled battery life.",
  },
  {
    title: "Apple Watch Ultra 2",
    category: "Wearable",
    rating: 4.8,
    image: appleWatchUltra,
    slug: "apple-watch-ultra-2-review",
    excerpt: "Built for extreme adventures and everyday excellence.",
  },
  {
    title: "iPhone 16 Pro Max",
    category: "Smartphone",
    rating: 4.8,
    image: iphone17,
    slug: "iphone-16-pro-max-review",
    excerpt: "Apple's most advanced iPhone with A18 Pro and revolutionary cameras.",
  },
  {
    title: "Garmin Fenix 8",
    category: "Wearable",
    rating: 4.9,
    image: garminFenix8,
    slug: "garmin-fenix-8-review",
    excerpt: "The ultimate adventure watch with AMOLED and 48-day battery.",
  },
  {
    title: "Dell XPS 15",
    category: "Laptop",
    rating: 4.6,
    image: dellLaptop,
    slug: "dell-xps-15-review",
    excerpt: "The Windows ultrabook benchmark with stunning OLED display.",
  },
];

const categoryHighlights = [
  { name: "Smartphones", icon: Zap, count: 12, color: "from-blue-500 to-cyan-500" },
  { name: "Laptops", icon: TrendingUp, count: 8, color: "from-purple-500 to-pink-500" },
  { name: "Tablets", icon: Crown, count: 6, color: "from-amber-500 to-orange-500" },
  { name: "Wearables", icon: Award, count: 10, color: "from-emerald-500 to-teal-500" },
];

const TopReview = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Editorial Style */}
      <section className="relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 pt-16 pb-20">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm font-medium">
              <Award className="w-4 h-4 mr-2" />
              Editor's Choice Awards 2024
            </Badge>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 tracking-tight">
              Top Reviews
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Our meticulously curated selection of the finest tech products, 
              handpicked by our expert reviewers for exceptional quality and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Editor's Picks - Magazine Layout */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
        <div className="flex items-center gap-4 mb-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <Crown className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground">Editor's Picks</h2>
              <p className="text-muted-foreground">Award-winning products of the year</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {editorsPicks.map((item, index) => (
            <Link
              key={item.slug}
              to={`/review/${item.slug}`}
              className={`group relative overflow-hidden rounded-2xl bg-card border border-border/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 ${
                index === 0 ? "lg:row-span-2" : ""
              }`}
            >
              {/* Award Badge */}
              <div className="absolute top-4 left-4 z-10">
                <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 shadow-lg">
                  <Award className="w-3 h-3 mr-1" />
                  {item.award}
                </Badge>
              </div>

              {/* Image Container */}
              <div className={`relative overflow-hidden bg-gradient-to-br from-muted/30 to-muted/10 ${
                index === 0 ? "aspect-[4/5]" : "aspect-[4/3]"
              }`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain p-8 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-primary uppercase tracking-wider">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-foreground">{item.rating}</span>
                  </div>
                </div>

                <h3 className={`font-serif font-bold text-foreground group-hover:text-primary transition-colors ${
                  index === 0 ? "text-2xl" : "text-xl"
                }`}>
                  {item.title}
                </h3>

                <div className="flex items-start gap-2 text-muted-foreground">
                  <Quote className="w-4 h-4 mt-1 flex-shrink-0 text-primary/50" />
                  <p className="text-sm italic leading-relaxed">{item.quote}</p>
                </div>

                <div className="flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                  Read Review
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Category Stats - Sleek Cards */}
      <section className="bg-gradient-to-r from-card via-card/80 to-card border-y border-border/50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categoryHighlights.map((cat) => (
              <div
                key={cat.name}
                className="relative overflow-hidden rounded-xl p-6 bg-background/50 border border-border/30 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${cat.color} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />
                <cat.icon className={`w-8 h-8 mb-3 bg-gradient-to-br ${cat.color} bg-clip-text text-transparent`} style={{ color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text' }} />
                <div className="text-3xl font-bold text-foreground mb-1">{cat.count}</div>
                <div className="text-sm text-muted-foreground">{cat.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Rated - Elegant List */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <Star className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground">Highest Rated</h2>
              <p className="text-muted-foreground">Products that exceeded expectations</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {topRated.map((item, index) => (
            <Link
              key={item.slug}
              to={`/review/${item.slug}`}
              className="group flex items-center gap-6 p-4 rounded-2xl bg-card/50 border border-border/30 hover:bg-card hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              {/* Rank */}
              <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-muted/50 to-muted/30 text-xl font-bold text-muted-foreground group-hover:from-primary/20 group-hover:to-primary/10 group-hover:text-primary transition-all">
                {index + 1}
              </div>

              {/* Image */}
              <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-muted/30 to-muted/10 p-2 flex-shrink-0 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline" className="text-xs px-2 py-0.5">
                    {item.category}
                  </Badge>
                </div>
                <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors truncate">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-1 hidden md:block">
                  {item.excerpt}
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-amber-600 dark:text-amber-400">{item.rating}</span>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section - Premium Feel */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
        
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-20 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Discover More Expert Reviews
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            Explore our comprehensive library of in-depth tech reviews, buying guides, and comparison articles.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/laptops"
              className="px-6 py-3 rounded-full bg-white text-primary font-semibold hover:bg-white/90 transition-colors"
            >
              Browse Laptops
            </Link>
            <Link
              to="/phones"
              className="px-6 py-3 rounded-full bg-white/10 text-white font-semibold border border-white/30 hover:bg-white/20 transition-colors"
            >
              Explore Phones
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TopReview;
