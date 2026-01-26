import { useState } from "react";
import { Smartphone } from "lucide-react";
import Footer from "@/components/Footer";
import CategoryHero from "@/components/CategoryHero";
import CategoryProductCard from "@/components/CategoryProductCard";
import FeaturedProductBanner from "@/components/FeaturedProductBanner";
import { getProductImage } from "@/data/productImages";
import { phoneProducts, phoneFilterTags } from "@/data/phoneData";

const Phones = () => {
  const [activeFilter, setActiveFilter] = useState<string | undefined>();

  const productsWithImages = phoneProducts.map(product => ({
    ...product,
    image: getProductImage(product.title, 'phone'),
  }));

  // Get top product for featured banner
  const featuredProduct = productsWithImages[0];

  return (
    <div className="min-h-screen bg-background">
      
      <CategoryHero
        title="Phone Reviews"
        description="Comprehensive smartphone reviews with detailed specifications, scoring, and real-world performance analysis. Find your perfect device."
        productCount={phoneProducts.length}
        icon={<Smartphone className="w-6 h-6" />}
        filterTags={phoneFilterTags}
        activeFilter={activeFilter}
        onFilterChange={(tag) => setActiveFilter(activeFilter === tag ? undefined : tag)}
      />

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-12 space-y-12">
        {/* Featured Product */}
        <FeaturedProductBanner
          title={featuredProduct.title}
          subtitle={`${featuredProduct.versusScore} points - ${featuredProduct.excerpt}`}
          image={featuredProduct.image}
          rating={featuredProduct.versusScore / 20}
          slug={featuredProduct.slug}
          highlights={[
            `${featuredProduct.specs.screenSize} Display`,
            `${featuredProduct.specs.ram} RAM`,
            `${featuredProduct.specs.pixelDensity} Pixel Density`,
            `${featuredProduct.specs.battery} Battery`,
          ]}
        />

        {/* Product Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">All Phone Reviews</h2>
            <span className="text-sm text-muted-foreground">{phoneProducts.length} products</span>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {productsWithImages.map((product) => (
              <CategoryProductCard 
                key={product.slug} 
                title={product.title}
                image={product.image}
                versusScore={product.versusScore}
                price={product.price}
                excerpt={product.excerpt}
                slug={product.slug}
                badge={product.badge}
                badgeVariant={product.badgeVariant}
                specs={product.specs}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Phones;
