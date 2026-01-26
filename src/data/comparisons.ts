import { Smartphone, Laptop, Tablet, Watch, Gamepad2, Cpu, Camera, Headphones, Tv, Monitor } from "lucide-react";
import iphone17 from "@/assets/iphone17.png";
import galaxyS25Ultra from "@/assets/galaxy-s25-ultra.png";
import macbookAirM3 from "@/assets/macbook-air-m3.png";
import dellXps15 from "@/assets/dell-xps-15.png";
import ipadProM4 from "@/assets/ipad-pro-m4.png";
import galaxyTabS9 from "@/assets/galaxy-tab-s9.png";
import appleWatchUltra from "@/assets/apple-watch-ultra.png";
import garminFenix8 from "@/assets/garmin-fenix-8.png";
import ps5Pro from "@/assets/ps5-pro.png";
import xboxSeriesX from "@/assets/xbox-series-x.png";
import steamDeckOled from "@/assets/steam-deck-oled.png";
import asusRogAllyX from "@/assets/asus-rog-ally-x.png";
import nintendoSwitch2 from "@/assets/nintendo-switch-2.png";
import lenovoYoga9i from "@/assets/lenovo-yoga-9i.png";
import thinkpadX1Carbon from "@/assets/thinkpad-x1-carbon.png";

export interface Product {
  name: string;
  image: string;
  score: number;
}

export interface Comparison {
  slug: string;
  product1: Product;
  product2: Product;
  winner: "product1" | "product2" | "tie";
  category: string;
  keyDifference: string;
  viewCount: string;
}

export interface ComparisonCategory {
  name: string;
  slug: string;
  productCount: number;
  icon: typeof Smartphone;
  topComparison: string;
}

export const comparisons: Comparison[] = [
  {
    slug: "iphone-17-pro-max-vs-samsung-galaxy-s25-ultra",
    product1: {
      name: "Apple iPhone 17 Pro Max",
      image: iphone17,
      score: 94,
    },
    product2: {
      name: "Samsung Galaxy S25 Ultra",
      image: galaxyS25Ultra,
      score: 92,
    },
    winner: "product1",
    category: "Smartphones",
    keyDifference: "iPhone 17 has faster A19 chip, Galaxy S25 Ultra has better zoom camera",
    viewCount: "2.4M",
  },
  {
    slug: "macbook-air-m3-vs-dell-xps-15",
    product1: {
      name: "MacBook Air M3",
      image: macbookAirM3,
      score: 91,
    },
    product2: {
      name: "Dell XPS 15",
      image: dellXps15,
      score: 88,
    },
    winner: "product1",
    category: "Laptops",
    keyDifference: "MacBook has better battery life, Dell XPS has larger display",
    viewCount: "1.8M",
  },
  {
    slug: "ipad-pro-m4-vs-samsung-galaxy-tab-s9-ultra",
    product1: {
      name: "iPad Pro M4",
      image: ipadProM4,
      score: 95,
    },
    product2: {
      name: "Samsung Galaxy Tab S9 Ultra",
      image: galaxyTabS9,
      score: 89,
    },
    winner: "product1",
    category: "Tablets",
    keyDifference: "iPad Pro has M4 chip, Galaxy Tab has S Pen included",
    viewCount: "1.2M",
  },
  {
    slug: "apple-watch-ultra-3-vs-garmin-fenix-8",
    product1: {
      name: "Apple Watch Ultra 3",
      image: appleWatchUltra,
      score: 90,
    },
    product2: {
      name: "Garmin Fenix 8",
      image: garminFenix8,
      score: 91,
    },
    winner: "product2",
    category: "Wearables",
    keyDifference: "Garmin has 3-week battery, Apple Watch has better smart features",
    viewCount: "890K",
  },
  {
    slug: "ps5-pro-vs-xbox-series-x",
    product1: {
      name: "PlayStation 5 Pro",
      image: ps5Pro,
      score: 93,
    },
    product2: {
      name: "Xbox Series X",
      image: xboxSeriesX,
      score: 90,
    },
    winner: "product1",
    category: "Gaming",
    keyDifference: "PS5 Pro has ray-tracing boost, Xbox has Game Pass",
    viewCount: "3.1M",
  },
  {
    slug: "steam-deck-oled-vs-asus-rog-ally-x",
    product1: {
      name: "Steam Deck OLED",
      image: steamDeckOled,
      score: 89,
    },
    product2: {
      name: "ASUS ROG Ally X",
      image: asusRogAllyX,
      score: 87,
    },
    winner: "product1",
    category: "Gaming",
    keyDifference: "Steam Deck has OLED display, ROG Ally has Windows flexibility",
    viewCount: "1.5M",
  },
  {
    slug: "nintendo-switch-2-vs-steam-deck-oled",
    product1: {
      name: "Nintendo Switch 2",
      image: nintendoSwitch2,
      score: 88,
    },
    product2: {
      name: "Steam Deck OLED",
      image: steamDeckOled,
      score: 89,
    },
    winner: "product2",
    category: "Gaming",
    keyDifference: "Switch 2 has Nintendo exclusives, Steam Deck has PC library",
    viewCount: "2.7M",
  },
  {
    slug: "lenovo-yoga-9i-vs-macbook-air-m3",
    product1: {
      name: "Lenovo Yoga 9i",
      image: lenovoYoga9i,
      score: 86,
    },
    product2: {
      name: "MacBook Air M3",
      image: macbookAirM3,
      score: 91,
    },
    winner: "product2",
    category: "Laptops",
    keyDifference: "Yoga 9i has 2-in-1 design, MacBook Air has all-day battery",
    viewCount: "720K",
  },
  {
    slug: "thinkpad-x1-carbon-vs-dell-xps-15",
    product1: {
      name: "ThinkPad X1 Carbon",
      image: thinkpadX1Carbon,
      score: 87,
    },
    product2: {
      name: "Dell XPS 15",
      image: dellXps15,
      score: 88,
    },
    winner: "product2",
    category: "Laptops",
    keyDifference: "ThinkPad has legendary keyboard, Dell XPS has stunning display",
    viewCount: "560K",
  },
  {
    slug: "samsung-galaxy-s25-ultra-vs-google-pixel-9-pro",
    product1: {
      name: "Samsung Galaxy S25 Ultra",
      image: galaxyS25Ultra,
      score: 92,
    },
    product2: {
      name: "Google Pixel 9 Pro",
      image: iphone17, // Using as placeholder
      score: 89,
    },
    winner: "product1",
    category: "Smartphones",
    keyDifference: "Galaxy has S Pen, Pixel 9 Pro has better AI features",
    viewCount: "1.9M",
  },
  {
    slug: "iphone-17-vs-iphone-16-pro-max",
    product1: {
      name: "Apple iPhone 17",
      image: iphone17,
      score: 91,
    },
    product2: {
      name: "Apple iPhone 16 Pro Max",
      image: iphone17,
      score: 90,
    },
    winner: "product1",
    category: "Smartphones",
    keyDifference: "iPhone 17 has A19 chip, iPhone 16 is more affordable",
    viewCount: "980K",
  },
  {
    slug: "ps5-pro-vs-nintendo-switch-2",
    product1: {
      name: "PlayStation 5 Pro",
      image: ps5Pro,
      score: 93,
    },
    product2: {
      name: "Nintendo Switch 2",
      image: nintendoSwitch2,
      score: 88,
    },
    winner: "product1",
    category: "Gaming",
    keyDifference: "PS5 Pro for power, Switch 2 for portability and exclusives",
    viewCount: "2.1M",
  },
  {
    slug: "ipad-pro-m4-vs-macbook-air-m3",
    product1: {
      name: "iPad Pro M4",
      image: ipadProM4,
      score: 95,
    },
    product2: {
      name: "MacBook Air M3",
      image: macbookAirM3,
      score: 91,
    },
    winner: "product1",
    category: "Tablets",
    keyDifference: "iPad Pro has OLED display, MacBook Air has full macOS",
    viewCount: "1.4M",
  },
  {
    slug: "apple-watch-ultra-3-vs-apple-watch-series-10",
    product1: {
      name: "Apple Watch Ultra 3",
      image: appleWatchUltra,
      score: 90,
    },
    product2: {
      name: "Apple Watch Series 10",
      image: appleWatchUltra,
      score: 87,
    },
    winner: "product1",
    category: "Wearables",
    keyDifference: "Ultra 3 has rugged design, Series 10 is lighter and cheaper",
    viewCount: "670K",
  },
  {
    slug: "asus-rog-ally-x-vs-lenovo-legion-go",
    product1: {
      name: "ASUS ROG Ally X",
      image: asusRogAllyX,
      score: 87,
    },
    product2: {
      name: "Lenovo Legion Go",
      image: asusRogAllyX,
      score: 84,
    },
    winner: "product1",
    category: "Gaming",
    keyDifference: "ROG Ally X has better performance, Legion Go has detachable controllers",
    viewCount: "430K",
  },
];

export const comparisonCategories: ComparisonCategory[] = [
  {
    name: "Smartphones",
    slug: "smartphones",
    productCount: 94,
    icon: Smartphone,
    topComparison: "iPhone 17 vs Galaxy S25 Ultra",
  },
  {
    name: "Laptops",
    slug: "laptops",
    productCount: 67,
    icon: Laptop,
    topComparison: "MacBook Air M3 vs Dell XPS 15",
  },
  {
    name: "Tablets",
    slug: "tablets",
    productCount: 34,
    icon: Tablet,
    topComparison: "iPad Pro M4 vs Galaxy Tab S9",
  },
  {
    name: "Wearables",
    slug: "wearables",
    productCount: 52,
    icon: Watch,
    topComparison: "Apple Watch Ultra vs Garmin Fenix 8",
  },
  {
    name: "Gaming Consoles",
    slug: "gaming",
    productCount: 28,
    icon: Gamepad2,
    topComparison: "PS5 Pro vs Xbox Series X",
  },
  {
    name: "Processors",
    slug: "processors",
    productCount: 156,
    icon: Cpu,
    topComparison: "Apple M4 vs Intel Ultra 9",
  },
  {
    name: "Cameras",
    slug: "cameras",
    productCount: 89,
    icon: Camera,
    topComparison: "Sony A7IV vs Canon R6 II",
  },
  {
    name: "Headphones",
    slug: "headphones",
    productCount: 73,
    icon: Headphones,
    topComparison: "AirPods Pro 3 vs Sony WH-1000XM5",
  },
  {
    name: "TVs",
    slug: "tvs",
    productCount: 45,
    icon: Tv,
    topComparison: "LG C4 OLED vs Samsung S95D",
  },
  {
    name: "Monitors",
    slug: "monitors",
    productCount: 61,
    icon: Monitor,
    topComparison: "LG UltraGear vs ASUS ROG Swift",
  },
];

export const getComparisonBySlug = (slug: string): Comparison | undefined => {
  return comparisons.find((c) => c.slug === slug);
};

export const getComparisonsByCategory = (category: string): Comparison[] => {
  return comparisons.filter((c) => c.category.toLowerCase() === category.toLowerCase());
};

export const getHotComparisons = (count: number = 5): Comparison[] => {
  return [...comparisons]
    .sort((a, b) => {
      const parseViews = (v: string) => {
        const num = parseFloat(v.replace(/[KM]/g, ""));
        return v.includes("M") ? num * 1000000 : v.includes("K") ? num * 1000 : num;
      };
      return parseViews(b.viewCount) - parseViews(a.viewCount);
    })
    .slice(0, count);
};

export const platformStats = {
  totalProducts: "94,000+",
  totalCategories: "106",
  totalComparisons: "1M+",
  dailyUsers: "500K+",
};
