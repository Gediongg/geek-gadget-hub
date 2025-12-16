import { ArrowRight, Cpu, Smartphone, Gamepad2, Watch, Award, Sparkles } from "lucide-react";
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

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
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
        <div className="text-center max-w-4xl mx-auto mb-16">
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
        <div className="flex flex-wrap justify-center gap-4 mb-20">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredStories.map((story, index) => (
            <Link
              key={index}
              to={story.link}
              className="group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Gradient accent */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${story.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="relative">
                {/* Category tag */}
                <div className="flex items-center gap-2 mb-4">
                  <story.icon className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {story.category}
                  </span>
                </div>
                
                {/* Title */}
                <h3 className="font-serif text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {story.title}
                </h3>
                
                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {story.description}
                </p>
                
                {/* Read more indicator */}
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Read more</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom stats */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { value: "2,500+", label: "Expert Reviews" },
            { value: "150K+", label: "Monthly Readers" },
            { value: "98%", label: "Accuracy Rate" }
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
