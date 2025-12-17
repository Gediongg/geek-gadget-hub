import ReviewCard from "./ReviewCard";
import iphone17 from "@/assets/iphone17.png";
import galaxyS25Ultra from "@/assets/galaxy-s25-ultra.png";
import asusRogAllyX from "@/assets/asus-rog-ally-x.png";
import { Sparkles, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const LatestReviews = () => {
  const reviews = [
    {
      title: "Apple iPhone Air",
      description: "The latest iPhone models offer an improved camera system and better battery life.",
      image: iphone17,
      alt: "iPhone 17 Pro in Sierra Blue",
      link: "/phones"
    },
    {
      title: "Samsung Galaxy S25 Ultra Review", 
      description: "A comprehensive review of the Samsung Galaxy S25 Ultra, highlighting its key features and performance.",
      image: galaxyS25Ultra,
      alt: "Samsung Galaxy S25 Ultra in Titanium Black with S Pen",
      link: "/phones"
    },
    {
      title: "Asus ROG Xbox Ally X Review",
      description: "An in depth look at the Asus ROG Ally X, a powerful gaming handheld device.",
      image: asusRogAllyX,
      alt: "Asus ROG Ally X gaming handheld with RGB lighting",
      link: "/game-console"
    }
  ];

  return (
    <div className="relative space-y-8">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
            Latest Reviews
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

      {/* Reviews Grid */}
      <div className="space-y-4">
        {reviews.map((review, index) => (
          <Link 
            key={index}
            to={review.link}
            className="block group"
          >
            <div className="relative p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300">
              <div className="flex gap-4">
                {/* Image */}
                <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                  <img 
                    src={review.image} 
                    alt={review.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                {/* Content */}
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {review.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {review.description}
                  </p>
                  <span className="mt-3 text-xs font-medium text-primary flex items-center gap-1">
                    Read Review
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default LatestReviews;
