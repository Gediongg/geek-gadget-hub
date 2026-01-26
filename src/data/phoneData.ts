// Phone data with Versus-style specifications and scoring

export interface PhoneSpecs {
  screenSize: string;
  ram: string;
  pixelDensity: string;
  battery: string;
}

export interface PhoneProduct {
  title: string;
  versusScore: number;
  price: string;
  specs: PhoneSpecs;
  slug: string;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "destructive";
  excerpt: string;
}

export const phoneProducts: PhoneProduct[] = [
  {
    title: "Xiaomi 15 Ultra",
    versusScore: 100,
    price: "$1,099",
    specs: { screenSize: "6.73\"", ram: "16GB", pixelDensity: "522 ppi", battery: "6000 mAh" },
    slug: "xiaomi-15-ultra-review",
    badge: "#1 Best Phone",
    badgeVariant: "default",
    excerpt: "The ultimate flagship with class-leading specs, massive battery, and exceptional camera system.",
  },
  {
    title: "Samsung Galaxy S25 Ultra",
    versusScore: 99,
    price: "$1,299",
    specs: { screenSize: "6.9\"", ram: "12GB", pixelDensity: "498 ppi", battery: "5000 mAh" },
    slug: "samsung-galaxy-s25-ultra-review",
    badge: "Best Android",
    badgeVariant: "default",
    excerpt: "Samsung's ultimate flagship with built-in S Pen, 200MP camera, and titanium design.",
  },
  {
    title: "Vivo X200 Ultra",
    versusScore: 99,
    price: "$1,199",
    specs: { screenSize: "6.82\"", ram: "16GB", pixelDensity: "510 ppi", battery: "6000 mAh" },
    slug: "vivo-x200-ultra-review",
    badge: "Best Camera",
    badgeVariant: "default",
    excerpt: "Zeiss optics excellence with incredible low-light performance and portrait capabilities.",
  },
  {
    title: "OnePlus 13",
    versusScore: 97,
    price: "$899",
    specs: { screenSize: "6.82\"", ram: "16GB", pixelDensity: "510 ppi", battery: "6000 mAh" },
    slug: "oneplus-13-review",
    badge: "Best Value",
    badgeVariant: "secondary",
    excerpt: "Flagship killer returns with top-tier specs at a competitive price point.",
  },
  {
    title: "Google Pixel 9 Pro XL",
    versusScore: 96,
    price: "$1,099",
    specs: { screenSize: "6.8\"", ram: "16GB", pixelDensity: "486 ppi", battery: "5060 mAh" },
    slug: "google-pixel-9-pro-xl-review",
    badge: "Best AI",
    badgeVariant: "default",
    excerpt: "Google's AI powerhouse with the best computational photography and 7 years of updates.",
  },
  {
    title: "Samsung Galaxy S25+",
    versusScore: 95,
    price: "$999",
    specs: { screenSize: "6.7\"", ram: "12GB", pixelDensity: "501 ppi", battery: "4900 mAh" },
    slug: "samsung-galaxy-s25-plus-review",
    excerpt: "The sweet spot in Samsung's lineup with flagship features at a more accessible price.",
  },
  {
    title: "iPhone 16 Pro Max",
    versusScore: 94,
    price: "$1,199",
    specs: { screenSize: "6.9\"", ram: "8GB", pixelDensity: "460 ppi", battery: "4685 mAh" },
    slug: "iphone-16-pro-max-review",
    badge: "Best iPhone",
    badgeVariant: "default",
    excerpt: "Apple's most advanced iPhone with A18 Pro chip and revolutionary camera system.",
  },
  {
    title: "Xiaomi 15",
    versusScore: 93,
    price: "$799",
    specs: { screenSize: "6.36\"", ram: "16GB", pixelDensity: "522 ppi", battery: "5400 mAh" },
    slug: "xiaomi-15-review",
    excerpt: "Compact flagship with incredible display density and Leica-tuned cameras.",
  },
  {
    title: "Samsung Galaxy Z Fold 6",
    versusScore: 92,
    price: "$1,899",
    specs: { screenSize: "7.6\"", ram: "12GB", pixelDensity: "374 ppi", battery: "4400 mAh" },
    slug: "samsung-galaxy-z-fold-6-review",
    badge: "Best Foldable",
    badgeVariant: "default",
    excerpt: "The most refined foldable yet with improved durability and productivity features.",
  },
  {
    title: "Google Pixel 9 Pro",
    versusScore: 91,
    price: "$999",
    specs: { screenSize: "6.3\"", ram: "16GB", pixelDensity: "495 ppi", battery: "4700 mAh" },
    slug: "google-pixel-9-pro-review",
    excerpt: "Compact Pro with all the AI features and exceptional camera in a smaller form factor.",
  },
  {
    title: "OnePlus 12",
    versusScore: 90,
    price: "$799",
    specs: { screenSize: "6.82\"", ram: "16GB", pixelDensity: "510 ppi", battery: "5400 mAh" },
    slug: "oneplus-12-review",
    excerpt: "Previous gen flagship still delivers exceptional performance and fast charging.",
  },
  {
    title: "iPhone 16 Pro",
    versusScore: 89,
    price: "$999",
    specs: { screenSize: "6.3\"", ram: "8GB", pixelDensity: "460 ppi", battery: "3582 mAh" },
    slug: "iphone-16-pro-review",
    excerpt: "Pro features in a more compact size with the powerful A18 Pro chip.",
  },
  {
    title: "Samsung Galaxy S24 Ultra",
    versusScore: 88,
    price: "$899",
    specs: { screenSize: "6.8\"", ram: "12GB", pixelDensity: "505 ppi", battery: "5000 mAh" },
    slug: "samsung-galaxy-s24-ultra-review",
    badge: "Price Drop",
    badgeVariant: "destructive",
    excerpt: "Last year's flagship at a reduced price - still incredibly capable with S Pen.",
  },
  {
    title: "Motorola Edge 50 Ultra",
    versusScore: 87,
    price: "$799",
    specs: { screenSize: "6.7\"", ram: "16GB", pixelDensity: "446 ppi", battery: "4500 mAh" },
    slug: "motorola-edge-50-ultra-review",
    excerpt: "Stylish flagship with wood or vegan leather backs and solid camera performance.",
  },
  {
    title: "Google Pixel 9",
    versusScore: 86,
    price: "$799",
    specs: { screenSize: "6.3\"", ram: "12GB", pixelDensity: "422 ppi", battery: "4700 mAh" },
    slug: "google-pixel-9-review",
    excerpt: "The essential Pixel experience with 7 years of updates and AI features.",
  },
  {
    title: "Samsung Galaxy Z Flip 6",
    versusScore: 85,
    price: "$1,099",
    specs: { screenSize: "6.7\"", ram: "12GB", pixelDensity: "426 ppi", battery: "4000 mAh" },
    slug: "samsung-galaxy-z-flip-6-review",
    badge: "Compact Fold",
    badgeVariant: "secondary",
    excerpt: "The stylish flip phone with improved battery and larger cover screen.",
  },
  {
    title: "iPhone 15 Pro Max",
    versusScore: 84,
    price: "$1,099",
    specs: { screenSize: "6.7\"", ram: "8GB", pixelDensity: "460 ppi", battery: "4422 mAh" },
    slug: "iphone-15-pro-max-review",
    excerpt: "Previous gen flagship with titanium design, Action Button, and USB-C.",
  },
  {
    title: "iPhone 15 Pro",
    versusScore: 83,
    price: "$899",
    specs: { screenSize: "6.1\"", ram: "8GB", pixelDensity: "460 ppi", battery: "3274 mAh" },
    slug: "iphone-15-pro-review",
    excerpt: "Compact Pro iPhone with A17 Pro chip and excellent build quality.",
  },
  {
    title: "Nothing Phone (2a)",
    versusScore: 82,
    price: "$349",
    specs: { screenSize: "6.7\"", ram: "12GB", pixelDensity: "394 ppi", battery: "5000 mAh" },
    slug: "nothing-phone-2a-review",
    badge: "Budget Pick",
    badgeVariant: "secondary",
    excerpt: "Unique Glyph interface and clean software at an unbeatable mid-range price.",
  },
  {
    title: "Samsung Galaxy A55",
    versusScore: 81,
    price: "$449",
    specs: { screenSize: "6.6\"", ram: "8GB", pixelDensity: "403 ppi", battery: "5000 mAh" },
    slug: "samsung-galaxy-a55-review",
    badge: "Mid-Range",
    badgeVariant: "secondary",
    excerpt: "Samsung's best mid-ranger with flagship-like design and long software support.",
  },
];

export const phoneFilterTags = [
  "Top 10",
  "Samsung",
  "Apple",
  "Battery Life",
  "Budget",
  "Biggest Screen",
  "5G",
  "Foldable",
  "Best Camera",
  "High Refresh",
  "Gaming",
  "Flagship",
];
