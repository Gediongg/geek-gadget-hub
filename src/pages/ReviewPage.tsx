import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import VersusProductPage from "@/components/VersusProductPage";
import { galaxyS25UltraData } from "@/data/galaxyS25UltraData";

// Import images
import iphone17 from "@/assets/iphone17.png";
import iphone15 from "@/assets/iphone15.png";
import galaxyS25Ultra from "@/assets/galaxy-s25-ultra-real.png";
import galaxyS25 from "@/assets/galaxy-s25.png";
import galaxyS24 from "@/assets/galaxy-s24.png";
import asusRogAllyX from "@/assets/asus-rog-ally-x.png";
import aiLaptop from "@/assets/ai-laptop.png";
import macbookAir from "@/assets/macbook-air.png";
import dellLaptop from "@/assets/dell-laptop.png";
import lenovoLaptop from "@/assets/lenovo-laptop.png";
import thinkpadLaptop from "@/assets/thinkpad-laptop.png";
import acerLaptop from "@/assets/acer-laptop.png";
import msiLaptop from "@/assets/msi-laptop.png";
import ipadProM4 from "@/assets/ipad-pro-m4.png";
import galaxyTabS9 from "@/assets/galaxy-tab-s9.png";
import surfacePro from "@/assets/surface-pro.png";
import appleWatchUltra from "@/assets/apple-watch-ultra.png";
import galaxyWatch7 from "@/assets/galaxy-watch-7.png";
import garminFenix8 from "@/assets/garmin-fenix-8.png";
import sonyA7iv from "@/assets/sony-a7iv.png";

const ReviewPage = () => {
  const { title } = useParams();

  // Check for Versus-style pages first
  if (title === "samsung-galaxy-s25-ultra-review") {
    return <VersusProductPage data={galaxyS25UltraData} />;
  }
  
  const reviews: Record<string, { title: string; image: string; alt: string; content: string }> = {
    // ASUS ROG Ally X
    "asus-rog-xbox-ally-x-review": {
      title: "ASUS ROG Ally X Review",
      image: asusRogAllyX,
      alt: "ASUS ROG Ally X gaming handheld",
      content: `
        <h2>Design and Build Quality</h2>
        <p>The ASUS ROG Ally X represents a significant upgrade over the original Ally, featuring a refined ergonomic design with improved grip textures and a sleeker black colorway. The device weighs 678g and measures 280.3 x 114.1 x 36.9mm, making it comfortable for extended gaming sessions.</p>
        
        <h2>Display</h2>
        <p>The 7-inch IPS LCD display delivers stunning visuals with a 1920x1080 resolution and 120Hz refresh rate. With 500 nits of brightness and AMD FreeSync Premium support, games look smooth and vibrant.</p>
        
        <h2>Performance</h2>
        <p>Powered by the AMD Ryzen Z1 Extreme processor with RDNA 3 graphics, the Ally X handles AAA titles impressively well. With 24GB of LPDDR5X RAM at 7500MHz, multitasking and memory-intensive games run flawlessly.</p>
        
        <h2>Battery Life</h2>
        <p>The upgraded 80Wh battery (double the original 40Wh) provides 1.5-3 hours of AAA gaming or 6-8 hours of lighter tasks. The 65W USB-C PD charging can get you from 0-50% in about 30 minutes.</p>
        
        <h2>Conclusion</h2>
        <p>The ASUS ROG Ally X is the definitive Windows gaming handheld for 2024. At $799, it's a premium device that delivers on its promises.</p>
      `
    },

    // Laptops
    "macbook-air-m3-review": {
      title: "MacBook Air M3 (2024) Review",
      image: macbookAir,
      alt: "MacBook Air M3 laptop",
      content: `
        <h2>Design Excellence</h2>
        <p>The MacBook Air M3 maintains Apple's iconic wedge design while being impossibly thin and light. Available in four stunning colors, the aluminum unibody construction feels premium and durable.</p>
        
        <h2>M3 Performance</h2>
        <p>The new M3 chip brings significant improvements with an 8-core CPU and up to 10-core GPU. It handles 4K video editing, photo processing, and even light gaming with ease while maintaining complete silence thanks to its fanless design.</p>
        
        <h2>Display Quality</h2>
        <p>The 13.6-inch or 15.3-inch Liquid Retina display offers 500 nits brightness, P3 wide color, and True Tone technology. Text is razor-sharp and colors are accurate right out of the box.</p>
        
        <h2>Battery Life</h2>
        <p>Apple's efficiency claims hold true with up to 18 hours of video playback. Real-world usage easily gets you through a full workday without reaching for the charger.</p>
        
        <h2>Verdict</h2>
        <p>The MacBook Air M3 is the best laptop for most people. It combines incredible performance, all-day battery life, and a beautiful design at a competitive price point.</p>
      `
    },
    "dell-xps-15-review": {
      title: "Dell XPS 15 (2024) Review",
      image: dellLaptop,
      alt: "Dell XPS 15 laptop",
      content: `
        <h2>Stunning OLED Display</h2>
        <p>The XPS 15's 3.5K OLED display is simply breathtaking. With perfect blacks, vibrant colors, and HDR support, it's ideal for content creators and media consumption.</p>
        
        <h2>Intel Core Ultra Performance</h2>
        <p>Powered by Intel Core Ultra 7 and RTX 4050 graphics, the XPS 15 handles demanding creative workloads with ease. Premiere Pro exports are snappy and Lightroom runs smoothly with large catalogs.</p>
        
        <h2>Build Quality</h2>
        <p>The machined aluminum chassis with carbon fiber palm rest looks and feels premium. The edge-to-edge keyboard and massive touchpad are a joy to use.</p>
        
        <h2>Verdict</h2>
        <p>The Dell XPS 15 remains the Windows ultrabook to beat, offering the best combination of display quality, performance, and build quality in its class.</p>
      `
    },
    "lenovo-yoga-9i-review": {
      title: "Lenovo Yoga 9i Gen 8 Review",
      image: lenovoLaptop,
      alt: "Lenovo Yoga 9i convertible laptop",
      content: `
        <h2>Versatile 2-in-1 Design</h2>
        <p>The Yoga 9i's 360-degree hinge enables seamless transitions between laptop, tent, stand, and tablet modes. The included stylus makes it great for note-taking and creative work.</p>
        
        <h2>Outstanding Audio</h2>
        <p>The rotating soundbar with Bowers & Wilkins speakers delivers the best audio you'll find on any laptop. Music and movies sound rich and immersive.</p>
        
        <h2>Performance</h2>
        <p>Intel Core i7 processing power handles productivity tasks effortlessly. The 14-inch 4K OLED display makes everything look stunning.</p>
        
        <h2>Verdict</h2>
        <p>For users who value versatility and entertainment, the Yoga 9i is an excellent premium convertible with unmatched audio quality.</p>
      `
    },
    "thinkpad-x1-carbon-review": {
      title: "ThinkPad X1 Carbon Gen 11 Review",
      image: thinkpadLaptop,
      alt: "ThinkPad X1 Carbon business laptop",
      content: `
        <h2>Legendary Keyboard</h2>
        <p>ThinkPad keyboards remain the gold standard for typing. The X1 Carbon's keys offer perfect travel, tactile feedback, and accuracy that makes long writing sessions a pleasure.</p>
        
        <h2>Business-Class Features</h2>
        <p>Intel vPro processors, hardware TPM 2.0, and fingerprint reader provide enterprise-grade security. MIL-STD-810H certification ensures durability in demanding environments.</p>
        
        <h2>Ultraportable Design</h2>
        <p>At just 1.12kg, the X1 Carbon is remarkably light for a 14-inch business laptop. The matte black chassis resists fingerprints and looks professional.</p>
        
        <h2>Verdict</h2>
        <p>The ThinkPad X1 Carbon remains the best business laptop for professionals who prioritize typing experience, security, and portability.</p>
      `
    },
    "acer-swift-go-14-review": {
      title: "Acer Swift Go 14 OLED Review",
      image: acerLaptop,
      alt: "Acer Swift Go 14 laptop",
      content: `
        <h2>OLED at an Accessible Price</h2>
        <p>The Swift Go 14 brings premium OLED display technology to a more affordable price point. The 2.8K resolution and 90Hz refresh rate make it fantastic for both work and entertainment.</p>
        
        <h2>AMD Ryzen 7 Power</h2>
        <p>The AMD Ryzen 7 processor provides excellent performance for everyday tasks and light creative work. Battery efficiency is also impressive thanks to AMD's latest architecture.</p>
        
        <h2>Lightweight Design</h2>
        <p>At 1.25kg, the Swift Go 14 is easy to carry all day. The metallic finish looks more expensive than its price suggests.</p>
        
        <h2>Verdict</h2>
        <p>The Acer Swift Go 14 OLED is our pick for best value laptop. You get a stunning display and solid performance without breaking the bank.</p>
      `
    },
    "msi-creator-z16-review": {
      title: "MSI Creator Z16 HX Studio Review",
      image: msiLaptop,
      alt: "MSI Creator Z16 HX Studio laptop",
      content: `
        <h2>Desktop-Class Power</h2>
        <p>The Intel Core i9 HX processor and RTX 4070 GPU deliver workstation-level performance. 3D rendering, 8K video editing, and complex simulations are all handled with ease.</p>
        
        <h2>Mini-LED Display</h2>
        <p>The 16-inch QHD+ Mini-LED display with 1000+ dimming zones offers exceptional HDR performance. Color accuracy is outstanding with factory calibration.</p>
        
        <h2>Professional Features</h2>
        <p>ISV certifications for Adobe, Autodesk, and other creative software ensure compatibility. The 99.9Wh battery provides decent unplugged runtime for a powerhouse.</p>
        
        <h2>Verdict</h2>
        <p>For creative professionals who need maximum performance in a portable form factor, the MSI Creator Z16 HX Studio delivers without compromise.</p>
      `
    },

    // Phones
    "samsung-galaxy-s25-ultra-review": {
      title: "Samsung Galaxy S25 Ultra Review",
      image: galaxyS25Ultra,
      alt: "Samsung Galaxy S25 Ultra smartphone",
      content: `
        <h2>Revolutionary Design</h2>
        <p>The Galaxy S25 Ultra features a stunning titanium frame and flat display design. The refined corners and slimmer bezels make it more comfortable to hold than its predecessor.</p>
        
        <h2>200MP Camera System</h2>
        <p>The main 200MP sensor captures incredible detail, while the improved 5x optical zoom and new AI processing deliver stunning photos in any condition. Pro-level video features rival dedicated cameras.</p>
        
        <h2>Galaxy AI</h2>
        <p>Samsung's Galaxy AI features transform productivity with real-time translation, intelligent photo editing, and contextual suggestions throughout the interface.</p>
        
        <h2>S Pen Excellence</h2>
        <p>The integrated S Pen continues to set Samsung apart, offering pressure sensitivity and air gestures for note-taking and creative work.</p>
        
        <h2>Verdict</h2>
        <p>The Galaxy S25 Ultra is the most capable Android smartphone ever made, combining cutting-edge AI, incredible cameras, and the versatility of the S Pen.</p>
      `
    },
    "iphone-16-pro-max-review": {
      title: "iPhone 16 Pro Max Review",
      image: iphone17,
      alt: "iPhone 16 Pro Max smartphone",
      content: `
        <h2>A18 Pro Performance</h2>
        <p>Apple's A18 Pro chip sets new benchmarks for mobile processing. Gaming performance is console-quality, and AI tasks like photo processing are nearly instantaneous.</p>
        
        <h2>Camera Evolution</h2>
        <p>The new 48MP main sensor with sensor-shift stabilization captures stunning photos. The improved 5x telephoto and enhanced Photographic Styles give you creative control.</p>
        
        <h2>Titanium Design</h2>
        <p>The titanium frame reduces weight while increasing durability. The action button and new capture button add welcome functionality.</p>
        
        <h2>All-Day Battery</h2>
        <p>The largest iPhone battery ever delivers exceptional longevity. Heavy users can confidently leave the charger at home.</p>
        
        <h2>Verdict</h2>
        <p>The iPhone 16 Pro Max is Apple's finest smartphone, offering the perfect blend of performance, camera capabilities, and premium design.</p>
      `
    },
    "samsung-galaxy-s25-plus-review": {
      title: "Samsung Galaxy S25+ Review",
      image: galaxyS25,
      alt: "Samsung Galaxy S25+ smartphone",
      content: `
        <h2>Sweet Spot Flagship</h2>
        <p>The Galaxy S25+ offers flagship features at a more accessible price. The 6.7-inch display is the perfect size for most users.</p>
        
        <h2>Same Great Camera</h2>
        <p>You get the same 50MP main sensor and impressive AI processing as the Ultra, minus the 200MP sensor and S Pen.</p>
        
        <h2>Performance</h2>
        <p>Snapdragon 8 Gen 4 delivers blazing-fast performance for gaming, multitasking, and AI features.</p>
        
        <h2>Verdict</h2>
        <p>The Galaxy S25+ is the smart choice for users who want flagship performance without the Ultra's premium price or massive size.</p>
      `
    },
    "iphone-15-pro-review": {
      title: "iPhone 15 Pro Review",
      image: iphone15,
      alt: "iPhone 15 Pro smartphone",
      content: `
        <h2>Titanium First</h2>
        <p>The iPhone 15 Pro introduced Apple's titanium design language, offering a lighter and more durable device than its predecessors.</p>
        
        <h2>Action Button</h2>
        <p>The customizable Action Button replaces the mute switch, adding quick access to your favorite functions.</p>
        
        <h2>USB-C Finally</h2>
        <p>The switch to USB-C brings faster data transfer and universal charging compatibility.</p>
        
        <h2>Verdict</h2>
        <p>With price reductions following the iPhone 16, the iPhone 15 Pro offers exceptional value for anyone who doesn't need the absolute latest.</p>
      `
    },
    "samsung-galaxy-s24-ultra-review": {
      title: "Samsung Galaxy S24 Ultra Review",
      image: galaxyS24,
      alt: "Samsung Galaxy S24 Ultra smartphone",
      content: `
        <h2>Still Incredibly Capable</h2>
        <p>Despite being the previous generation, the Galaxy S24 Ultra remains one of the most capable smartphones available.</p>
        
        <h2>200MP Camera Legacy</h2>
        <p>The 200MP main sensor delivers incredible detail, and the camera system handles any shooting scenario with ease.</p>
        
        <h2>Value Proposition</h2>
        <p>With recent price drops, the S24 Ultra offers flagship features at a significantly reduced price point.</p>
        
        <h2>Verdict</h2>
        <p>For buyers who don't need the latest AI features, the Galaxy S24 Ultra at its reduced price is an outstanding value.</p>
      `
    },

    // Tablets
    "ipad-pro-m4-review": {
      title: "iPad Pro M4 (2024) Review",
      image: ipadProM4,
      alt: "iPad Pro M4 tablet",
      content: `
        <h2>Impossibly Thin</h2>
        <p>At just 5.1mm, the iPad Pro M4 is Apple's thinnest device ever. Yet it feels solid and premium, with no flex or creaking.</p>
        
        <h2>Tandem OLED Display</h2>
        <p>The new tandem OLED technology delivers unprecedented brightness (1600 nits HDR) with perfect blacks. It's the best display on any tablet, period.</p>
        
        <h2>M4 Power</h2>
        <p>The M4 chip handles pro workflows like 4K video editing and 3D modeling with ease. It's faster than most laptops.</p>
        
        <h2>Apple Pencil Pro</h2>
        <p>The new Apple Pencil Pro adds barrel roll and haptic feedback for more intuitive creative work.</p>
        
        <h2>Verdict</h2>
        <p>The iPad Pro M4 is the ultimate tablet for creative professionals and anyone who wants the best mobile display technology available.</p>
      `
    },
    "galaxy-tab-s9-ultra-review": {
      title: "Samsung Galaxy Tab S9 Ultra Review",
      image: galaxyTabS9,
      alt: "Samsung Galaxy Tab S9 Ultra tablet",
      content: `
        <h2>Massive Canvas</h2>
        <p>The 14.6-inch Dynamic AMOLED 2X display is perfect for multitasking, creative work, and entertainment. It's essentially a portable monitor.</p>
        
        <h2>S Pen Included</h2>
        <p>Unlike Apple, Samsung includes the S Pen in the box, making it immediately ready for note-taking and digital art.</p>
        
        <h2>DeX Mode</h2>
        <p>Samsung DeX transforms the Tab S9 Ultra into a desktop replacement when connected to a monitor, keyboard, and mouse.</p>
        
        <h2>Verdict</h2>
        <p>For Android users wanting a tablet that can truly replace a laptop, the Galaxy Tab S9 Ultra delivers unmatched versatility.</p>
      `
    },
    "ipad-air-m2-review": {
      title: "iPad Air M2 (2024) Review",
      image: ipadProM4,
      alt: "iPad Air M2 tablet",
      content: `
        <h2>The Smart Choice</h2>
        <p>The iPad Air M2 offers 90% of the iPad Pro experience at a significantly lower price. The M2 chip handles everything most users need.</p>
        
        <h2>Two Sizes</h2>
        <p>For the first time, the iPad Air comes in both 11-inch and 13-inch sizes, letting you choose what fits your lifestyle.</p>
        
        <h2>Great for Students</h2>
        <p>With support for Apple Pencil Pro and Magic Keyboard, the iPad Air is perfect for note-taking and studying.</p>
        
        <h2>Verdict</h2>
        <p>The iPad Air M2 is our recommendation for most iPad buyers. It's powerful enough for anything but the most demanding pro workflows.</p>
      `
    },
    "surface-pro-11-review": {
      title: "Microsoft Surface Pro 11 Review",
      image: surfacePro,
      alt: "Microsoft Surface Pro 11 tablet",
      content: `
        <h2>Windows on ARM Finally Works</h2>
        <p>The Snapdragon X Elite processor delivers excellent performance while maintaining ARM's battery efficiency. x86 app compatibility is seamless.</p>
        
        <h2>OLED Display</h2>
        <p>The 13-inch OLED display brings vibrant colors and perfect blacks to the Surface Pro line for the first time.</p>
        
        <h2>True Laptop Replacement</h2>
        <p>With full Windows 11, the Surface Pro 11 runs all your desktop apps, making it a true 2-in-1 device.</p>
        
        <h2>Verdict</h2>
        <p>The Surface Pro 11 is the best Windows tablet ever made, finally delivering on the promise of ARM-based computing.</p>
      `
    },
    "oneplus-pad-2-review": {
      title: "OnePlus Pad 2 Review",
      image: galaxyTabS9,
      alt: "OnePlus Pad 2 tablet",
      content: `
        <h2>Flagship Specs, Mid-Range Price</h2>
        <p>The OnePlus Pad 2 packs Snapdragon 8 Gen 3 performance into a tablet that costs hundreds less than Samsung and Apple alternatives.</p>
        
        <h2>Fast Charging</h2>
        <p>67W charging fills the large battery in under an hour, minimizing downtime.</p>
        
        <h2>Clean Software</h2>
        <p>OxygenOS provides a clean, bloat-free experience that's refreshingly simple.</p>
        
        <h2>Verdict</h2>
        <p>The OnePlus Pad 2 is the best value Android tablet, offering flagship performance without the flagship price.</p>
      `
    },
    "ipad-mini-2024-review": {
      title: "iPad Mini (2024) Review",
      image: ipadProM4,
      alt: "iPad Mini 2024 tablet",
      content: `
        <h2>Pocket Powerhouse</h2>
        <p>The A17 Pro chip brings iPhone 15 Pro-level performance to the most portable iPad.</p>
        
        <h2>Apple Intelligence</h2>
        <p>The new chip enables Apple Intelligence features like advanced Siri and writing tools.</p>
        
        <h2>Perfect Portability</h2>
        <p>At 8.3 inches, the iPad Mini fits in bags where other tablets won't. It's ideal for reading, note-taking, and mobile gaming.</p>
        
        <h2>Verdict</h2>
        <p>For users who prioritize portability above all else, the iPad Mini remains uniquely capable.</p>
      `
    },

    // Game Consoles
    "steam-deck-oled-review": {
      title: "Steam Deck OLED Review",
      image: aiLaptop,
      alt: "Steam Deck OLED gaming handheld",
      content: `
        <h2>OLED Makes All the Difference</h2>
        <p>The 7.4-inch HDR OLED display transforms the Steam Deck experience. Colors pop, blacks are perfect, and games look better than ever.</p>
        
        <h2>Improved Battery</h2>
        <p>A larger 50Wh battery provides 30-50% more playtime depending on the game. You can actually finish a gaming session without reaching for the charger.</p>
        
        <h2>Steam OS Excellence</h2>
        <p>Valve's Linux-based OS provides seamless access to your Steam library with impressive compatibility.</p>
        
        <h2>Verdict</h2>
        <p>The Steam Deck OLED is the best value in handheld gaming, offering an incredible gaming experience at $549.</p>
      `
    },
    "ps5-pro-review": {
      title: "PlayStation 5 Pro Review",
      image: aiLaptop,
      alt: "PlayStation 5 Pro console",
      content: `
        <h2>Mid-Gen Powerhouse</h2>
        <p>The PS5 Pro delivers 45% faster rendering and advanced ray tracing, making games look better than ever.</p>
        
        <h2>8K Support</h2>
        <p>For those with 8K displays, the PS5 Pro can output at native 8K resolution in supported games.</p>
        
        <h2>PS5 Enhanced</h2>
        <p>Many existing PS5 games receive automatic enhancements, even without developer patches.</p>
        
        <h2>Verdict</h2>
        <p>For gamers who want the absolute best console experience, the PS5 Pro delivers meaningful improvements.</p>
      `
    },
    "nintendo-switch-2-review": {
      title: "Nintendo Switch 2 Review",
      image: asusRogAllyX,
      alt: "Nintendo Switch 2 console",
      content: `
        <h2>Next-Gen Nintendo</h2>
        <p>The Switch 2 finally brings Nintendo into the modern era with 4K docked output and dramatically improved performance.</p>
        
        <h2>Backwards Compatible</h2>
        <p>Your entire Switch library carries forward, making the upgrade seamless.</p>
        
        <h2>Larger Display</h2>
        <p>The bigger, brighter screen makes portable gaming more immersive than ever.</p>
        
        <h2>Verdict</h2>
        <p>Nintendo's hybrid magic continues with meaningful improvements to every aspect of the original's winning formula.</p>
      `
    },
    "lenovo-legion-go-review": {
      title: "Lenovo Legion Go Review",
      image: aiLaptop,
      alt: "Lenovo Legion Go gaming handheld",
      content: `
        <h2>Detachable Controllers</h2>
        <p>The Legion Go's party trick is detachable controllers that transform into a compact mouse and keyboard-style setup.</p>
        
        <h2>Massive Display</h2>
        <p>The 8.8-inch QHD+ screen is the largest on any gaming handheld, offering immersive gameplay.</p>
        
        <h2>Full Windows Experience</h2>
        <p>Like the ROG Ally, full Windows 11 means access to every PC game store and launcher.</p>
        
        <h2>Verdict</h2>
        <p>The Legion Go's unique features make it worth considering for gamers who value versatility and screen size.</p>
      `
    },
    "xbox-series-x-review": {
      title: "Xbox Series X Review",
      image: aiLaptop,
      alt: "Xbox Series X console",
      content: `
        <h2>Game Pass Value</h2>
        <p>Xbox Game Pass Ultimate remains the best deal in gaming, offering hundreds of games including day-one releases.</p>
        
        <h2>Raw Power</h2>
        <p>4K/120fps gaming and Quick Resume make for a smooth, modern gaming experience.</p>
        
        <h2>Ecosystem Integration</h2>
        <p>Play across Xbox, PC, and cloud with your saves following you everywhere.</p>
        
        <h2>Verdict</h2>
        <p>The Xbox Series X is the best value home console thanks to Game Pass, offering incredible game access for a monthly fee.</p>
      `
    },

    // Wearables
    "apple-watch-ultra-2-review": {
      title: "Apple Watch Ultra 2 Review",
      image: appleWatchUltra,
      alt: "Apple Watch Ultra 2 smartwatch",
      content: `
        <h2>Built for Adventure</h2>
        <p>The 49mm titanium case withstands extreme conditions, from deep-sea diving to mountain climbing.</p>
        
        <h2>Epic Battery</h2>
        <p>36 hours of normal use or 72 hours in low power mode means less time charging and more time adventuring.</p>
        
        <h2>Precision GPS</h2>
        <p>Dual-frequency GPS provides accurate tracking even in challenging urban canyons and dense forests.</p>
        
        <h2>Dive Computer</h2>
        <p>EN13319 certification and the Oceanic+ app make it a capable dive computer to 40 meters.</p>
        
        <h2>Verdict</h2>
        <p>The Apple Watch Ultra 2 is the ultimate smartwatch for outdoor enthusiasts and athletes who demand the best.</p>
      `
    },
    "galaxy-watch-7-review": {
      title: "Samsung Galaxy Watch 7 Review",
      image: galaxyWatch7,
      alt: "Samsung Galaxy Watch 7 smartwatch",
      content: `
        <h2>Galaxy AI on Your Wrist</h2>
        <p>Samsung's AI features come to wearables with intelligent health insights and personalized recommendations.</p>
        
        <h2>BioActive Sensor</h2>
        <p>The advanced sensor array tracks heart rate, blood pressure, body composition, and more with impressive accuracy.</p>
        
        <h2>Wear OS 5</h2>
        <p>The latest Wear OS brings improved performance, new watch faces, and better app compatibility.</p>
        
        <h2>Verdict</h2>
        <p>The Galaxy Watch 7 is the best smartwatch for Android users, offering comprehensive health tracking and Galaxy AI smarts.</p>
      `
    },
    "apple-watch-series-10-review": {
      title: "Apple Watch Series 10 Review",
      image: appleWatchUltra,
      alt: "Apple Watch Series 10 smartwatch",
      content: `
        <h2>Thinner Design</h2>
        <p>The Series 10 is Apple's thinnest watch yet, sitting more comfortably on the wrist.</p>
        
        <h2>Larger Display</h2>
        <p>The wide-angle OLED display is bigger and brighter, with better off-angle viewing.</p>
        
        <h2>Sleep Apnea Detection</h2>
        <p>New FDA-cleared sleep apnea detection could be a lifesaver for many users.</p>
        
        <h2>Verdict</h2>
        <p>The Apple Watch Series 10 is the best smartwatch for most iPhone users, balancing features, style, and price.</p>
      `
    },
    "garmin-fenix-8-review": {
      title: "Garmin Fenix 8 Review",
      image: garminFenix8,
      alt: "Garmin Fenix 8 smartwatch",
      content: `
        <h2>Ultimate Adventure Watch</h2>
        <p>The Fenix 8 is built for serious athletes and adventurers who need reliable performance in any environment.</p>
        
        <h2>AMOLED Brilliance</h2>
        <p>The new AMOLED display option brings vibrant colors while maintaining Garmin's legendary battery life.</p>
        
        <h2>48-Day Battery</h2>
        <p>With solar charging, the Fenix 8 can last up to 48 days, outlasting any expedition.</p>
        
        <h2>Training Metrics</h2>
        <p>Comprehensive training load, recovery, and performance metrics rival dedicated sports analysis tools.</p>
        
        <h2>Verdict</h2>
        <p>For serious athletes and adventurers, the Garmin Fenix 8 is the ultimate tool watch.</p>
      `
    },
    "pixel-watch-3-review": {
      title: "Google Pixel Watch 3 Review",
      image: galaxyWatch7,
      alt: "Google Pixel Watch 3 smartwatch",
      content: `
        <h2>Pure Wear OS</h2>
        <p>Google's vision for Wear OS is fully realized with seamless integration across Google services.</p>
        
        <h2>Two Sizes</h2>
        <p>Finally available in 41mm and 45mm options, fitting more wrist sizes comfortably.</p>
        
        <h2>Fitbit Integration</h2>
        <p>Deep Fitbit integration brings industry-leading fitness tracking to the Pixel Watch experience.</p>
        
        <h2>Verdict</h2>
        <p>The Pixel Watch 3 is the ideal choice for users invested in Google's ecosystem and Fitbit's fitness tracking.</p>
      `
    },
    "oura-ring-gen-3-review": {
      title: "Oura Ring Gen 3 Review",
      image: garminFenix8,
      alt: "Oura Ring Gen 3 smart ring",
      content: `
        <h2>Discrete Health Tracking</h2>
        <p>The Oura Ring looks like a regular ring while packing serious health monitoring technology.</p>
        
        <h2>Sleep Mastery</h2>
        <p>Oura's sleep tracking remains the gold standard, providing detailed sleep stage analysis and actionable insights.</p>
        
        <h2>7-Day Battery</h2>
        <p>A week of battery life means you can track continuously without daily charging interruptions.</p>
        
        <h2>Readiness Score</h2>
        <p>The Readiness Score helps you understand when to push hard and when to recover.</p>
        
        <h2>Verdict</h2>
        <p>For users who want health tracking without a visible smartwatch, the Oura Ring is the best option available.</p>
      `
    },

    // CES 2025 Event Coverage
    "ces-2025-preview": {
      title: "CES 2025: Everything You Need to Know",
      image: aiLaptop,
      alt: "CES 2025 technology showcase",
      content: `
        <h2>The World's Biggest Tech Show Returns</h2>
        <p>CES 2025 kicks off January 7-10 in Las Vegas, and this year promises to be one of the most transformative shows in recent memory. With over 4,000 exhibitors and 130,000+ attendees expected, the focus is squarely on AI integration, sustainable technology, and next-generation displays.</p>
        
        <h2>AI-Powered Laptops Take Center Stage</h2>
        <p>The biggest theme of CES 2025 is undoubtedly AI PCs. Intel, AMD, and Qualcomm are all showcasing their latest NPU-equipped processors designed for on-device AI processing. Expect to see laptops that can run large language models locally, real-time translation, AI photo and video editing, and intelligent assistants that work without an internet connection.</p>
        <p>Major announcements expected from Dell, HP, Lenovo, and ASUS will showcase how these new chips transform everyday productivity. Microsoft's Copilot+ PC initiative will be prominently featured with new exclusive AI features.</p>
        
        <h2>Smart Home & IoT Evolution</h2>
        <p>Matter 2.0 compatibility is the new baseline for smart home devices. We're expecting major announcements from Samsung SmartThings, Google, and Amazon that push whole-home automation to new levels. AI-powered security cameras, smart appliances with predictive maintenance, and energy management systems are all hot topics.</p>
        <p>The connected home is getting smarter with ambient computing—devices that anticipate your needs without explicit commands.</p>
        
        <h2>Breakthrough Display Technology</h2>
        <p>Display manufacturers are pulling out all the stops. Samsung and LG are expected to unveil consumer-ready micro-LED TVs at more accessible price points. Transparent OLED displays are moving beyond concept stage, with practical applications in automotive and retail.</p>
        <p>For PC monitors, we're anticipating new OLED panels with improved burn-in resistance, higher refresh rates up to 480Hz for gaming, and the first consumer 8K gaming monitors.</p>
        
        <h2>Automotive Tech & EVs</h2>
        <p>CES has become a major automotive show, and 2025 is no exception. Expect announcements around solid-state batteries, advanced driver assistance systems (ADAS), and in-car entertainment. Sony Honda's AFEELA is expected to make waves alongside reveals from Mercedes, BMW, and emerging EV brands.</p>
        <p>The integration of generative AI into vehicle interfaces is a major theme, with cars that can have natural conversations and adapt to driver preferences.</p>
        
        <h2>Wearables & Health Tech</h2>
        <p>Health-focused wearables continue to evolve. We're expecting new smart rings with advanced health sensors, continuous glucose monitoring for non-diabetics, and AI-powered health insights. The Apple Watch Ultra 3 may be teased, and Samsung's Galaxy Ring is expected to receive major updates.</p>
        <p>Mental health tech is also trending, with devices focused on stress management, sleep optimization, and cognitive performance.</p>
        
        <h2>Gaming Hardware Preview</h2>
        <p>While major console announcements are unlikely (Nintendo's Switch 2 will have its own event), CES 2025 will showcase the next generation of gaming hardware. NVIDIA and AMD are expected to reveal new GPU architectures, and gaming handhelds from ASUS, Lenovo, and MSI will compete for the portable gaming crown.</p>
        <p>Cloud gaming infrastructure improvements and AR/VR gaming devices are also on the agenda.</p>
        
        <h2>What We're Most Excited About</h2>
        <p>Our editors are particularly excited about the convergence of AI across all device categories. From smartphones that understand context to laptops that work as genuine AI assistants, CES 2025 marks the beginning of a new era in personal computing.</p>
        <p>Stay tuned for our live coverage starting January 7th, where we'll bring you hands-on impressions, interviews, and analysis of the most important announcements.</p>
      `
    },

    // Nintendo Switch 2 Rumors
    "nintendo-switch-2-rumors": {
      title: "Nintendo Switch 2: Everything We Know So Far",
      image: asusRogAllyX,
      alt: "Nintendo Switch 2 concept",
      content: `
        <h2>The Wait Is Almost Over</h2>
        <p>After years of speculation, Nintendo has officially confirmed that the successor to the Nintendo Switch will be revealed in early 2025, with a launch window expected later in the year. Here's everything we know—and what the rumor mill suggests—about the next-generation Nintendo console.</p>
        
        <h2>Confirmed Details</h2>
        <p>Nintendo President Shuntaro Furukawa confirmed in a rare statement that the company will announce its next gaming platform before March 2025. The announcement is expected to come through a Nintendo Direct presentation, with many insiders pointing to January or February as the likely timeframe.</p>
        <p>Nintendo has also confirmed backward compatibility with existing Switch games, ensuring your current library won't become obsolete.</p>
        
        <h2>Expected Hardware Specifications</h2>
        <p>Multiple credible leaks suggest the Switch 2 will feature a custom NVIDIA Tegra chip based on the Ampere architecture, offering a significant leap in graphical performance. Expect 4K output when docked and 1080p in handheld mode with improved frame rates.</p>
        <p>The display is rumored to be an 8-inch LCD panel with a 120Hz refresh rate, or potentially an OLED variant for a premium SKU. The larger screen would make handheld gaming more immersive than ever.</p>
        
        <h2>Design Changes</h2>
        <p>Leaked CAD renders suggest the Switch 2 will maintain the hybrid form factor but with a more refined design. Joy-Cons are expected to attach magnetically rather than sliding on rails, potentially solving the infamous "Joy-Con drift" issue with an entirely new analog stick mechanism.</p>
        <p>The dock may include additional processing power to boost performance when connected to a TV, similar to how the Steam Deck handles external GPUs.</p>
        
        <h2>Launch Games</h2>
        <p>The biggest rumor surrounds the launch lineup. Industry insiders suggest a new 3D Mario game is in development specifically for the Switch 2 launch. A new Mario Kart is also heavily rumored, potentially titled "Mario Kart 9" or featuring a completely new direction for the franchise.</p>
        <p>Third-party support is expected to be stronger than ever, with publishers like Ubisoft, EA, and Capcom reportedly preparing titles that take advantage of the improved hardware. Games like Grand Theft Auto V, Hogwarts Legacy, and current-gen ports could finally run smoothly on Nintendo hardware.</p>
        
        <h2>Online Services & Features</h2>
        <p>Nintendo Switch Online is expected to receive a major overhaul. Rumors point to improved online infrastructure, cloud saves becoming standard (not tied to subscription), and potentially a new tier of service with additional benefits.</p>
        <p>Achievement or trophy system similar to PlayStation and Xbox has been rumored for years and may finally make its debut with the Switch 2.</p>
        
        <h2>Pricing Speculation</h2>
        <p>Industry analysts expect the Switch 2 to launch between $399-$449 USD, positioning it competitively against the PlayStation 5 Digital Edition and Xbox Series S. A premium OLED variant could push prices closer to $499.</p>
        
        <h2>What We're Watching</h2>
        <p>The biggest question remains: can Nintendo deliver meaningful power improvements while maintaining the portability and battery life that made the original Switch a phenomenon? Early indications suggest the company has found a balance, but we'll need to wait for the official reveal to know for sure.</p>
        <p>Stay tuned to TechReview Hub for complete coverage when Nintendo makes their official announcement.</p>
      `
    },

    // iPhone 17 Rumors
    "iphone-17-rumors": {
      title: "iPhone 17: All the Rumors and What to Expect",
      image: iphone17,
      alt: "iPhone 17 concept render",
      content: `
        <h2>Apple's Next Big Thing</h2>
        <p>While the iPhone 16 series just hit shelves, the rumor mill is already churning with details about the iPhone 17 lineup expected in September 2025. From a complete design overhaul to breakthrough camera technology, here's everything we've heard so far.</p>
        
        <h2>A New "Slim" Model</h2>
        <p>The biggest rumor surrounding the iPhone 17 is the introduction of an entirely new model: the iPhone 17 "Air" or "Slim." This ultra-thin device is reportedly designed to replace the Plus model and could be Apple's thinnest iPhone ever, measuring under 6mm thick.</p>
        <p>To achieve this slim profile, Apple may use a new aluminum-titanium alloy and relocate internal components. The trade-off? Possibly a smaller battery and single rear camera. Think of it as a fashion-forward iPhone for those who prioritize design over specs.</p>
        
        <h2>ProMotion for All</h2>
        <p>After years of reserving the 120Hz ProMotion display for Pro models, Apple is expected to finally bring the smooth scrolling experience to the entire iPhone 17 lineup. This means even the base iPhone 17 will feature adaptive refresh rates up to 120Hz.</p>
        <p>The Pro models may push further with an always-on display that's more power-efficient and brighter outdoor visibility reaching 3,000 nits peak brightness.</p>
        
        <h2>Camera Revolution</h2>
        <p>The iPhone 17 Pro and Pro Max are rumored to receive a significant camera upgrade. A new 48MP telephoto lens with 5x optical zoom could become standard across both Pro models, eliminating the current differentiation between Pro and Pro Max cameras.</p>
        <p>The front-facing camera is also due for an upgrade, potentially jumping to 24MP with autofocus improvements for better video calls and selfies. Apple may also introduce a new "spatial video" mode optimized for Vision Pro viewing.</p>
        
        <h2>A19 Chip & More RAM</h2>
        <p>The A19 Bionic chip, built on TSMC's enhanced 3nm process, promises another leap in performance and efficiency. More importantly, all iPhone 17 models are expected to ship with 12GB of RAM—up from 8GB—to better support Apple Intelligence features.</p>
        <p>This RAM boost would enable more sophisticated on-device AI processing, including more natural Siri conversations, real-time language translation, and advanced photo editing capabilities.</p>
        
        <h2>Design Refresh</h2>
        <p>The iPhone 17 Pro models may adopt a new horizontal camera bar design, reminiscent of Pixel phones but with Apple's signature polish. This change would give the device a fresh look while potentially improving heat dissipation for the camera system.</p>
        <p>The Dynamic Island is expected to shrink further, with some rumors suggesting Apple has found a way to reduce it by 30% while maintaining Face ID functionality.</p>
        
        <h2>Under-Display Face ID?</h2>
        <p>While this rumor has circulated for years, 2025 might finally be the year Apple hides Face ID sensors beneath the display. If achieved, this would be a first for the iPhone and could signal the eventual removal of the notch/Dynamic Island entirely by iPhone 18.</p>
        
        <h2>USB-C & Connectivity</h2>
        <p>Following the switch to USB-C with iPhone 15, the iPhone 17 Pro models are expected to support USB 4 with Thunderbolt speeds up to 40Gbps. This would make the iPhone a more capable device for professional workflows, including direct video editing and faster file transfers.</p>
        <p>Wi-Fi 7 support is also expected across the lineup, offering faster wireless speeds and better performance in congested network environments.</p>
        
        <h2>Pricing Expectations</h2>
        <p>Apple is unlikely to change its pricing strategy significantly. Expect the base iPhone 17 to start around $799, with the new Slim model potentially commanding a premium of $899-$999. Pro models should remain at $999 and $1,199 for Pro and Pro Max respectively.</p>
        
        <h2>What We're Most Excited About</h2>
        <p>The combination of ProMotion displays across all models, the intriguing Slim variant, and meaningful AI improvements make the iPhone 17 one of the most anticipated upgrades in years. If Apple delivers on even half these rumors, September 2025 could mark a significant evolution for the iPhone.</p>
        <p>Stay tuned to TechReview Hub for the latest leaks and our hands-on coverage when Apple makes it official.</p>
      `
    },

    // Apple Watch Ultra 3 Rumors
    "apple-watch-ultra-3-rumors": {
      title: "Apple Watch Ultra 3: What to Expect in 2025",
      image: appleWatchUltra,
      alt: "Apple Watch Ultra concept",
      content: `
        <h2>The Next Evolution of Apple's Adventure Watch</h2>
        <p>Following the success of the Apple Watch Ultra 2, Apple is reportedly preparing a significant upgrade for 2025. The Apple Watch Ultra 3 is expected to debut alongside the iPhone 17 in September, bringing new health features, improved durability, and potentially a game-changing new sensor.</p>
        
        <h2>Blood Pressure Monitoring</h2>
        <p>The headline feature for the Ultra 3 is expected to be blood pressure monitoring. After years of development, Apple has reportedly cracked the challenge of accurate non-invasive blood pressure measurement. The feature would provide trend data rather than exact readings, alerting users to significant changes that warrant medical attention.</p>
        <p>This would make the Apple Watch Ultra 3 an even more compelling health device, joining existing features like ECG, blood oxygen monitoring, and temperature sensing.</p>
        
        <h2>Larger Display</h2>
        <p>Rumors suggest Apple may increase the display size from 49mm to 52mm, offering more screen real estate for complications and apps. Despite the size increase, the watch is expected to maintain a similar weight thanks to new materials.</p>
        <p>The display itself may feature improved brightness—potentially reaching 3,500 nits—making it even more readable in bright outdoor conditions.</p>
        
        <h2>Satellite Messaging Expansion</h2>
        <p>Building on the existing emergency SOS via satellite feature, the Ultra 3 may introduce two-way satellite messaging for non-emergency communication. This would be invaluable for adventurers in remote areas without cellular coverage.</p>
        <p>Apple is also rumored to be working with more satellite providers to expand coverage and reduce connection times.</p>
        
        <h2>New Titanium Alloy</h2>
        <p>The Ultra 3 may utilize a new grade of titanium that's even lighter and more scratch-resistant than the current model. Some reports suggest Apple is exploring a darker "Stealth" finish option alongside the standard natural titanium.</p>
        
        <h2>S10 Chip Performance</h2>
        <p>The new S10 chip is expected to bring significant neural engine improvements for on-device Siri processing and health algorithms. Machine learning tasks would run faster while consuming less battery, potentially extending the Ultra's already impressive 36-hour battery life to 48 hours.</p>
        
        <h2>Enhanced Diving Features</h2>
        <p>Following the Oceanic+ app success, Apple may introduce deeper water resistance—potentially up to 50 meters—and new diving-specific features. A dedicated dive computer mode with decompression tracking has been rumored.</p>
        
        <h2>Action Button Upgrades</h2>
        <p>The signature Action Button may gain haptic feedback improvements and support for more customizable actions. Apple could introduce "Action Button Shortcuts" allowing complex multi-step automations with a single press.</p>
        
        <h2>New Band System</h2>
        <p>While maintaining backward compatibility with existing Ultra bands, Apple may introduce a new quick-release mechanism for faster band swaps during activities. New band materials optimized for specific sports are also expected.</p>
        
        <h2>Pricing Speculation</h2>
        <p>Given the significant upgrades, the Apple Watch Ultra 3 may see a modest price increase to $849-$899, up from the current $799 starting price. Apple typically maintains pricing on iterative updates, but the blood pressure feature alone could justify a premium.</p>
        
        <h2>What We're Watching</h2>
        <p>The Apple Watch Ultra has carved out a unique space as a premium adventure-focused smartwatch. If the Ultra 3 delivers on blood pressure monitoring while maintaining its rugged appeal, it could further cement Apple's lead in the smartwatch market.</p>
        <p>Stay tuned to TechReview Hub for all the latest Apple Watch Ultra 3 leaks and our hands-on coverage when Apple announces it.</p>
      `
    },

    // Sony A9 III Review
    "sony-a9-iii-review": {
      title: "Sony A9 III Review: The World's First Global Shutter Full-Frame Camera",
      image: sonyA7iv,
      alt: "Sony A9 III mirrorless camera",
      content: `
        <h2>A Revolutionary Sensor Technology</h2>
        <p>The Sony A9 III marks a watershed moment in camera technology. It's the world's first full-frame mirrorless camera with a global shutter sensor, eliminating rolling shutter distortion entirely. For sports, wildlife, and action photographers, this is nothing short of revolutionary.</p>
        
        <h2>Global Shutter: Game-Changing Technology</h2>
        <p>Traditional cameras use rolling shutters that scan the sensor line by line, causing distortion when shooting fast-moving subjects or using flash at high speeds. The A9 III's global shutter captures the entire frame simultaneously, meaning zero distortion at any shutter speed—even at an insane 1/80,000 second.</p>
        <p>This also enables flash sync at any shutter speed, a first for any camera. Photographers can now use flash in bright sunlight without high-speed sync limitations.</p>
        
        <h2>Speed Demon Performance</h2>
        <p>The A9 III shoots at 120 frames per second with full autofocus and auto-exposure tracking. At this speed, you can capture 2.4 seconds of action in a single burst. The buffer is equally impressive, handling over 500 compressed RAW files before slowing down.</p>
        <p>Blackout-free shooting ensures you never lose sight of your subject, even during continuous bursts.</p>
        
        <h2>Autofocus Excellence</h2>
        <p>Sony's Real-time Recognition AF has been enhanced with improved subject detection for humans, animals, birds, insects, cars, trains, and aircraft. The 759-point phase-detection system covers 95.6% of the frame with remarkable accuracy.</p>
        <p>Pre-capture mode stores up to one second of images before you press the shutter, ensuring you never miss the decisive moment.</p>
        
        <h2>Image Quality Considerations</h2>
        <p>The 24.6MP sensor prioritizes speed over resolution, which is appropriate for the target audience. ISO performance is excellent up to 12,800, with usable results at 25,600. The global shutter design does mean slightly more noise at higher ISOs compared to traditional sensors, but the trade-off is worthwhile for action shooters.</p>
        <p>Dynamic range measures at approximately 13 stops, sufficient for most professional work.</p>
        
        <h2>Video Capabilities</h2>
        <p>The A9 III records 4K 120p internally with no crop, a first for Sony. 4K 60p offers oversampled quality from the full sensor width. S-Log3 and S-Cinetone picture profiles provide flexibility for color grading.</p>
        <p>The global shutter eliminates the need for ND filters in many situations and allows for creative flash effects in video.</p>
        
        <h2>Build and Handling</h2>
        <p>The body design mirrors the A1 and A9 II with improved weather sealing and a redesigned grip. The menu system has been streamlined, and customizable buttons allow for personalized workflows. Dual CFexpress Type A card slots provide fast, reliable storage.</p>
        
        <h2>Battery and Connectivity</h2>
        <p>Using the NP-FZ100 battery, expect around 400-500 shots per charge in normal use, though continuous shooting depletes the battery faster. Built-in 5GHz Wi-Fi and FTP transfer capabilities enable rapid image delivery for working professionals.</p>
        
        <h2>Pricing and Value</h2>
        <p>At $5,999 body-only, the A9 III is a significant investment. However, for professional sports and wildlife photographers who need the absolute best in speed and accuracy, it represents a new benchmark. The global shutter alone justifies the premium for those who need it.</p>
        
        <h2>Verdict</h2>
        <p>The Sony A9 III is a technological marvel that pushes the boundaries of what's possible in a mirrorless camera. While the price and specialized feature set limit its audience, for action photographers, it's simply the best tool available. This is the future of high-speed photography.</p>
        <p>Rating: 9.5/10 – Exceptional</p>
      `
    }
  };

  const reviewKey = title || "";
  const review = reviews[reviewKey];

  if (!review) {
    return (
      <div className="min-h-screen bg-background py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link to="/">
            <Button variant="ghost" className="mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Review Not Found</h1>
            <p className="text-muted-foreground">The review you're looking for doesn't exist.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
        
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-6">{review.title}</h1>
          <div className="aspect-video w-full mb-6 rounded-xl overflow-hidden bg-muted">
            <img 
              src={review.image} 
              alt={review.alt}
              className="w-full h-full object-contain"
            />
          </div>
        </header>

        <div className="bg-card rounded-xl shadow-sm border border-border p-8">
          <div 
            className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-h2:mb-4 prose-p:mb-4 prose-p:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: review.content }}
          />
        </div>
      </div>
      <Footer />
    </article>
  );
};

export default ReviewPage;
