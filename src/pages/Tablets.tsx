import { Tablet } from "lucide-react";
import Footer from "@/components/Footer";
import CategoryHero from "@/components/CategoryHero";
import DynamicProductCard from "@/components/DynamicProductCard";
import FeaturedProductBanner from "@/components/FeaturedProductBanner";

// Import tablet images as fallbacks
import ipadProM4 from "@/assets/ipad-pro-m4.png";
import galaxyTabS9 from "@/assets/galaxy-tab-s9.png";
import surfacePro from "@/assets/surface-pro.png";
import ipadAirM2 from "@/assets/ipad-air-m2.png";
import oneplusPad2 from "@/assets/oneplus-pad-2.png";
import ipadMini2024 from "@/assets/ipad-mini-2024.png";

const tabletProducts = [
  {
    title: "iPad Pro M4 (2024)",
    localImage: ipadProM4,
    rating: 4.9,
    reviewCount: 456,
    price: "$999",
    excerpt: "The thinnest Apple device ever made, with an incredible tandem OLED display and M4 power.",
    slug: "ipad-pro-m4-review",
    badge: "Best Overall",
    badgeVariant: "default" as const,
    specs: ["M4 Chip", "13\" OLED", "5.1mm Thin"],
    imageSource: "newegg" as const,
  },
  {
    title: "Samsung Galaxy Tab S9 Ultra",
    localImage: galaxyTabS9,
    rating: 4.7,
    reviewCount: 312,
    price: "$1,199",
    excerpt: "Samsung's massive 14.6-inch tablet is a productivity powerhouse with S Pen included.",
    slug: "galaxy-tab-s9-ultra-review",
    badge: "Best Android",
    badgeVariant: "secondary" as const,
    specs: ["Snapdragon 8 Gen 2", "14.6\" AMOLED", "S Pen"],
    imageSource: "newegg" as const,
  },
  {
    title: "iPad Air M2 (2024)",
    localImage: ipadAirM2,
    rating: 4.6,
    reviewCount: 278,
    price: "$599",
    excerpt: "The perfect middle ground with M2 power and now available in two sizes.",
    slug: "ipad-air-m2-review",
    badge: "Best Value",
    badgeVariant: "default" as const,
    specs: ["M2 Chip", "11\" or 13\"", "Liquid Retina"],
    imageSource: "newegg" as const,
  },
  {
    title: "Microsoft Surface Pro 11",
    localImage: surfacePro,
    rating: 4.5,
    reviewCount: 189,
    price: "$1,099",
    excerpt: "Windows 11 on ARM finally delivers with Snapdragon X Elite performance.",
    slug: "surface-pro-11-review",
    specs: ["Snapdragon X Elite", "13\" OLED", "Windows 11"],
    imageSource: "newegg" as const,
  },
  {
    title: "OnePlus Pad 2",
    localImage: oneplusPad2,
    rating: 4.3,
    reviewCount: 124,
    price: "$549",
    excerpt: "A compelling alternative with flagship specs at a mid-range price point.",
    slug: "oneplus-pad-2-review",
    specs: ["Snapdragon 8 Gen 3", "12.1\" LCD", "67W Charging"],
    imageSource: "newegg" as const,
  },
  {
    title: "iPad Mini (2024)",
    localImage: ipadMini2024,
    rating: 4.4,
    reviewCount: 203,
    price: "$499",
    excerpt: "The most portable iPad gets A17 Pro and Apple Intelligence support.",
    slug: "ipad-mini-2024-review",
    specs: ["A17 Pro", "8.3\" Display", "Apple Pencil Pro"],
    imageSource: "newegg" as const,
  },
];

const Tablets = () => {
  return (
    <div className="min-h-screen bg-background">
      
      <CategoryHero
        title="Tablet Reviews"
        description="Expert reviews of the latest tablets for creativity, productivity, and entertainment. From iPads to Android tablets and Windows 2-in-1s."
        productCount={tabletProducts.length}
        icon={<Tablet className="w-6 h-6" />}
      />

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-12 space-y-12">
        {/* Featured Product */}
        <FeaturedProductBanner
          title="iPad Pro M4 (2024)"
          subtitle="Apple's thinnest device ever redefines what a tablet can be."
          image={ipadProM4}
          rating={4.9}
          slug="ipad-pro-m4-review"
          highlights={[
            "Revolutionary tandem OLED display",
            "M4 chip with 10-core CPU",
            "Just 5.1mm thin, lighter than ever",
            "Apple Pencil Pro with haptic feedback",
          ]}
        />

        {/* Product Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">All Tablet Reviews</h2>
            <span className="text-sm text-muted-foreground">{tabletProducts.length} products</span>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tabletProducts.map((product) => (
              <DynamicProductCard key={product.slug} {...product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Tablets;
