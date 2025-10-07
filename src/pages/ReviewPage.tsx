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
      title: "Asus ROG Xbox Ally X Review",
      image: asusRogAllyX,
      alt: "Asus ROG Ally X gaming handheld with RGB lighting",
      content: `
        <h2>Design and Build Quality</h2>
        <p>The iPhone Air represents Apple's latest innovation in smartphone design, featuring an incredibly thin profile that doesn't compromise on functionality. The device feels premium in hand with its aerospace-grade aluminum construction.</p>
        
        <h2>Performance</h2>
        <p>Powered by the latest A18 chip, the iPhone Air delivers exceptional performance across all tasks. From intensive gaming to professional photo editing, this device handles everything with ease.</p>
        
        <h2>Camera System</h2>
        <p>The improved camera system offers better low-light performance and enhanced computational photography features. The new Ultra Wide lens captures stunning landscapes and detailed macro shots.</p>
        
        <h2>Battery Life</h2>
        <p>Despite its thin profile, the iPhone Air maintains excellent battery life, easily lasting a full day of heavy usage. The optimized power management ensures efficient energy consumption.</p>
        
        <h2>Conclusion</h2>
        <p>The iPhone Air sets a new standard for premium smartphones, combining cutting-edge technology with elegant design. It's a worthy upgrade for anyone seeking the latest in mobile innovation.</p>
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