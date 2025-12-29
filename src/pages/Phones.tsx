import { Smartphone } from "lucide-react";
import Footer from "@/components/Footer";
import CategoryHero from "@/components/CategoryHero";
import DynamicProductCard from "@/components/DynamicProductCard";
import FeaturedProductBanner from "@/components/FeaturedProductBanner";

// Import images as fallbacks
import galaxyS25Ultra from "@/assets/galaxy-s25-ultra.png";
import galaxyS25Plus from "@/assets/galaxy-s25-plus.png";
import iphone15Pro from "@/assets/iphone-15-pro.png";
import iphone16ProMax from "@/assets/iphone-16-pro-max.png";
import galaxyS24Ultra from "@/assets/galaxy-s24-ultra.png";

const phoneProducts = [
  {
    title: "Samsung Galaxy S25 Ultra",
    localImage: galaxyS25Ultra,
    rating: 4.9,
    reviewCount: 412,
    price: "$1,299",
    excerpt: "Samsung's ultimate flagship with a built-in S Pen, 200MP camera, and titanium design.",
    slug: "samsung-galaxy-s25-ultra-review",
    badge: "Best Android",
    badgeVariant: "default" as const,
    specs: ["Snapdragon 8 Gen 4", "200MP Camera", "5000mAh"],
    imageSource: "gsmarena" as const,
  },
  {
    title: "iPhone 16 Pro Max",
    localImage: iphone16ProMax,
    rating: 4.8,
    reviewCount: 567,
    price: "$1,199",
    excerpt: "Apple's most advanced iPhone features the A18 Pro chip and revolutionary camera system.",
    slug: "iphone-16-pro-max-review",
    badge: "Best iPhone",
    badgeVariant: "default" as const,
    specs: ["A18 Pro", "48MP Main", "Titanium"],
    imageSource: "gsmarena" as const,
  },
  {
    title: "Samsung Galaxy S25+",
    localImage: galaxyS25Plus,
    rating: 4.6,
    reviewCount: 234,
    price: "$999",
    excerpt: "The sweet spot in Samsung's lineup with flagship features at a more accessible price.",
    slug: "samsung-galaxy-s25-plus-review",
    specs: ["Snapdragon 8 Gen 4", "50MP Camera", "4900mAh"],
    imageSource: "gsmarena" as const,
  },
  {
    title: "iPhone 15 Pro",
    localImage: iphone15Pro,
    rating: 4.7,
    reviewCount: 689,
    price: "$999",
    excerpt: "Still an excellent choice with Action Button, titanium design, and USB-C.",
    slug: "iphone-15-pro-review",
    badge: "Best Value iPhone",
    badgeVariant: "secondary" as const,
    specs: ["A17 Pro", "48MP Main", "USB-C"],
    imageSource: "gsmarena" as const,
  },
  {
    title: "Samsung Galaxy S24 Ultra",
    localImage: galaxyS24Ultra,
    rating: 4.5,
    reviewCount: 823,
    price: "$899",
    excerpt: "Last year's flagship at a reduced price - still incredibly capable.",
    slug: "samsung-galaxy-s24-ultra-review",
    badge: "Price Drop",
    badgeVariant: "destructive" as const,
    specs: ["Snapdragon 8 Gen 3", "200MP Camera", "S Pen"],
    imageSource: "gsmarena" as const,
  },
];

const Phones = () => {
  return (
    <div className="min-h-screen bg-background">
      
      <CategoryHero
        title="Phone Reviews"
        description="Comprehensive smartphone reviews covering camera quality, performance, battery life, and real-world usage. Find your next daily driver."
        productCount={phoneProducts.length}
        icon={<Smartphone className="w-6 h-6" />}
      />

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-12 space-y-12">
        {/* Featured Product */}
        <FeaturedProductBanner
          title="Samsung Galaxy S25 Ultra"
          subtitle="The ultimate Android flagship pushes mobile photography and AI to new heights."
          image={galaxyS25Ultra}
          rating={4.9}
          slug="samsung-galaxy-s25-ultra-review"
          highlights={[
            "200MP main sensor with optical zoom",
            "Built-in S Pen for note-taking",
            "Galaxy AI features throughout",
            "Titanium frame, 6.8\" QHD+ display",
          ]}
        />

        {/* Product Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">All Phone Reviews</h2>
            <span className="text-sm text-muted-foreground">{phoneProducts.length} products</span>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {phoneProducts.map((product) => (
              <DynamicProductCard key={product.slug} {...product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Phones;
