import { ArrowRight, Cpu, Smartphone, Gamepad2, Watch, Award, Sparkles, Laptop, Camera, Headphones, Tv, Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const featuredStories = [
    {
      icon: Award,
      category: "Awards",
      title: "Best Tech of 2024",
      description: "Our editors pick the most innovative gadgets that defined the year.",
      accent: "from-amber-500/20 to-yellow-500/20",
      link: "/top-review"
    },
    {
      icon: Smartphone,
      category: "Mobile",
      title: "iPhone 17 Rumors",
      description: "Everything we know about Apple's next-gen smartphone launching in 2025.",
      accent: "from-rose-500/20 to-orange-500/20",
      link: "/phones"
    },
    {
      icon: Cpu,
      category: "CES 2025",
      title: "What to Expect",
      description: "AI laptops, smart home tech, and breakthrough displays coming to Vegas.",
      accent: "from-emerald-500/20 to-teal-500/20",
      link: "/laptops"
    },
    {
      icon: Gamepad2,
      category: "Gaming",
      title: "Nintendo Switch 2",
      description: "Launch window confirmed for 2025. Here's what the leaks reveal.",
      accent: "from-blue-500/20 to-indigo-500/20",
      link: "/game-console"
    }
  ];

  const trendingTopics = [
    { icon: Laptop, label: "AI Laptops", count: "24 articles", link: "/laptops" },
    { icon: Smartphone, label: "Galaxy S25", count: "18 articles", link: "/phones" },
    { icon: Watch, label: "Apple Watch Ultra 3", count: "12 articles", link: "/wearables" },
    { icon: Camera, label: "Sony A9 III", count: "9 articles", link: "/top-review" },
    { icon: Headphones, label: "AirPods Pro 3", count: "15 articles", link: "/top-review" },
    { icon: Tv, label: "OLED TVs 2025", count: "21 articles", link: "/top-review" },
  ];

  const latestNews = [
    {
      category: "Breaking",
      time: "2 hours ago",
      title: "Apple Announces M4 Pro and M4 Max MacBook Pro Models",
      excerpt: "The new chips deliver unprecedented performance for creative professionals.",
      image: "📱",
      link: "/review/macbook-air-m3"
    },
    {
      category: "Review",
      time: "5 hours ago",
      title: "Samsung Galaxy S25 Ultra: First Impressions",
      excerpt: "Hands-on with Samsung's most powerful smartphone yet.",
      image: "⭐",
      link: "/review/galaxy-s25-ultra"
    },
    {
      category: "Analysis",
      time: "8 hours ago",
      title: "Why 2025 Will Be the Year of AI-Powered Devices",
      excerpt: "From smartphones to laptops, AI is transforming how we interact with technology.",
      image: "🤖",
      link: "/laptops"
    },
    {
      category: "Guide",
      time: "1 day ago",
      title: "Best Gaming Monitors for PS5 and Xbox Series X",
      excerpt: "Our top picks for the ultimate console gaming experience.",
      image: "🎮",
      link: "/game-console"
    }
  ];

  const editorsPicks = [
    {
      title: "MacBook Air M3",
      subtitle: "Best Overall Laptop",
      rating: 9.5,
      image: "💻",
      link: "/review/macbook-air-m3"
    },
    {
      title: "iPhone 15 Pro Max",
      subtitle: "Best Smartphone",
      rating: 9.3,
      image: "📱",
      link: "/review/iphone-15-pro-max"
    },
    {
      title: "Sony WH-1000XM5",
      subtitle: "Best Headphones",
      rating: 9.4,
      image: "🎧",
      link: "/top-review"
    },
    {
      title: "iPad Pro M4",
      subtitle: "Best Tablet",
      rating: 9.6,
      image: "📲",
      link: "/review/ipad-pro-m4"
    }
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Premium background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30" />
      
      {/* Decorative grid pattern */}
      <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` 
        }} 
      />
      
      {/* Gradient orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-8 py-16 w-full">
        {/* Top badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">2025 Tech Preview</span>
          </div>
        </div>

        {/* Main headline */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
            The Future of Tech
            <span className="block mt-2 bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent">
              Starts Here
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Expert reviews, in-depth analysis, and exclusive insights on the technology 
            shaping tomorrow. Your trusted source since 2018.
          </p>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <Link 
            to="/top-review"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-base shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105 transition-all duration-300"
          >
            Best of 2024 Awards
            <Award className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          </Link>
          <Link 
            to="/deals"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-card border border-border text-foreground font-semibold text-base hover:bg-muted hover:border-primary/30 transition-all duration-300"
          >
            Holiday Deals
          </Link>
        </div>

        {/* Featured stories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {featuredStories.map((story, index) => (
            <Link
              key={index}
              to={story.link}
              className="group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${story.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="relative">
                <div className="flex items-center gap-2 mb-4">
                  <story.icon className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {story.category}
                  </span>
                </div>
                
                <h3 className="font-serif text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {story.title}
                </h3>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {story.description}
                </p>
                
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Read more</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Trending Topics Bar */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-bold text-foreground">Trending Topics</h2>
            <Link to="/top-review" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {trendingTopics.map((topic, index) => (
              <Link
                key={index}
                to={topic.link}
                className="group flex flex-col items-center p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
              >
                <topic.icon className="w-6 h-6 text-primary mb-2 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-foreground text-sm text-center">{topic.label}</span>
                <span className="text-xs text-muted-foreground mt-1">{topic.count}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Two Column Layout: Latest News + Editor's Picks */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Latest News - 2 columns */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl font-bold text-foreground">Latest News</h2>
              <Link to="/top-review" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                All news <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-4">
              {latestNews.map((news, index) => (
                <Link
                  key={index}
                  to={news.link}
                  className="group flex gap-4 p-4 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-3xl">
                    {news.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary">{news.category}</span>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {news.time}
                      </span>
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                      {news.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                      {news.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Editor's Picks Sidebar */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl font-bold text-foreground">Editor's Picks</h2>
            </div>
            <div className="space-y-4">
              {editorsPicks.map((pick, index) => (
                <Link
                  key={index}
                  to={pick.link}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-card/80 to-card/50 border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-2xl">
                    {pick.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm">
                      {pick.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">{pick.subtitle}</p>
                  </div>
                  <div className="flex-shrink-0 px-2 py-1 rounded-md bg-primary/10 text-primary font-bold text-sm">
                    {pick.rating}
                  </div>
                </Link>
              ))}
            </div>
            
            {/* Quick Stats */}
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border/50">
              <h4 className="font-semibold text-foreground mb-3">This Week</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">New Reviews</span>
                  <span className="font-semibold text-foreground">24</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Products Tested</span>
                  <span className="font-semibold text-foreground">18</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Comparisons</span>
                  <span className="font-semibold text-foreground">7</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom stats */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 pt-8 border-t border-border/50">
          {[
            { value: "2,500+", label: "Expert Reviews" },
            { value: "150K+", label: "Monthly Readers" },
            { value: "98%", label: "Accuracy Rate" },
            { value: "50+", label: "Tech Categories" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-serif text-3xl md:text-4xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
