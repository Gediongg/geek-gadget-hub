import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import iphone17 from "@/assets/iphone17.png";
import galaxyS25Ultra from "@/assets/galaxy-s25-ultra.png";
import asusRogAllyX from "@/assets/asus-rog-ally-x.png";
import sonyA7IV from "@/assets/sony-a7iv.jpg";

const ReviewPage = () => {
  const { title } = useParams();
  
  // Mock review data - in a real app this would come from an API or database
  const reviews = {
    "asus-rog-xbox-ally-x-review": {
      title: "Asus ROG Ally X Review",
      image: asusRogAllyX,
      alt: "Asus ROG Ally X gaming handheld with RGB lighting",
      content: `
        <h2>Design and Build Quality</h2>
        <p>The ASUS ROG Ally X represents a significant upgrade over the original Ally, featuring a refined ergonomic design with improved grip textures and a sleeker black colorway. The device weighs 678g and measures 280.3 x 114.1 x 36.9mm, making it comfortable for extended gaming sessions. The build quality feels premium with high-quality plastics and excellent button tactility.</p>
        
        <h2>Display</h2>
        <p>The 7-inch IPS LCD display delivers stunning visuals with a 1920x1080 resolution and 120Hz refresh rate. With 500 nits of brightness and AMD FreeSync Premium support, games look smooth and vibrant. The anti-glare coating reduces reflections for better outdoor visibility, and touch response is crisp and accurate.</p>
        
        <h2>Performance</h2>
        <p>Powered by the AMD Ryzen Z1 Extreme processor with RDNA 3 graphics, the Ally X handles AAA titles impressively well. The 8-core/16-thread CPU paired with 12 RDNA 3 compute units delivers desktop-class gaming performance. With 24GB of LPDDR5X RAM at 7500MHz, multitasking and memory-intensive games run flawlessly. You can expect 30-60 FPS in demanding titles at medium-high settings.</p>
        
        <h2>Storage and Expandability</h2>
        <p>The Ally X comes with a 1TB PCIe 4.0 NVMe SSD, double the original model. The easily accessible M.2 2280 slot allows for future upgrades. Additionally, the UHS-II microSD card slot supports up to 2TB of expanded storage for your growing game library.</p>
        
        <h2>Battery Life</h2>
        <p>The upgraded 80Wh battery (double the original 40Wh) provides 1.5-3 hours of AAA gaming or 6-8 hours of lighter tasks and indie games. The 65W USB-C PD charging can get you from 0-50% in about 30 minutes. Two USB-C ports (one USB 4.0) offer flexible charging and connectivity options.</p>
        
        <h2>Controls and Features</h2>
        <p>The hall-effect analog sticks prevent drift issues, while the improved D-pad and ABXY buttons offer satisfying feedback. Dual rear macro buttons add customization options for competitive play. The enhanced haptic feedback and built-in stereo speakers with Dolby Atmos support create an immersive gaming experience.</p>
        
        <h2>Software and Compatibility</h2>
        <p>Running Windows 11, the Ally X offers full PC game compatibility across Steam, Epic, Xbox Game Pass, and more. The Armoury Crate SE software provides easy access to performance profiles, RGB customization, and game library management. XG Mobile support enables external GPU connectivity for desktop-level performance when docked.</p>
        
        <h2>Conclusion</h2>
        <p>The ASUS ROG Ally X is the definitive Windows gaming handheld for 2024. With doubled battery capacity, increased RAM, improved storage, and refined ergonomics, it addresses nearly every complaint from the original. At $799, it's a premium device that delivers on its promises, making it our top recommendation for portable PC gaming enthusiasts.</p>
      `
    },
    "samsung-galaxy-s25-ultra-review": {
      title: "Samsung Galaxy S25 Ultra Review",
      image: galaxyS25Ultra,
      alt: "Samsung Galaxy S25 Ultra in Titanium Black with S Pen",
      content: `
        <h2>Revolutionary Design</h2>
        <p>The Samsung Galaxy S25 introduces a bold new design language with its vibrant Amber Yellow finish. The refined curves and premium materials create a device that's both beautiful and functional.</p>
        
        <h2>Display Excellence</h2>
        <p>The Dynamic AMOLED 2X display delivers breathtaking visuals with perfect blacks and vibrant colors. The 120Hz refresh rate ensures smooth scrolling and responsive gaming.</p>
        
        <h2>Photography Prowess</h2>
        <p>Samsung's latest camera innovations shine in the Galaxy S25. The advanced AI processing and improved sensors capture stunning photos in any lighting condition.</p>
        
        <h2>Performance and Features</h2>
        <p>With the powerful Snapdragon processor and enhanced S Pen functionality, the Galaxy S25 excels in productivity and creative tasks.</p>
        
        <h2>Final Thoughts</h2>
        <p>The Galaxy S25 continues Samsung's tradition of innovation, offering a comprehensive package that appeals to both casual users and power users alike.</p>
      `
    },
    "sony-a7-iv-camera-review": {
      title: "Sony A7 IV Camera Review",
      image: sonyA7IV,
      alt: "Sony A7 IV Mirrorless Camera",
      content: `
        <h2>Professional Grade Performance</h2>
        <p>The Sony A7 IV represents the pinnacle of mirrorless camera technology, offering professional photographers and videographers an incredibly versatile tool for their creative endeavors.</p>
        
        <h2>Image Quality</h2>
        <p>With its 33-megapixel full-frame sensor, the A7 IV captures exceptional detail and dynamic range. The improved color science delivers more natural skin tones and accurate colors.</p>
        
        <h2>Video Capabilities</h2>
        <p>4K recording at 60fps opens up new creative possibilities, while the advanced stabilization system ensures smooth footage even in challenging conditions.</p>
        
        <h2>Autofocus System</h2>
        <p>The upgraded autofocus system with real-time tracking makes it easier than ever to capture sharp images of moving subjects, from wildlife to sports photography.</p>
        
        <h2>User Experience</h2>
        <p>The intuitive menu system and customizable controls make the A7 IV accessible to photographers of all skill levels while maintaining the depth professionals require.</p>
        
        <h2>Verdict</h2>
        <p>The Sony A7 IV sets a new benchmark for hybrid cameras, successfully bridging the gap between stills and video in a single, capable body.</p>
      `
    }
  };

  const slugify = (text: string) => {
    return text.toLowerCase().replace(/\s+/g, '-');
  };

  const reviewKey = title || "";
  const review = reviews[reviewKey as keyof typeof reviews];

  if (!review) {
    return (
      <div className="min-h-screen bg-gray-50/30 py-12 px-4">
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
    <article className="min-h-screen bg-gray-50/30 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
        
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-6">{review.title}</h1>
          <div className="aspect-video w-full mb-6 rounded-lg overflow-hidden">
            <img 
              src={review.image} 
              alt={review.alt}
              className="w-full h-full object-contain"
            />
          </div>
        </header>

        <div className="bg-white rounded-lg shadow-sm border border-border p-8">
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