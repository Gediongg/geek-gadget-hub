import { Button } from "@/components/ui/button";
import heroLaptop from "@/assets/hero-laptop.jpg";

const HeroSection = () => {
  return (
    <section className="bg-white py-12 lg:py-20 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Laptop Image */}
          <div className="order-2 lg:order-1">
            <img 
              src={heroLaptop} 
              alt="Best Laptop of 2024" 
              className="w-full h-auto max-w-md mx-auto lg:max-w-full"
            />
          </div>

          {/* Right side - Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight">
              Best Laptops of 2024
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A comprehensive roundup of the best laptops on the market in 2024. 
              From ultrabooks to gaming machines, we've tested them all to help you 
              make the perfect choice.
            </p>
            <Button size="lg" className="text-lg px-8 py-4">
              Read More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;