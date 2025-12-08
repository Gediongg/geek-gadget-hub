import { Laptop } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryHero from "@/components/CategoryHero";
import CategoryProductCard from "@/components/CategoryProductCard";
import FeaturedProductBanner from "@/components/FeaturedProductBanner";

// Import images
import macbookAir from "@/assets/macbook-air.png";
import dellLaptop from "@/assets/dell-laptop.png";
import lenovoLaptop from "@/assets/lenovo-laptop.png";
import thinkpadLaptop from "@/assets/thinkpad-laptop.png";
import acerLaptop from "@/assets/acer-laptop.png";
import msiLaptop from "@/assets/msi-laptop.png";

const laptopProducts = [
  {
    title: "MacBook Air M3 (2024)",
    image: macbookAir,
    rating: 4.8,
    reviewCount: 324,
    price: "$1,099",
    excerpt: "Apple's thinnest laptop gets the M3 chip, bringing incredible performance to an already beloved design.",
    slug: "macbook-air-m3-review",
    badge: "Best Overall",
    badgeVariant: "default" as const,
    specs: ["M3 Chip", "15.3\" Display", "18hr Battery"],
  },
  {
    title: "Dell XPS 15 (2024)",
    image: dellLaptop,
    rating: 4.6,
    reviewCount: 218,
    price: "$1,299",
    excerpt: "The XPS 15 continues to set the standard for Windows ultrabooks with its stunning OLED display.",
    slug: "dell-xps-15-review",
    badge: "Best Windows",
    badgeVariant: "secondary" as const,
    specs: ["Intel Core Ultra 7", "15.6\" OLED", "RTX 4050"],
  },
  {
    title: "Lenovo Yoga 9i Gen 8",
    image: lenovoLaptop,
    rating: 4.5,
    reviewCount: 156,
    price: "$1,449",
    excerpt: "A premium 2-in-1 convertible with exceptional build quality and versatile performance.",
    slug: "lenovo-yoga-9i-review",
    specs: ["Intel Core i7", "14\" OLED", "Rotating Soundbar"],
  },
  {
    title: "ThinkPad X1 Carbon Gen 11",
    image: thinkpadLaptop,
    rating: 4.7,
    reviewCount: 289,
    price: "$1,549",
    excerpt: "The legendary business laptop gets faster internals while maintaining its iconic keyboard.",
    slug: "thinkpad-x1-carbon-review",
    badge: "Best Business",
    badgeVariant: "default" as const,
    specs: ["Intel vPro", "14\" 2.8K", "1.12kg"],
  },
  {
    title: "Acer Swift Go 14 OLED",
    image: acerLaptop,
    rating: 4.3,
    reviewCount: 98,
    price: "$899",
    excerpt: "An affordable OLED laptop that punches above its weight class in display quality.",
    slug: "acer-swift-go-14-review",
    badge: "Best Value",
    badgeVariant: "secondary" as const,
    specs: ["AMD Ryzen 7", "14\" OLED", "1.25kg"],
  },
  {
    title: "MSI Creator Z16 HX Studio",
    image: msiLaptop,
    rating: 4.4,
    reviewCount: 67,
    price: "$2,799",
    excerpt: "A powerhouse for creative professionals with desktop-class performance.",
    slug: "msi-creator-z16-review",
    specs: ["Intel Core i9", "RTX 4070", "Mini-LED"],
  },
];

const Laptops = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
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
          image={macbookAir}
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
              <CategoryProductCard key={product.slug} {...product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Laptops;
