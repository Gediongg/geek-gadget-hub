import { useProductImage } from "@/hooks/useProductImage";
import CategoryProductCard from "@/components/CategoryProductCard";

interface DynamicProductCardProps {
  title: string;
  localImage: string;
  rating: number;
  reviewCount: number;
  price?: string;
  excerpt: string;
  slug: string;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "destructive" | "outline";
  specs?: string[];
  imageSource?: 'newegg' | 'gsmarena';
}

const DynamicProductCard = ({
  title,
  localImage,
  rating,
  reviewCount,
  price,
  excerpt,
  slug,
  badge,
  badgeVariant,
  specs,
  imageSource = 'newegg',
}: DynamicProductCardProps) => {
  const { imageUrl, isLoading } = useProductImage(title, localImage, imageSource);

  return (
    <CategoryProductCard
      title={title}
      image={imageUrl || localImage}
      rating={rating}
      reviewCount={reviewCount}
      price={price}
      excerpt={excerpt}
      slug={slug}
      badge={badge}
      badgeVariant={badgeVariant}
      specs={specs}
    />
  );
};

export default DynamicProductCard;
