import { Button } from "@/components/ui/button";
import galaxyS25 from "@/assets/galaxy-s25-ultra-real.png";
import macbookAir from "@/assets/macbook-air.png";
import iphone15 from "@/assets/iphone15.png";
import sonyA7iv from "@/assets/sony-a7iv.png";
import asusRogAlly from "@/assets/asus-rog-ally-x.png";
import dellLaptop from "@/assets/dell-laptop.png";

interface Deal {
  id: number;
  image: string;
  title: string;
  description: string;
  originalPrice: number;
  discountedPrice: number;
  discount: string;
  link: string;
}

const DealsSection = () => {
  const deals: Deal[] = [
    {
      id: 1,
      image: macbookAir,
      title: "MacBook Air M3",
      description: "13-inch, 8GB RAM, 256GB SSD - Perfect for students and professionals",
      originalPrice: 1099,
      discountedPrice: 849,
      discount: "23% OFF",
      link: "#"
    },
    {
      id: 2,
      image: galaxyS25,
      title: "Samsung Galaxy S25 Ultra",
      description: "256GB, 12GB RAM - Latest flagship with AI features",
      originalPrice: 1299,
      discountedPrice: 999,
      discount: "23% OFF",
      link: "#"
    },
    {
      id: 3,
      image: iphone15,
      title: "iPhone 15 Pro",
      description: "128GB - Titanium design with A17 Pro chip",
      originalPrice: 999,
      discountedPrice: 849,
      discount: "15% OFF",
      link: "#"
    },
    {
      id: 4,
      image: sonyA7iv,
      title: "Sony A7 IV Camera",
      description: "33MP Full-Frame Mirrorless - Professional photography",
      originalPrice: 2498,
      discountedPrice: 2198,
      discount: "12% OFF",
      link: "#"
    },
    {
      id: 5,
      image: asusRogAlly,
      title: "ASUS ROG Ally X",
      description: "Handheld Gaming Console - 1TB SSD, AMD Z1 Extreme",
      originalPrice: 799,
      discountedPrice: 649,
      discount: "19% OFF",
      link: "#"
    },
    {
      id: 6,
      image: dellLaptop,
      title: "Dell XPS 15",
      description: "Intel i7, 16GB RAM, 512GB SSD - Premium ultrabook",
      originalPrice: 1799,
      discountedPrice: 1399,
      discount: "22% OFF",
      link: "#"
    }
  ];

  return (
    <section id="deals" className="py-16 px-5 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            🔥 Hot Black Friday Deals
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Limited-time offers on the best tech products. Save big before they're gone!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative bg-muted/30 p-6 h-64 flex items-center justify-center">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-contain"
                />
                <span className="absolute top-4 right-4 bg-[#e63946] text-white px-3 py-1 rounded-full text-sm font-bold">
                  {deal.discount}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {deal.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {deal.description}
                </p>

                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-3xl font-bold text-foreground">
                    ${deal.discountedPrice}
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    ${deal.originalPrice}
                  </span>
                </div>

                <Button
                  className="w-full bg-[#e63946] hover:bg-[#d62839] text-white font-semibold"
                  size="lg"
                >
                  🛒 Shop Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="px-8 font-semibold"
          >
            View All Deals →
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DealsSection;
