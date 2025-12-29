import { Laptop } from "lucide-react";
import Footer from "@/components/Footer";
import CategoryHero from "@/components/CategoryHero";
import DynamicProductCard from "@/components/DynamicProductCard";
import FeaturedProductBanner from "@/components/FeaturedProductBanner";

// Import images as fallbacks
import macbookAirM3 from "@/assets/macbook-air-m3.png";
import dellXps15 from "@/assets/dell-xps-15.png";
import lenovoYoga9i from "@/assets/lenovo-yoga-9i.png";
import thinkpadX1Carbon from "@/assets/thinkpad-x1-carbon.png";
import acerSwiftGo14 from "@/assets/acer-swift-go-14.png";
import msiCreatorZ16 from "@/assets/msi-creator-z16.png";

const laptopProducts = [
  {
    title: "MacBook Air M3 (2024)",
    localImage: macbookAirM3,
    rating: 4.8,
    reviewCount: 324,
    price: "$1,099",
    excerpt: "Apple's thinnest laptop gets the M3 chip, bringing incredible performance to an already beloved design.",
    slug: "macbook-air-m3-review",
    badge: "Best Overall",
    badgeVariant: "default" as const,
    specs: ["M3 Chip", "15.3\" Display", "18hr Battery"],
    imageSource: "newegg" as const,
  },
  {
    title: "Dell XPS 15 (2024)",
    localImage: dellXps15,
    rating: 4.6,
    reviewCount: 218,
    price: "$1,299",
    excerpt: "The XPS 15 continues to set the standard for Windows ultrabooks with its stunning OLED display.",
    slug: "dell-xps-15-review",
    badge: "Best Windows",
    badgeVariant: "secondary" as const,
    specs: ["Intel Core Ultra 7", "15.6\" OLED", "RTX 4050"],
    imageSource: "newegg" as const,
  },
  {
    title: "Lenovo Yoga 9i Gen 9",
    localImage: lenovoYoga9i,
    rating: 4.5,
    reviewCount: 156,
    price: "$1,449",
    excerpt: "A premium 2-in-1 convertible with exceptional build quality and versatile performance.",
    slug: "lenovo-yoga-9i-review",
    specs: ["Intel Core i7", "14\" OLED", "Rotating Soundbar"],
    imageSource: "newegg" as const,
  },
  {
    title: "ThinkPad X1 Carbon Gen 12",
    localImage: thinkpadX1Carbon,
    rating: 4.7,
    reviewCount: 289,
    price: "$1,549",
    excerpt: "The legendary business laptop gets faster internals while maintaining its iconic keyboard.",
    slug: "thinkpad-x1-carbon-review",
    badge: "Best Business",
    badgeVariant: "default" as const,
    specs: ["Intel vPro", "14\" 2.8K", "1.12kg"],
    imageSource: "newegg" as const,
  },
  {
    title: "Acer Swift Go 14 OLED",
    localImage: acerSwiftGo14,
    rating: 4.3,
    reviewCount: 98,
    price: "$899",
    excerpt: "An affordable OLED laptop that punches above its weight class in display quality.",
    slug: "acer-swift-go-14-review",
    badge: "Best Value",
    badgeVariant: "secondary" as const,
    specs: ["AMD Ryzen 7", "14\" OLED", "1.25kg"],
    imageSource: "newegg" as const,
  },
  {
    title: "MSI Creator Z16",
    localImage: msiCreatorZ16,
    rating: 4.4,
    reviewCount: 67,
    price: "$2,799",
    excerpt: "A powerhouse for creative professionals with desktop-class performance.",
    slug: "msi-creator-z16-review",
    specs: ["Intel Core i9", "RTX 4070", "Mini-LED"],
    imageSource: "newegg" as const,
  },
];

const Laptops = () => {
  return (
    <div className="min-h-screen bg-background">
      
      <CategoryHero
        title="Laptop Reviews"
        description="In-depth reviews and comparisons of the latest laptops, from ultrabooks to gaming powerhouses. Find your perfect portable workstation."
        productCount={laptopProducts.length}
        icon={<Laptop className="w-6 h-6" />}
      />

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-12 space-y-12">
        {/* Featured Product */}
        <FeaturedProductBanner
          title="MacBook Air M3 (2024)"
          subtitle="The perfect balance of power, portability, and all-day battery life."
          image={macbookAirM3}
          rating={4.8}
          slug="macbook-air-m3-review"
          highlights={[
            "Apple M3 chip with 8-core GPU",
            "Up to 18 hours of battery life",
            "Fanless, silent operation",
            "13.6\" or 15.3\" Liquid Retina display",
          ]}
        />

        {/* Product Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">All Laptop Reviews</h2>
            <span className="text-sm text-muted-foreground">{laptopProducts.length} products</span>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {laptopProducts.map((product) => (
              <DynamicProductCard key={product.slug} {...product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Laptops;
