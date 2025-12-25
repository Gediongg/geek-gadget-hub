export interface Deal {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  badge: string;
  badgeType: "hot" | "discount" | "low";
  image: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  originalPrice: string;
  salePrice: string;
  discount: string;
  retailer: string;
  retailerLink: string;
  author: string;
  isFeatured?: boolean;
}

export const deals: Deal[] = [
  {
    slug: "anker-300w-power-bank",
    title: "Massive 300W Anker Power Bank Powers 3 Devices at Once",
    shortTitle: "Anker 300W Power Bank",
    category: "Power Banks",
    badge: "HOT DEAL",
    badgeType: "hot",
    image: "https://gizmodo.com/app/uploads/2025/11/anker-deal.jpg",
    shortDescription: "Keep your devices charged while you're travelling. This powerhouse drops to an all-time low price on Amazon.",
    fullDescription: "The Anker 300W Power Bank is a game-changer for anyone who needs serious portable power. Whether you're a digital nomad, content creator, or just someone who travels with multiple devices, this beast can handle it all. With 300W of output power, you can charge three devices simultaneously at full speed — including laptops, tablets, and smartphones. The massive 24,000mAh capacity means you can charge an iPhone 15 Pro Max over 4 times, or a MacBook Air once. Plus, it features passthrough charging, so you can charge the power bank while using it to power your devices.",
    features: [
      "300W total output power",
      "24,000mAh capacity",
      "3 USB-C ports + 1 USB-A port",
      "Passthrough charging support",
      "LED display shows remaining power",
      "Airline-approved for travel"
    ],
    originalPrice: "$199.99",
    salePrice: "$129.99",
    discount: "35% OFF",
    retailer: "Amazon",
    retailerLink: "https://gizmodo.com/massive-300w-anker-power-bank-powers-3-devices-at-once-drops-to-historic-low-on-amazon-2000680685",
    author: "Jason Coles",
    isFeatured: true
  },
  {
    slug: "pixel-buds-pro-2",
    title: "Pixel Buds Pro 2 Drop to Record Low Price and Challenge AirPods",
    shortTitle: "Pixel Buds Pro 2",
    category: "Audio",
    badge: "Record Low",
    badgeType: "low",
    image: "https://gizmodo.com/app/uploads/2025/11/buds-deal-1280x939.jpg",
    shortDescription: "A strong AirPods challenger at an unbeatable price.",
    fullDescription: "Google's Pixel Buds Pro 2 represent a significant leap forward in the Android earbuds space. With improved active noise cancellation that rivals the best in class, these earbuds deliver crystal-clear audio with deep bass and crisp highs. The new Tensor A1 chip enables real-time audio processing for better call quality and more efficient ANC. With up to 12 hours of listening time (31 hours with the case), these are perfect for long commutes or all-day wear.",
    features: [
      "Tensor A1 audio chip",
      "Active Noise Cancellation",
      "12 hours battery (31 with case)",
      "IPX4 water resistance",
      "Multipoint Bluetooth connection",
      "Google Assistant built-in"
    ],
    originalPrice: "$229.00",
    salePrice: "$159.00",
    discount: "30% OFF",
    retailer: "Amazon",
    retailerLink: "https://gizmodo.com/amazon-hits-google-hard-pixel-buds-pro-2-drop-to-record-low-price-and-challenge-airpods-2000680669",
    author: "Tech Deals Team"
  },
  {
    slug: "jackery-1500w-power-station",
    title: "1500W Power Station for Nearly Free — Perfect for Winter Outages",
    shortTitle: "Jackery 1500W Power Station",
    category: "Power Stations",
    badge: "Nearly Free",
    badgeType: "discount",
    image: "https://gizmodo.com/app/uploads/2025/10/jackery-explorer-bonus-1280x853.jpg",
    shortDescription: "Perfect if you fear winter power outages.",
    fullDescription: "The Jackery Explorer 1500W is your ultimate backup power solution for emergencies, camping, or off-grid living. With a massive 1534Wh capacity and 1500W continuous output (3000W surge), you can power essential appliances during outages — from refrigerators and CPAP machines to space heaters and electric blankets. The unit features multiple output ports including 3 AC outlets, 2 USB-C ports, 2 USB-A ports, and a car outlet. Solar charging compatible, you can pair it with Jackery solar panels for sustainable, renewable energy.",
    features: [
      "1534Wh capacity",
      "1500W continuous / 3000W surge",
      "3 AC outlets + 4 USB ports",
      "Solar panel compatible",
      "BMS for battery protection",
      "Quiet operation under 46dB"
    ],
    originalPrice: "$1,599.00",
    salePrice: "$799.00",
    discount: "50% OFF",
    retailer: "Amazon",
    retailerLink: "https://gizmodo.com/amazon-dumps-this-1500w-power-station-for-nearly-free-perfect-if-you-fear-winter-power-outages-2000680626",
    author: "Tech Deals Team"
  },
  {
    slug: "anker-magnetic-charger",
    title: "Official Magnetic Charger for iPhone Now 40% Off",
    shortTitle: "Anker Magnetic Charger",
    category: "Accessories",
    badge: "40% OFF",
    badgeType: "discount",
    image: "https://gizmodo.com/app/uploads/2025/07/anker-621-magnetic-charger-1280x853.jpg",
    shortDescription: "Now cheaper than most budget wired chargers.",
    fullDescription: "The Anker 621 MagSafe-compatible charger brings convenient wireless charging to your iPhone 12 or later. With official MFi certification, you get reliable 15W fast wireless charging that perfectly aligns every time thanks to the magnetic attachment. The sleek, compact design makes it perfect for travel or bedside use. The built-in stand angle is optimized for FaceTime calls and StandBy mode, making it more than just a charger — it's a versatile phone stand too.",
    features: [
      "15W MagSafe-compatible charging",
      "MFi certified",
      "Strong magnetic alignment",
      "Built-in adjustable stand",
      "5ft braided cable included",
      "LED charging indicator"
    ],
    originalPrice: "$39.99",
    salePrice: "$23.99",
    discount: "40% OFF",
    retailer: "Amazon",
    retailerLink: "https://gizmodo.com/official-magnetic-charger-for-iphone-is-40-off-now-cheaper-than-most-budget-wired-chargers-2000680613",
    author: "Tech Deals Team"
  },
  {
    slug: "macbook-air-m4-2025",
    title: "2025 MacBook Air M4 Now Cheaper Than Most Mid-Range Laptops",
    shortTitle: "MacBook Air M4 2025",
    category: "Laptops",
    badge: "Best Price",
    badgeType: "low",
    image: "https://gizmodo.com/app/uploads/2025/04/Apple2025MacBookAirM4-1280x853.jpg",
    shortDescription: "Cheaper than most mid-range Windows laptops.",
    fullDescription: "The 2025 MacBook Air with M4 chip represents Apple's most accessible premium laptop ever. The M4 chip delivers incredible performance for everyday tasks and creative work while maintaining the legendary all-day battery life MacBooks are known for. The stunning Liquid Retina display, excellent keyboard, and massive Force Touch trackpad make it a joy to use. Whether you're a student, professional, or casual user, this is the laptop that does it all without compromise.",
    features: [
      "Apple M4 chip with 10-core GPU",
      "13.6-inch Liquid Retina display",
      "18-hour battery life",
      "8GB unified memory",
      "256GB SSD storage",
      "MagSafe 3 charging"
    ],
    originalPrice: "$1,099.00",
    salePrice: "$899.00",
    discount: "$200 OFF",
    retailer: "Amazon",
    retailerLink: "https://gizmodo.com/ditch-your-old-windows-laptop-the-2025-macbook-air-is-now-cheaper-than-most-mid-range-laptops-2000680611",
    author: "Tech Deals Team"
  },
  {
    slug: "samsung-990-evo-plus-4tb",
    title: "Samsung 990 EVO Plus 4TB — Cheaper Than Many 2TB Drives",
    shortTitle: "Samsung 990 EVO Plus 4TB",
    category: "Storage",
    badge: "Huge Deal",
    badgeType: "discount",
    image: "https://gizmodo.com/app/uploads/2025/11/samsung-ssd-4tb-1280x853.jpg",
    shortDescription: "Cheaper than many 2TB options right now.",
    fullDescription: "Samsung's 990 EVO Plus 4TB SSD is a storage monster at an unbelievable price. With sequential read speeds up to 7,250MB/s and write speeds up to 6,300MB/s, this NVMe drive is perfect for content creators, gamers, and power users who need massive, fast storage. The 4TB capacity means you can store your entire game library, video projects, and photo archives without worrying about running out of space. Samsung's legendary reliability and 5-year warranty make this a no-brainer upgrade.",
    features: [
      "4TB capacity",
      "Up to 7,250MB/s read speed",
      "Up to 6,300MB/s write speed",
      "PCIe 4.0 NVMe interface",
      "AES 256-bit encryption",
      "5-year warranty"
    ],
    originalPrice: "$349.99",
    salePrice: "$199.99",
    discount: "43% OFF",
    retailer: "Amazon",
    retailerLink: "https://gizmodo.com/samsung-nukes-the-990-evo-plus-4tb-price-this-monster-is-cheaper-than-most-2tb-drives-2000680571",
    author: "Tech Deals Team"
  },
  {
    slug: "hp-2tb-laptop",
    title: "HP Beastly Laptop With 2TB SSD Drops 71% Off",
    shortTitle: "HP 2TB Laptop",
    category: "Laptops",
    badge: "71% OFF",
    badgeType: "discount",
    image: "https://gizmodo.com/app/uploads/2025/11/touch-hp-laptop-1280x853.jpg",
    shortDescription: "Amazon dumping this power monster.",
    fullDescription: "This HP powerhouse laptop comes loaded with a massive 2TB SSD and enough RAM to handle any multitasking scenario. The 17.3-inch Full HD touchscreen display provides ample real estate for productivity, and the latest-gen processor ensures smooth performance whether you're editing documents, browsing the web, or streaming content. The backlit keyboard and fingerprint reader add convenience, while the long battery life keeps you productive all day.",
    features: [
      "2TB NVMe SSD storage",
      "17.3-inch FHD touchscreen",
      "32GB DDR5 RAM",
      "Latest-gen Intel processor",
      "Backlit keyboard",
      "Fingerprint reader"
    ],
    originalPrice: "$1,299.00",
    salePrice: "$379.00",
    discount: "71% OFF",
    retailer: "Amazon",
    retailerLink: "https://gizmodo.com/hps-beastly-laptop-with-2tb-ssd-drops-71-off-amazon-dumping-this-power-monster-for-peanuts-2000680599",
    author: "Tech Deals Team"
  },
  {
    slug: "fitbit-versa-4",
    title: "Fitbit Versa 4 Hits All-Time Low",
    shortTitle: "Fitbit Versa 4",
    category: "Wearables",
    badge: "All-Time Low",
    badgeType: "low",
    image: "https://gizmodo.com/app/uploads/2025/10/Fitbit-Versa-4-Fitness-Smartwatch-1280x852.jpg",
    shortDescription: "Amazon sold 8K+ units after price drop.",
    fullDescription: "The Fitbit Versa 4 is the ultimate fitness companion at an incredible price. Track your workouts with built-in GPS, monitor your heart rate 24/7, and get insights into your sleep quality. With 40+ exercise modes, you can track everything from runs and rides to yoga and HIIT sessions. The 6+ day battery life means less time charging and more time moving. Google integration brings Wallet, Maps, and Assistant to your wrist, making this more than just a fitness tracker.",
    features: [
      "Built-in GPS",
      "24/7 heart rate monitoring",
      "40+ exercise modes",
      "6+ day battery life",
      "Google Wallet & Assistant",
      "Sleep tracking with Sleep Score"
    ],
    originalPrice: "$229.95",
    salePrice: "$149.95",
    discount: "35% OFF",
    retailer: "Amazon",
    retailerLink: "https://gizmodo.com/fitbit-versa-4-hits-all-time-low-amazon-just-sold-8k-units-since-massive-price-drop-2000680591",
    author: "Tech Deals Team"
  },
  {
    slug: "anker-soundcore-speaker",
    title: "24h Bluetooth Speaker Practically Free",
    shortTitle: "Anker Soundcore Speaker",
    category: "Audio",
    badge: "44% OFF",
    badgeType: "discount",
    image: "https://gizmodo.com/app/uploads/2025/11/anker-soundcore-upgrade-1280x853.jpg",
    shortDescription: "Amazon slashes stock until gone.",
    fullDescription: "The Anker Soundcore Motion Boom delivers room-filling bass and crystal-clear audio in a portable, waterproof package. With 24 hours of playtime, you can keep the party going all weekend without recharging. The IPX7 waterproof rating means it can handle pool parties, beach trips, and rainy days without missing a beat. The BassUp technology analyzes bass frequencies in real-time and intensifies the low end, delivering punchy, powerful bass that belies its compact size.",
    features: [
      "24-hour battery life",
      "IPX7 waterproof rating",
      "BassUp technology",
      "30W stereo sound",
      "USB-C fast charging",
      "Party Cast feature for 100+ speakers"
    ],
    originalPrice: "$89.99",
    salePrice: "$49.99",
    discount: "44% OFF",
    retailer: "Amazon",
    retailerLink: "https://gizmodo.com/this-24h-bluetooth-speaker-is-practically-free-as-amazon-slashes-stock-by-44-until-gone-2000680583",
    author: "Tech Deals Team"
  }
];

export function getDealBySlug(slug: string): Deal | undefined {
  return deals.find((deal) => deal.slug === slug);
}

export function getRelatedDeals(currentSlug: string, limit: number = 3): Deal[] {
  const currentDeal = getDealBySlug(currentSlug);
  if (!currentDeal) return deals.slice(0, limit);
  
  // Get deals from the same category first, then fill with others
  const sameCategoryDeals = deals.filter(
    (deal) => deal.category === currentDeal.category && deal.slug !== currentSlug
  );
  const otherDeals = deals.filter(
    (deal) => deal.category !== currentDeal.category && deal.slug !== currentSlug
  );
  
  return [...sameCategoryDeals, ...otherDeals].slice(0, limit);
}
