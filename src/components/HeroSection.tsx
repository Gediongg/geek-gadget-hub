import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import heroLaptop from "@/assets/hero-laptop.jpg";
import galaxyS24 from "@/assets/galaxy-s24.jpg";
import galaxyS25 from "@/assets/galaxy-s25.jpg";
import iphone15 from "@/assets/iphone15.jpg";
import iphone17 from "@/assets/iphone17.jpg";
import sonyA7iv from "@/assets/sony-a7iv.jpg";
const HeroSection = () => {
  const carouselImages = [
    { src: heroLaptop, alt: "Best Laptop of 2024" },
    { src: galaxyS24, alt: "Samsung Galaxy S24" },
    { src: galaxyS25, alt: "Samsung Galaxy S25" },
    { src: iphone15, alt: "iPhone 15" },
    { src: iphone17, alt: "iPhone 17" },
    { src: sonyA7iv, alt: "Sony A7 IV Camera" }
  ];

  return <section className="bg-background py-12 lg:py-20 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Product Carousel */}
          <div className="order-2 lg:order-1 relative">
            <Carousel className="w-full max-w-md mx-auto lg:max-w-full">
              <CarouselContent>
                {carouselImages.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="aspect-square bg-muted/30 dark:bg-gradient-to-br dark:from-[#0d1117] dark:to-[#1a1f2e] rounded-lg p-6">
                      <img 
                        src={image.src} 
                        alt={image.alt} 
                        className="w-full h-full object-contain rounded-lg" 
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>

          {/* Right side - Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground leading-tight">Best Gadgets of 2025</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">A comprehensive roundup of the best tech gadgets on the market in 2025. From smartphones to cameras and laptops, we've tested them all to help you make the perfect choice.</p>
            <Button size="lg" className="text-lg px-8 py-4">
              Read More
            </Button>
          </div>
        </div>
      </div>
    </section>;
};
export default HeroSection;