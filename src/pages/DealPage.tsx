import { useParams, Link } from "react-router-dom";
import { getDealBySlug, getRelatedDeals } from "@/data/deals";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Tag, Flame, Check, ShoppingCart } from "lucide-react";

const DealPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const deal = getDealBySlug(slug || "");
  const relatedDeals = getRelatedDeals(slug || "", 3);

  if (!deal) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Deal Not Found</h1>
          <p className="text-muted-foreground mb-6">This deal may have expired or doesn't exist.</p>
          <Link to="/deals">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Deals
            </Button>
          </Link>
        </div>
      </div>
    );
  }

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

  return (
    <div className="min-h-screen bg-background">
      {/* Back Navigation */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <Link 
          to="/deals" 
          className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Deals
        </Link>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden bg-muted/20 border border-border flex items-center justify-center">
              <img 
                src={deal.image} 
                alt={deal.title}
                className="w-full h-full object-contain p-6"
              />
            </div>
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge className={`${getBadgeColor(deal.badgeType)} font-bold px-3 py-1 shadow-lg`}>
                {deal.badgeType === "hot" && <Flame className="w-3 h-3 mr-1 inline" />}
                {deal.badge}
              </Badge>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <Tag className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                {deal.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              {deal.title}
            </h1>

            <p className="text-lg text-muted-foreground mb-8">
              {deal.fullDescription}
            </p>

            {/* Price Section */}
            <div className="bg-card border border-border rounded-2xl p-6 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl font-bold text-foreground">{deal.salePrice}</span>
                <span className="text-xl text-muted-foreground line-through">{deal.originalPrice}</span>
                <Badge className="bg-[#e63946] text-white font-bold">{deal.discount}</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Available at {deal.retailer} • By {deal.author}
              </p>
              <a href={deal.retailerLink} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="w-full text-base font-semibold group">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Buy on {deal.retailer}
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-foreground mb-8">Key Features</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {deal.features.map((feature, index) => (
            <div 
              key={index}
              className="flex items-start gap-3 p-4 bg-card border border-border rounded-xl"
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-4 h-4 text-primary" />
              </div>
              <span className="text-foreground">{feature}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Related Deals */}
      {relatedDeals.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold text-foreground mb-8">Related Deals</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedDeals.map((relatedDeal) => (
              <Link 
                key={relatedDeal.slug}
                to={`/deal/${relatedDeal.slug}`}
                className="group"
              >
                <article className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={relatedDeal.image} 
                      alt={relatedDeal.shortTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <Badge className={`absolute top-3 right-3 ${getBadgeColor(relatedDeal.badgeType)} font-bold shadow-lg`}>
                      {relatedDeal.badge}
                    </Badge>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Tag className="w-3 h-3 text-primary" />
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                        {relatedDeal.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {relatedDeal.shortTitle}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-foreground">{relatedDeal.salePrice}</span>
                      <span className="text-sm text-muted-foreground line-through">{relatedDeal.originalPrice}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default DealPage;
