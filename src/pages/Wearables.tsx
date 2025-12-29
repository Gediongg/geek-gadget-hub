import { Watch } from "lucide-react";
import Footer from "@/components/Footer";
import CategoryHero from "@/components/CategoryHero";
import DynamicProductCard from "@/components/DynamicProductCard";
import FeaturedProductBanner from "@/components/FeaturedProductBanner";

// Import wearable images as fallbacks
import appleWatchUltra from "@/assets/apple-watch-ultra.png";
import galaxyWatch7 from "@/assets/galaxy-watch-7.png";
import garminFenix8 from "@/assets/garmin-fenix-8.png";
import appleWatchSeries10 from "@/assets/apple-watch-series-10.png";
import pixelWatch3 from "@/assets/pixel-watch-3.png";
import ouraRingGen3 from "@/assets/oura-ring-gen3.png";

const wearableProducts = [
  {
    title: "Apple Watch Ultra 2",
    localImage: appleWatchUltra,
    rating: 4.8,
    reviewCount: 512,
    price: "$799",
    excerpt: "The most rugged Apple Watch yet with 36-hour battery and precision dual-frequency GPS.",
    slug: "apple-watch-ultra-2-review",
    badge: "Best Premium",
    badgeVariant: "default" as const,
    specs: ["S9 SiP", "36hr Battery", "Titanium"],
    imageSource: "newegg" as const,
  },
  {
    title: "Samsung Galaxy Watch 7",
    localImage: galaxyWatch7,
    rating: 4.6,
    reviewCount: 345,
    price: "$299",
    excerpt: "Samsung's latest smartwatch brings Galaxy AI features to your wrist.",
    slug: "galaxy-watch-7-review",
    badge: "Best Android",
    badgeVariant: "secondary" as const,
    specs: ["Exynos W1000", "BioActive Sensor", "Wear OS 5"],
    imageSource: "newegg" as const,
  },
  {
    title: "Apple Watch Series 10",
    localImage: appleWatchSeries10,
    rating: 4.7,
    reviewCount: 678,
    price: "$399",
    excerpt: "Thinner design, larger display, and sleep apnea detection make this a worthy upgrade.",
    slug: "apple-watch-series-10-review",
    specs: ["S10 SiP", "Wide-Angle OLED", "Sleep Apnea"],
    imageSource: "newegg" as const,
  },
  {
    title: "Garmin Fenix 8",
    localImage: garminFenix8,
    rating: 4.9,
    reviewCount: 234,
    price: "$999",
    excerpt: "The ultimate adventure watch with AMOLED display and flashlight built in.",
    slug: "garmin-fenix-8-review",
    badge: "Best Fitness",
    badgeVariant: "default" as const,
    specs: ["AMOLED", "Solar Charging", "48-Day Battery"],
    imageSource: "newegg" as const,
  },
  {
    title: "Google Pixel Watch 3",
    localImage: pixelWatch3,
    rating: 4.4,
    reviewCount: 189,
    price: "$349",
    excerpt: "Google's best smartwatch yet with improved fitness tracking and larger display options.",
    slug: "pixel-watch-3-review",
    specs: ["Qualcomm W5", "41mm or 45mm", "Fitbit Integration"],
    imageSource: "newegg" as const,
  },
  {
    title: "Oura Ring Gen 3",
    localImage: ouraRingGen3,
    rating: 4.5,
    reviewCount: 423,
    price: "$299",
    excerpt: "The discrete health tracker that monitors sleep, activity, and readiness 24/7.",
    slug: "oura-ring-gen-3-review",
    badge: "Most Discrete",
    badgeVariant: "secondary" as const,
    specs: ["7-Day Battery", "Titanium", "SpO2 Tracking"],
    imageSource: "newegg" as const,
  },
];

const Wearables = () => {
  return (
    <div className="min-h-screen bg-background">
      
      <CategoryHero
        title="Wearable Reviews"
        description="From smartwatches to fitness trackers and smart rings, discover the wearable tech that fits your lifestyle and health goals."
        productCount={wearableProducts.length}
        icon={<Watch className="w-6 h-6" />}
      />

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-12 space-y-12">
        {/* Featured Product */}
        <FeaturedProductBanner
          title="Apple Watch Ultra 2"
          subtitle="Built for extreme adventures and everyday excellence."
          image={appleWatchUltra}
          rating={4.8}
          slug="apple-watch-ultra-2-review"
          highlights={[
            "49mm titanium case, extreme durability",
            "36-hour battery (72 in low power mode)",
            "Precision dual-frequency GPS",
            "100m water resistance with dive computer",
          ]}
        />

        {/* Product Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">All Wearable Reviews</h2>
            <span className="text-sm text-muted-foreground">{wearableProducts.length} products</span>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wearableProducts.map((product) => (
              <DynamicProductCard key={product.slug} {...product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Wearables;
