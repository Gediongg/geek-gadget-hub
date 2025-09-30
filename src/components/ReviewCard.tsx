import { Link } from "react-router-dom";

interface ReviewCardProps {
  title: string;
  description: string;
  image: string;
  alt: string;
}

const ReviewCard = ({ title, description, image, alt }: ReviewCardProps) => {
  const slugify = (text: string) => {
    return text.toLowerCase().replace(/\s+/g, '-');
  };

  return (
    <article className="bg-card rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow duration-200 overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        <div className="flex-shrink-0 sm:w-32 md:w-40 bg-muted/30">
          <img 
            src={image} 
            alt={alt}
            className="w-full h-32 sm:h-full object-cover"
          />
        </div>
        <div className="p-6 flex-1">
          <h3 className="text-xl font-bold text-foreground mb-3">
            {title}
          </h3>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            {description}
          </p>
          <Link 
            to={`/review/${slugify(title)}`}
            className="inline-flex items-center text-primary hover:text-primary/80 font-medium transition-colors duration-200"
          >
            Read more
            <svg className="ml-2 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ReviewCard;