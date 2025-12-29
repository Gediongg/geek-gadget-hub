import { Gamepad2 } from "lucide-react";
import Footer from "@/components/Footer";
import CategoryHero from "@/components/CategoryHero";
import DynamicProductCard from "@/components/DynamicProductCard";
import FeaturedProductBanner from "@/components/FeaturedProductBanner";

// Import images as fallbacks
import asusRogAllyX from "@/assets/asus-rog-ally-x.png";
import steamDeckOled from "@/assets/steam-deck-oled.png";
import ps5Pro from "@/assets/ps5-pro.png";
import nintendoSwitch2 from "@/assets/nintendo-switch-2.png";
import lenovoLegionGo from "@/assets/lenovo-legion-go.png";
import xboxSeriesX from "@/assets/xbox-series-x.png";

const consoleProducts = [
  {
    title: "ASUS ROG Ally X",
    localImage: asusRogAllyX,
    rating: 4.7,
    reviewCount: 289,
    price: "$799",
    excerpt: "The definitive Windows gaming handheld with doubled battery, more RAM, and refined ergonomics.",
    slug: "asus-rog-xbox-ally-x-review",
    badge: "Best Handheld",
    badgeVariant: "default" as const,
    specs: ["AMD Z1 Extreme", "24GB RAM", "80Wh Battery"],
    imageSource: "newegg" as const,
  },
  {
    title: "Steam Deck OLED",
    localImage: steamDeckOled,
    rating: 4.8,
    reviewCount: 567,
    price: "$549",
    excerpt: "Valve's handheld gets a gorgeous HDR OLED screen and improved battery life.",
    slug: "steam-deck-oled-review",
    badge: "Best Value",
    badgeVariant: "secondary" as const,
    specs: ["AMD APU", "7.4\" OLED", "SteamOS"],
    imageSource: "newegg" as const,
  },
  {
    title: "PlayStation 5 Pro",
    localImage: ps5Pro,
    rating: 4.6,
    reviewCount: 423,
    price: "$699",
    excerpt: "Sony's mid-gen refresh brings 8K support and enhanced ray tracing performance.",
    slug: "ps5-pro-review",
    badge: "Most Powerful",
    badgeVariant: "default" as const,
    specs: ["Custom AMD", "8K Support", "2TB SSD"],
    imageSource: "newegg" as const,
  },
  {
    title: "Nintendo Switch 2",
    localImage: nintendoSwitch2,
    rating: 4.5,
    reviewCount: 834,
    price: "$399",
    excerpt: "Nintendo's next-gen hybrid console brings 4K docked gaming and backwards compatibility.",
    slug: "nintendo-switch-2-review",
    specs: ["Custom NVIDIA", "4K Docked", "Backwards Compatible"],
    imageSource: "newegg" as const,
  },
  {
    title: "Lenovo Legion Go",
    localImage: lenovoLegionGo,
    rating: 4.3,
    reviewCount: 156,
    price: "$699",
    excerpt: "Detachable controllers and a massive 8.8-inch screen set this apart from the competition.",
    slug: "lenovo-legion-go-review",
    specs: ["AMD Z1 Extreme", "8.8\" QHD+", "Detachable"],
    imageSource: "newegg" as const,
  },
  {
    title: "Xbox Series X",
    localImage: xboxSeriesX,
    rating: 4.4,
    reviewCount: 912,
    price: "$499",
    excerpt: "Microsoft's flagship console delivers 4K gaming and incredible Game Pass value.",
    slug: "xbox-series-x-review",
    specs: ["Custom AMD", "4K/120fps", "1TB SSD"],
    imageSource: "newegg" as const,
  },
];

const GameConsole = () => {
  return (
    <div className="min-h-screen bg-background">
      
      <CategoryHero
        title="Gaming Console Reviews"
        description="From portable handhelds to powerful home consoles, find the perfect gaming system for your playstyle with our in-depth reviews."
        productCount={consoleProducts.length}
        icon={<Gamepad2 className="w-6 h-6" />}
      />

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-12 space-y-12">
        {/* Featured Product */}
        <FeaturedProductBanner
          title="ASUS ROG Ally X"
          subtitle="The Windows gaming handheld that finally gets everything right."
          image={asusRogAllyX}
          rating={4.7}
          slug="asus-rog-xbox-ally-x-review"
          highlights={[
            "AMD Ryzen Z1 Extreme processor",
            "24GB LPDDR5X RAM (doubled from original)",
            "80Wh battery for extended gaming",
            "Hall-effect analog sticks prevent drift",
          ]}
        />

        {/* Product Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">All Console Reviews</h2>
            <span className="text-sm text-muted-foreground">{consoleProducts.length} products</span>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {consoleProducts.map((product) => (
              <DynamicProductCard key={product.slug} {...product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default GameConsole;
