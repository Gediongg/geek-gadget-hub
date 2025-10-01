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
        <div className="relative">
          <Carousel className="w-full">
            <CarouselContent>
              {carouselImages.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl p-6 shadow-lg">
                    <div className="flex flex-col lg:flex-row items-center gap-8">
                      {/* Image section */}
                      <div className="relative w-full lg:w-1/2 flex justify-center items-center">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="rounded-xl drop-shadow-2xl object-contain mix-blend-screen max-h-[400px]"
                        />
                      </div>

                      {/* Text section */}
                      <div className="w-full lg:w-1/2 text-foreground">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-3">
                          Best Gadgets of 2025
                        </h2>
                        <p className="text-muted-foreground mb-6 text-base lg:text-lg">
                          A comprehensive roundup of the best tech gadgets on the market in 2025. 
                          From smartphones to cameras and laptops, we've tested them all to help 
                          you make the perfect choice.
                        </p>
                        <Button size="lg" className="px-8 py-3">
                          Read More
                        </Button>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>
      </div>
    </section>;
};
export default HeroSection;