// Static product image URLs fetched from Newegg/GSMArena
// Run AdminFetchImages page to update these URLs

// Import local fallback images
import galaxyS25Ultra from "@/assets/galaxy-s25-ultra.png";
import iphone16ProMax from "@/assets/iphone-16-pro-max.png";
import galaxyS25Plus from "@/assets/galaxy-s25-plus.png";
import iphone15Pro from "@/assets/iphone-15-pro.png";
import galaxyS24Ultra from "@/assets/galaxy-s24-ultra.png";
import galaxyS25 from "@/assets/galaxy-s25.png";
import macbookAirM3 from "@/assets/macbook-air-m3.png";
import dellXps15 from "@/assets/dell-xps-15.png";
import lenovoYoga9i from "@/assets/lenovo-yoga-9i.png";
import thinkpadX1Carbon from "@/assets/thinkpad-x1-carbon.png";
import acerSwiftGo14 from "@/assets/acer-swift-go-14.png";
import msiCreatorZ16 from "@/assets/msi-creator-z16.png";
import ipadProM4 from "@/assets/ipad-pro-m4.png";
import galaxyTabS9 from "@/assets/galaxy-tab-s9.png";
import ipadAirM2 from "@/assets/ipad-air-m2.png";
import oneplusPad2 from "@/assets/oneplus-pad-2.png";
import ipadMini2024 from "@/assets/ipad-mini-2024.png";
import surfacePro from "@/assets/surface-pro.png";
import appleWatchUltra from "@/assets/apple-watch-ultra.png";
import galaxyWatch7 from "@/assets/galaxy-watch-7.png";
import appleWatchSeries10 from "@/assets/apple-watch-series-10.png";
import garminFenix8 from "@/assets/garmin-fenix-8.png";
import pixelWatch3 from "@/assets/pixel-watch-3.png";
import ouraRingGen3 from "@/assets/oura-ring-gen3.png";
import asusRogAllyX from "@/assets/asus-rog-ally-x.png";
import ps5Pro from "@/assets/ps5-pro.png";
import steamDeckOled from "@/assets/steam-deck-oled.png";
import xboxSeriesX from "@/assets/xbox-series-x.png";
import nintendoSwitch2 from "@/assets/nintendo-switch-2.png";
import lenovoLegionGo from "@/assets/lenovo-legion-go.png";

export interface ProductImageData {
  url: string;
  fallback: string;
}

export interface ProductImageMap {
  [productName: string]: ProductImageData;
}

// Phone images (using local fallbacks - no good Newegg results)
export const phoneImages: ProductImageMap = {
  "Samsung Galaxy S25 Ultra": {
    url: "https://c1.neweggimages.com/ProductImage/A8X5S2502151BVDA154.jpg",
    fallback: galaxyS25Ultra,
  },
  "iPhone 16 Pro Max": {
    url: "",
    fallback: iphone16ProMax,
  },
  "Samsung Galaxy S25+": {
    url: "",
    fallback: galaxyS25Plus,
  },
  "iPhone 15 Pro": {
    url: "",
    fallback: iphone15Pro,
  },
  "Samsung Galaxy S24 Ultra": {
    url: "",
    fallback: galaxyS24Ultra,
  },
  "Samsung Galaxy S25": {
    url: "",
    fallback: galaxyS25,
  },
  // New phones from Versus.com content
  "Xiaomi 15 Ultra": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-15-ultra.jpg",
    fallback: "/placeholder.svg",
  },
  "Vivo X200 Ultra": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/vivo-x200-ultra.jpg",
    fallback: "/placeholder.svg",
  },
  "OnePlus 13": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-13.jpg",
    fallback: "/placeholder.svg",
  },
  "Google Pixel 9 Pro XL": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9-pro-xl.jpg",
    fallback: "/placeholder.svg",
  },
  "Xiaomi 15": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-15.jpg",
    fallback: "/placeholder.svg",
  },
  "Samsung Galaxy Z Fold 6": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold6.jpg",
    fallback: "/placeholder.svg",
  },
  "Google Pixel 9 Pro": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9-pro.jpg",
    fallback: "/placeholder.svg",
  },
  "OnePlus 12": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-12.jpg",
    fallback: "/placeholder.svg",
  },
  "iPhone 16 Pro": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro.jpg",
    fallback: iphone16ProMax,
  },
  "Motorola Edge 50 Ultra": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/motorola-edge-50-ultra.jpg",
    fallback: "/placeholder.svg",
  },
  "Google Pixel 9": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel9.jpg",
    fallback: "/placeholder.svg",
  },
  "Samsung Galaxy Z Flip 6": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip6.jpg",
    fallback: "/placeholder.svg",
  },
  "iPhone 15 Pro Max": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro-max.jpg",
    fallback: iphone15Pro,
  },
  "Nothing Phone (2a)": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/nothing-phone-2a.jpg",
    fallback: "/placeholder.svg",
  },
  "Samsung Galaxy A55": {
    url: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a55.jpg",
    fallback: "/placeholder.svg",
  },
};

// Laptop images (using local fallbacks)
export const laptopImages: ProductImageMap = {
  "MacBook Air M3 (2024)": {
    url: "",
    fallback: macbookAirM3,
  },
  "Dell XPS 15 (2024)": {
    url: "",
    fallback: dellXps15,
  },
  "Lenovo Yoga 9i Gen 8": {
    url: "",
    fallback: lenovoYoga9i,
  },
  "ThinkPad X1 Carbon Gen 11": {
    url: "",
    fallback: thinkpadX1Carbon,
  },
  "Acer Swift Go 14 OLED": {
    url: "",
    fallback: acerSwiftGo14,
  },
  "MSI Creator Z16 HX Studio": {
    url: "",
    fallback: msiCreatorZ16,
  },
};

// Tablet images (from Newegg)
export const tabletImages: ProductImageMap = {
  "iPad Pro M4 (2024)": {
    url: "https://c1.neweggimages.com/ProductImage/BYRBD2509040260HT3D.jpg",
    fallback: ipadProM4,
  },
  "Samsung Galaxy Tab S9 Ultra": {
    url: "https://c1.neweggimages.com/ProductImage/V009D2308290E8UJU0A.jpg",
    fallback: galaxyTabS9,
  },
  "iPad Air M2 (2024)": {
    url: "https://c1.neweggimages.com/ProductImage/ABMTD24082618MUZDAF.jpg",
    fallback: ipadAirM2,
  },
  "OnePlus Pad 2": {
    url: "",
    fallback: oneplusPad2,
  },
  "iPad Mini (2024)": {
    url: "https://c1.neweggimages.com/ProductImage/BYRBD25080719FO4560.jpg",
    fallback: ipadMini2024,
  },
  "Microsoft Surface Pro 11": {
    url: "https://c1.neweggimages.com/ProductImage/34-820-136-01.jpg",
    fallback: surfacePro,
  },
};

// Wearable images
export const wearableImages: ProductImageMap = {
  "Apple Watch Ultra 2": {
    url: "",
    fallback: appleWatchUltra,
  },
  "Samsung Galaxy Watch 7": {
    url: "",
    fallback: galaxyWatch7,
  },
  "Apple Watch Series 10": {
    url: "",
    fallback: appleWatchSeries10,
  },
  "Garmin Fenix 8": {
    url: "",
    fallback: garminFenix8,
  },
  "Google Pixel Watch 3": {
    url: "",
    fallback: pixelWatch3,
  },
  "Oura Ring Gen 3": {
    url: "https://c1.neweggimages.com/ProductImage/BSF4D250830148U0Z56.jpg",
    fallback: ouraRingGen3,
  },
};

// Gaming console images (from Newegg)
export const consoleImages: ProductImageMap = {
  "ASUS ROG Ally X": {
    url: "",
    fallback: asusRogAllyX,
  },
  "PlayStation 5 Pro": {
    url: "https://c1.neweggimages.com/ProductImage/68-110-346-01.jpg",
    fallback: ps5Pro,
  },
  "Steam Deck OLED": {
    url: "",
    fallback: steamDeckOled,
  },
  "Xbox Series X": {
    url: "https://c1.neweggimages.com/ProductImage/68-105-273-V01.jpg",
    fallback: xboxSeriesX,
  },
  "Nintendo Switch 2": {
    url: "https://c1.neweggimages.com/ProductImage/78-966-018-13.jpg",
    fallback: nintendoSwitch2,
  },
  "Lenovo Legion Go": {
    url: "https://c1.neweggimages.com/ProductImage/ADG3S2509050FI6NM0D.jpg",
    fallback: lenovoLegionGo,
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
