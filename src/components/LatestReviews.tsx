import ReviewCard from "./ReviewCard";
import iphone15 from "@/assets/iphone15.jpg";
import galaxyS24 from "@/assets/galaxy-s24.jpg";
import sonyA7IV from "@/assets/sony-a7iv.jpg";

const LatestReviews = () => {
  const reviews = [
    {
      title: "iPhone 15 Review",
      description: "The latest iPhone models offer an improved camera system and better battery life.",
      image: iphone15,
      alt: "iPhone 15 Pro in Sierra Blue"
    },
    {
      title: "Samsung Galaxy S24 Review", 
      description: "A comprehensive review of the Samsung Galaxy S24, highlighting its key features and performance.",
      image: galaxyS24,
      alt: "Samsung Galaxy S24 in Amber Yellow"
    },
    {
      title: "Sony A7 IV Camera Review",
      description: "An in depth look at the Sony A7IV, a powerful mirrorless camera for photographers.",
      image: sonyA7IV,
      alt: "Sony A7 IV Mirrorless Camera"
    }
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-foreground">Latest Reviews</h2>
      <div className="space-y-6">
        {reviews.map((review, index) => (
          <ReviewCard 
            key={index}
            title={review.title}
            description={review.description}
            image={review.image}
            alt={review.alt}
          />
        ))}
      </div>
    </div>
  );
};

export default LatestReviews;