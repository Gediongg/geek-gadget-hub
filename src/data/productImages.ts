// Static product image URLs fetched from Newegg/GSMArena
// Run AdminFetchImages page to update these URLs

export interface ProductImageMap {
  [productName: string]: {
    url: string;
    source: string;
    fallback: string;
  };
}

// Phone images (primarily from GSMArena)
export const phoneImages: ProductImageMap = {
  "Samsung Galaxy S25 Ultra": {
    url: "",
    source: "gsmarena",
    fallback: "/src/assets/galaxy-s25-ultra.png"
  },
  "iPhone 16 Pro Max": {
    url: "",
    source: "gsmarena",
    fallback: "/src/assets/iphone-16-pro-max.png"
  },
  "Samsung Galaxy S25+": {
    url: "",
    source: "gsmarena",
    fallback: "/src/assets/galaxy-s25-plus.png"
  },
  "iPhone 15 Pro": {
    url: "",
    source: "gsmarena",
    fallback: "/src/assets/iphone-15-pro.png"
  },
  "Samsung Galaxy S24 Ultra": {
    url: "",
    source: "gsmarena",
    fallback: "/src/assets/galaxy-s24-ultra.png"
  },
  "Samsung Galaxy S25": {
    url: "",
    source: "gsmarena",
    fallback: "/src/assets/galaxy-s25.png"
  },
};

// Laptop images (from Newegg)
export const laptopImages: ProductImageMap = {
  "MacBook Air M3 (2024)": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/macbook-air-m3.png"
  },
  "Dell XPS 15 (2024)": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/dell-xps-15.png"
  },
  "Lenovo Yoga 9i Gen 8": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/lenovo-yoga-9i.png"
  },
  "ThinkPad X1 Carbon Gen 11": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/thinkpad-x1-carbon.png"
  },
  "Acer Swift Go 14 OLED": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/acer-swift-go-14.png"
  },
  "MSI Creator Z16 HX Studio": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/msi-creator-z16.png"
  },
};

// Tablet images (from Newegg)
export const tabletImages: ProductImageMap = {
  "iPad Pro M4 (2024)": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/ipad-pro-m4.png"
  },
  "Samsung Galaxy Tab S9 Ultra": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/galaxy-tab-s9.png"
  },
  "iPad Air M2": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/ipad-air-m2.png"
  },
  "OnePlus Pad 2": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/oneplus-pad-2.png"
  },
  "iPad mini (2024)": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/ipad-mini-2024.png"
  },
  "Microsoft Surface Pro 11": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/surface-pro.png"
  },
};

// Wearable images (from Newegg)
export const wearableImages: ProductImageMap = {
  "Apple Watch Ultra 2": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/apple-watch-ultra.png"
  },
  "Samsung Galaxy Watch 7": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/galaxy-watch-7.png"
  },
  "Apple Watch Series 10": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/apple-watch-series-10.png"
  },
  "Garmin Fenix 8": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/garmin-fenix-8.png"
  },
  "Google Pixel Watch 3": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/pixel-watch-3.png"
  },
  "Oura Ring Gen 3": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/oura-ring-gen3.png"
  },
};

// Gaming console images (from Newegg)
export const consoleImages: ProductImageMap = {
  "ASUS ROG Ally X": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/asus-rog-ally-x.png"
  },
  "PlayStation 5 Pro": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/ps5-pro.png"
  },
  "Steam Deck OLED": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/steam-deck-oled.png"
  },
  "Xbox Series X": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/xbox-series-x.png"
  },
  "Nintendo Switch 2": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/nintendo-switch-2.png"
  },
  "Lenovo Legion Go": {
    url: "",
    source: "newegg",
    fallback: "/src/assets/lenovo-legion-go.png"
  },
};

// Helper function to get image URL with fallback
export function getProductImage(
  productName: string, 
  category: 'phone' | 'laptop' | 'tablet' | 'wearable' | 'console'
): string {
  let imageMap: ProductImageMap;
  
  switch (category) {
    case 'phone':
      imageMap = phoneImages;
      break;
    case 'laptop':
      imageMap = laptopImages;
      break;
    case 'tablet':
      imageMap = tabletImages;
      break;
    case 'wearable':
      imageMap = wearableImages;
      break;
    case 'console':
      imageMap = consoleImages;
      break;
  }
  
  const product = imageMap[productName];
  if (product && product.url) {
    return product.url;
  }
  
  // Return fallback (local image)
  return product?.fallback || '/placeholder.svg';
}

// Get all products for a category (for admin page)
export function getAllProductsForCategory(
  category: 'phone' | 'laptop' | 'tablet' | 'wearable' | 'console'
): { name: string; hasImage: boolean }[] {
  let imageMap: ProductImageMap;
  
  switch (category) {
    case 'phone':
      imageMap = phoneImages;
      break;
    case 'laptop':
      imageMap = laptopImages;
      break;
    case 'tablet':
      imageMap = tabletImages;
      break;
    case 'wearable':
      imageMap = wearableImages;
      break;
    case 'console':
      imageMap = consoleImages;
      break;
  }
  
  return Object.entries(imageMap).map(([name, data]) => ({
    name,
    hasImage: !!data.url
  }));
}
