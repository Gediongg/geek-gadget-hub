// Product image source URLs from Newegg and GSMArena
// Format: product title -> { newegg: search query, gsmarena: search query }

export interface ProductImageSource {
  newegg?: string;
  gsmarena?: string;
}

// Phones - primarily use GSMArena
export const phoneImageSources: Record<string, ProductImageSource> = {
  "Samsung Galaxy S25 Ultra": {
    gsmarena: "samsung galaxy s25 ultra",
    newegg: "samsung galaxy s25 ultra"
  },
  "iPhone 16 Pro Max": {
    gsmarena: "apple iphone 16 pro max",
    newegg: "iphone 16 pro max"
  },
  "Samsung Galaxy S25+": {
    gsmarena: "samsung galaxy s25+",
    newegg: "samsung galaxy s25 plus"
  },
  "iPhone 15 Pro": {
    gsmarena: "apple iphone 15 pro",
    newegg: "iphone 15 pro"
  },
  "Samsung Galaxy S24 Ultra": {
    gsmarena: "samsung galaxy s24 ultra",
    newegg: "samsung galaxy s24 ultra"
  },
};

// Laptops - use Newegg
export const laptopImageSources: Record<string, ProductImageSource> = {
  "MacBook Air M3 (2024)": {
    newegg: "macbook air m3 2024"
  },
  "Dell XPS 15 (2024)": {
    newegg: "dell xps 15 2024"
  },
  "Lenovo Yoga 9i Gen 9": {
    newegg: "lenovo yoga 9i gen 9"
  },
  "ThinkPad X1 Carbon Gen 12": {
    newegg: "thinkpad x1 carbon gen 12"
  },
  "ASUS ROG Zephyrus G14 (2024)": {
    newegg: "asus rog zephyrus g14 2024"
  },
  "MSI Creator Z16": {
    newegg: "msi creator z16"
  },
};

// Tablets - use Newegg
export const tabletImageSources: Record<string, ProductImageSource> = {
  "iPad Pro M4 (2024)": {
    newegg: "ipad pro m4 2024"
  },
  "Samsung Galaxy Tab S9 Ultra": {
    newegg: "samsung galaxy tab s9 ultra"
  },
  "iPad Air M2 (2024)": {
    newegg: "ipad air m2 2024"
  },
  "OnePlus Pad 2": {
    newegg: "oneplus pad 2"
  },
  "iPad Mini (2024)": {
    newegg: "ipad mini 2024"
  },
  "Microsoft Surface Pro 11": {
    newegg: "microsoft surface pro 11"
  },
};

// Wearables - use Newegg
export const wearableImageSources: Record<string, ProductImageSource> = {
  "Apple Watch Ultra 2": {
    newegg: "apple watch ultra 2"
  },
  "Samsung Galaxy Watch 7": {
    newegg: "samsung galaxy watch 7"
  },
  "Garmin Fenix 8": {
    newegg: "garmin fenix 8"
  },
  "Google Pixel Watch 3": {
    newegg: "google pixel watch 3"
  },
  "Apple Watch Series 10": {
    newegg: "apple watch series 10"
  },
  "Oura Ring Gen 3": {
    newegg: "oura ring gen 3"
  },
};

// Game Consoles - use Newegg
export const consoleImageSources: Record<string, ProductImageSource> = {
  "PlayStation 5 Pro": {
    newegg: "playstation 5 pro"
  },
  "Xbox Series X": {
    newegg: "xbox series x"
  },
  "Nintendo Switch 2": {
    newegg: "nintendo switch 2"
  },
  "ASUS ROG Ally X": {
    newegg: "asus rog ally x"
  },
  "Steam Deck OLED": {
    newegg: "steam deck oled"
  },
  "Lenovo Legion Go": {
    newegg: "lenovo legion go"
  },
};

// Combined sources for easy lookup
export const allProductImageSources: Record<string, ProductImageSource> = {
  ...phoneImageSources,
  ...laptopImageSources,
  ...tabletImageSources,
  ...wearableImageSources,
  ...consoleImageSources,
};
