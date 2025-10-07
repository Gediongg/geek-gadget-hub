import ReviewCard from "./ReviewCard";
import iphone17 from "@/assets/iphone17.png";
import galaxyS25Ultra from "@/assets/galaxy-s25-ultra.png";
import sonyA7IV from "@/assets/sony-a7iv.jpg";

const LatestReviews = () => {
  const reviews = [
    {
      title: "Asus ROG Xbox Ally X Review",
      description: "The latest iPhone models offer an improved camera system and better battery life.",
      image: iphone17,
      alt: "iPhone 17 Pro in Sierra Blue"
    },
    {
      title: "Samsung Galaxy S25 Ultra Review", 
      description: "A comprehensive review of the Samsung Galaxy S25 Ultra, highlighting its key features and performance.",
      image: galaxyS25Ultra,
      alt: "Samsung Galaxy S25 Ultra in Titanium Black with S Pen"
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