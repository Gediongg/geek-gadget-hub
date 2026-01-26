import { Link } from "react-router-dom";
import { Search, Trophy, TrendingUp, ChevronRight, Sparkles, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { comparisons, comparisonCategories, getHotComparisons, platformStats } from "@/data/comparisons";
import Footer from "@/components/Footer";

const Compare = () => {
  const hotComparisons = getHotComparisons(8);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/30 py-20">
        {/* Decorative elements */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Compare Any Tech Product</span>
            </div>
          </div>

          {/* Headline */}
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
              Find the
              <span className="block mt-2 bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent">
                Perfect Tech
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Compare specifications, features, and performance across {platformStats.totalProducts} products 
              in {platformStats.totalCategories} categories.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search products to compare (e.g., iPhone 17 vs Galaxy S25)"
                className="w-full pl-12 pr-4 py-6 text-lg rounded-full border-2 border-border focus:border-primary/50 bg-card/50 backdrop-blur-sm"
              />
            </div>
          </div>

          {/* Platform Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { value: platformStats.totalProducts, label: "Products" },
              { value: platformStats.totalCategories, label: "Categories" },
              { value: platformStats.totalComparisons, label: "Comparisons" },
              { value: platformStats.dailyUsers, label: "Daily Users" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-serif text-3xl md:text-4xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                <Zap className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                Browse Categories
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {comparisonCategories.map((category, index) => (
              <Link
                key={index}
                to={`/${category.slug}`}
                className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
              >
                <category.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{category.productCount} products</p>
                <p className="text-xs text-primary/80 line-clamp-1">{category.topComparison}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Hot Comparisons */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                Popular Comparisons
              </h2>
            </div>
            <Link
              to="/top-review"
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group"
            >
              View all
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hotComparisons.map((comparison, index) => (
              <Link
                key={index}
                to={`/compare/${comparison.slug}`}
                className="group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  {/* Product 1 */}
                  <div className="flex-1 text-center">
                    <div className="w-20 h-20 mx-auto mb-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 p-2 overflow-hidden">
                      <img
                        src={comparison.product1.image}
                        alt={comparison.product1.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h4 className="font-semibold text-sm text-foreground line-clamp-2">
                      {comparison.product1.name}
                    </h4>
                    <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-primary/10 text-primary font-bold text-sm">
                      {comparison.product1.score}
                    </div>
                  </div>

                  {/* VS Badge */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">VS</span>
                    </div>
                  </div>

                  {/* Product 2 */}
                  <div className="flex-1 text-center">
                    <div className="w-20 h-20 mx-auto mb-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 p-2 overflow-hidden">
                      <img
                        src={comparison.product2.image}
                        alt={comparison.product2.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h4 className="font-semibold text-sm text-foreground line-clamp-2">
                      {comparison.product2.name}
                    </h4>
                    <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-primary/10 text-primary font-bold text-sm">
                      {comparison.product2.score}
                    </div>
                  </div>
                </div>

                {/* Winner badge */}
                {comparison.winner !== "tie" && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-amber-500/20 text-amber-600 border-amber-500/30 gap-1">
                      <Trophy className="w-3 h-3" />
                      Winner: {comparison.winner === "product1" ? comparison.product1.name.split(" ")[0] : comparison.product2.name.split(" ")[0]}
                    </Badge>
                  </div>
                )}

                {/* Key difference */}
                <p className="mt-4 text-sm text-muted-foreground text-center line-clamp-1">
                  {comparison.keyDifference}
                </p>

                {/* View count */}
                <div className="mt-3 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <TrendingUp className="w-3 h-3" />
                  {comparison.viewCount} comparisons
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How We Score */}
      <section className="py-16 px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Trophy className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">How We Score</span>
          </div>
          
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            Transparent & Data-Driven
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our Versus Score (0-100) is calculated using a proprietary algorithm that weighs 
            specifications, real-world performance, user reviews, and expert analysis.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Specifications",
                description: "We analyze 100+ technical specs for each product category",
                weight: "40%",
              },
              {
                title: "Performance",
                description: "Real-world benchmarks and lab tests from trusted sources",
                weight: "35%",
              },
              {
                title: "User Feedback",
                description: "Aggregated reviews and ratings from verified purchasers",
                weight: "25%",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50"
              >
                <div className="text-3xl font-bold text-primary mb-2">{item.weight}</div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Compare;
