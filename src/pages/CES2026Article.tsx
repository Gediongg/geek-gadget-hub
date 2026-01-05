import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Calendar, User, Cpu, Glasses, Tv, Laptop, Home, HeartPulse, Bot, Smartphone, Gamepad2, Palette, Headphones, Monitor, Car, Rocket, Mic, ArrowUp } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import cesHeroImage from "@/assets/ces-2026-hero.png";

// Section images
import cesHallImg from "@/assets/ces-2026/ces-hall.webp";
import arGlassesImg from "@/assets/ces-2026/ar-glasses.webp";
import microRgbTvImg from "@/assets/ces-2026/micro-rgb-tv.webp";
import intelPantherLakeImg from "@/assets/ces-2026/intel-panther-lake.webp";
import smartHomeImg from "@/assets/ces-2026/smart-home.webp";
import roboticsImg from "@/assets/ces-2026/robotics.webp";
import iphoneFoldImg from "@/assets/ces-2026/iphone-fold.webp";
import gamingMonitorsImg from "@/assets/ces-2026/gaming-monitors.webp";
import audioTechImg from "@/assets/ces-2026/audio-tech.webp";
import asusKeynoteImg from "@/assets/ces-2026/asus-keynote.webp";
import healthTechImg from "@/assets/ces-2026/health-tech.webp";
import creatorToolsImg from "@/assets/ces-2026/creator-tools.webp";
import transparentDisplaysImg from "@/assets/ces-2026/transparent-displays.webp";
import automotiveImg from "@/assets/ces-2026/automotive.webp";
import startupsImg from "@/assets/ces-2026/startups.webp";
const sections = [{
  id: "ai-everywhere",
  title: "AI Everywhere at CES 2026",
  icon: Cpu
}, {
  id: "smart-glasses",
  title: "Smart Glasses and Wearable AI",
  icon: Glasses
}, {
  id: "micro-rgb-oled",
  title: "Micro RGB and OLED TVs",
  icon: Tv
}, {
  id: "laptops-chips",
  title: "Next-Gen Laptops and Chips",
  icon: Laptop
}, {
  id: "smart-home",
  title: "Smart Home Innovations",
  icon: Home
}, {
  id: "health-tech",
  title: "Health Tech and Longevity",
  icon: HeartPulse
}, {
  id: "robotics",
  title: "Robotics and Home Assistants",
  icon: Bot
}, {
  id: "foldables",
  title: "Foldable and Thin Mobile Devices",
  icon: Smartphone
}, {
  id: "gaming-monitors",
  title: "Gaming Monitors and Peripherals",
  icon: Gamepad2
}, {
  id: "creator-tools",
  title: "Creator Tools and Content Tech",
  icon: Palette
}, {
  id: "audio-tech",
  title: "Audio Tech: Soundbars and Headphones",
  icon: Headphones
}, {
  id: "transparent-displays",
  title: "Transparent and Flexible Displays",
  icon: Monitor
}, {
  id: "automotive",
  title: "Automotive and Mobility Tech",
  icon: Car
}, {
  id: "startups",
  title: "Startups and Concept Gadgets",
  icon: Rocket
}, {
  id: "keynotes",
  title: "CES 2026 Keynotes and Brand Showcases",
  icon: Mic
}];
const CES2026Article = () => {
  const [activeSection, setActiveSection] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      setShowBackToTop(window.scrollY > 500);
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const {
            offsetTop,
            offsetHeight
          } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
    }
  };
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  return <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img alt="CES 2026 Convention Center" className="absolute inset-0 w-full h-full object-cover" src="/lovable-uploads/8e829861-9677-4654-9093-5897e697386c.webp" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12">
          <div className="max-w-4xl mx-auto">
            <Breadcrumb className="mb-4">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/" className="text-primary-foreground/80 hover:text-primary-foreground">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-primary-foreground/60" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-primary-foreground">CES 2026</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground rounded-full">
              Event Preview
            </span>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
              15 Biggest CES 2026 Reveals: What's Coming at Tech's Biggest Show
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                GEEK GADGET Editorial
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                January 6, 2026
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                15 min read
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">142,465</div>
                <div className="text-xs text-muted-foreground">Expected Attendees</div>
              </CardContent>
            </Card>
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">4,500+</div>
                <div className="text-xs text-muted-foreground">Exhibitors</div>
              </CardContent>
            </Card>
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">65%</div>
                <div className="text-xs text-muted-foreground">AI-Focused Products</div>
              </CardContent>
            </Card>
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary">Jan 6-9</div>
                <div className="text-xs text-muted-foreground">Las Vegas, 2026</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sticky TOC - Modern Design */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              {/* Glassmorphism container */}
              <div className="relative rounded-2xl border border-border/50 bg-card/80 backdrop-blur-xl shadow-xl overflow-hidden">
                {/* Gradient accent top border */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/60 to-primary/20" />
                
                {/* Reading progress bar */}
                <div className="px-4 pt-5 pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Reading Progress</span>
                    <span className="text-xs font-bold text-primary">
                      {Math.round((sections.findIndex(s => s.id === activeSection) + 1) / sections.length * 100) || 0}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-500 ease-out"
                      style={{ width: `${((sections.findIndex(s => s.id === activeSection) + 1) / sections.length * 100) || 0}%` }}
                    />
                  </div>
                </div>

                {/* Navigation with timeline */}
                <nav className="relative px-2 pb-4">
                  {/* Vertical timeline line */}
                  <div className="absolute left-6 top-0 bottom-4 w-px bg-gradient-to-b from-border via-border to-transparent" />
                  
                  <div className="space-y-0.5">
                    {sections.map((section, index) => {
                      const isActive = activeSection === section.id;
                      const isPassed = sections.findIndex(s => s.id === activeSection) > index;
                      
                      return (
                        <button
                          key={section.id}
                          onClick={() => scrollToSection(section.id)}
                          className={`
                            group relative flex items-center gap-3 w-full text-left px-2 py-2.5 rounded-xl text-sm transition-all duration-300
                            ${isActive 
                              ? "bg-primary/10" 
                              : "hover:bg-muted/50"
                            }
                          `}
                        >
                          {/* Active indicator bar */}
                          <div className={`
                            absolute left-0 top-1/2 -translate-y-1/2 w-1 rounded-full transition-all duration-300
                            ${isActive ? "h-8 bg-primary shadow-[0_0_12px_rgba(var(--primary),0.5)]" : "h-0 bg-transparent"}
                          `} />
                          
                          {/* Timeline dot/number */}
                          <div className={`
                            relative z-10 flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all duration-300 flex-shrink-0
                            ${isActive 
                              ? "bg-primary text-primary-foreground scale-110 shadow-lg shadow-primary/30" 
                              : isPassed
                                ? "bg-primary/20 text-primary"
                                : "bg-muted text-muted-foreground group-hover:bg-muted/80"
                            }
                          `}>
                            {String(index + 1).padStart(2, '0')}
                          </div>
                          
                          {/* Icon and text */}
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <section.icon className={`
                              w-4 h-4 flex-shrink-0 transition-colors duration-300
                              ${isActive ? "text-primary" : isPassed ? "text-primary/60" : "text-muted-foreground group-hover:text-foreground"}
                            `} />
                            <span className={`
                              line-clamp-1 transition-colors duration-300
                              ${isActive 
                                ? "text-foreground font-medium" 
                                : isPassed 
                                  ? "text-foreground/70"
                                  : "text-muted-foreground group-hover:text-foreground"
                              }
                            `}>
                              {section.title.replace("CES 2026 ", "").replace(" at CES 2026", "")}
                            </span>
                          </div>
                          
                          {/* Completion checkmark for passed sections */}
                          {isPassed && (
                            <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                              <svg className="w-2.5 h-2.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </nav>
              </div>
            </div>
          </aside>

          {/* Article Content */}
          <article className="lg:col-span-3 space-y-12">
            {/* Introduction */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-xl text-muted-foreground leading-relaxed">
                What's CES? Only the tech industry's most massive January gathering that pulled in a staggering 142,465 attendees and 4,500 exhibitors last year. If you're counting down the days until the next big tech showcase, mark your calendars for January 6-9, 2026.
              </p>
              <p>
                CES Vegas isn't just another tech conference – it's where the industry kicks off the year with its most important announcements. After last year's event drew over 140,000 people (with 40% traveling internationally), we're expecting the 2026 show to be equally impressive. The CES tech landscape will feature dedicated zones focused on health and longevity, mobility, PCs and chips, display technology, smart home innovations, food tech, entertainment, and robotics.
              </p>
              <p>
                Samsung is planning its largest-ever CES showcase, including an expanded lineup of Micro RGB TVs in sizes ranging from 55 to a massive 115 inches. Meanwhile, thousands of other exhibitors will compete for attention across the sprawling convention center floors.
              </p>
            </div>

            {/* Section 1: AI Everywhere */}
            <section id="ai-everywhere" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Cpu className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">1. AI Everywhere at CES 2026</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img alt="CES 2026 exhibition hall with Samsung displays" className="w-full h-64 md:h-80 object-cover" loading="lazy" src="/lovable-uploads/ed252292-207b-4b10-afc9-4d995c423488.webp" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Artificial intelligence has evolved from buzzword to fundamental backbone of CES 2026, with a staggering 65% of exhibitors focusing on AI-centric products. This year, the technology isn't merely a feature—it's the infrastructure powering innovation across every category.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  Edge AI stands out as the dominant trend, with models running directly on devices for privacy, low latency, and offline reliability. Rather than requiring cloud connectivity, these systems operate autonomously in earbuds, wearables, and home appliances.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  The newly established CES Foundry at Fontainebleau Las Vegas will be the central hub for AI innovators. Here, major players like AMD, Nvidia, and Samsung will showcase advancements alongside startups addressing global AI challenges. Dr. Lisa Su, AMD's CEO, will deliver insights on AI solutions spanning cloud, enterprise, edge and devices during her keynote.
                </p>
              </div>
            </section>

            {/* Section 2: Smart Glasses */}
            <section id="smart-glasses" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Glasses className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">2. Smart Glasses and Wearable AI</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={arGlassesImg} alt="Cellid AR glasses at CES 2026" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Wearable AI takes center stage at CES 2026, specifically smart glasses that balance technology with everyday wearability.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  Smart eyewear at the show focuses on practical form factors weighing between 25-50 grams—matching traditional glasses. Battery life remains the primary challenge, with most devices offering 2-6 hours of usage. Open-ear audio, prescription compatibility, and camera integration are becoming standard features.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  Lucyd showcases its prescription-friendly Reebok smart glasses. Rokid will unveil its Style line—affordable AI glasses focused on daily wear. Mojie introduces the world's lightest full-feature colorful AR glasses, weighing just 38g. Meta's Ray-Ban glasses have already sold over 2 million pairs.
                </p>
              </div>
            </section>

            {/* Section 3: Micro RGB and OLED TVs */}
            <section id="micro-rgb-oled" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Tv className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">3. Micro RGB and OLED TVs</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={microRgbTvImg} alt="Large Micro RGB TV display at CES 2026" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Television technology takes a quantum leap at CES 2026 with 'Micro RGB' leading the display revolution. This breakthrough technology uses microscopic red, green, and blue LEDs measuring less than 100 μm for unprecedented light control and color accuracy.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  Micro RGB represents a significant evolution over traditional Mini-LED, employing RGB LEDs instead of white/blue backlights. The result is superior color performance with manufacturers claiming full 100% coverage of the BT.2020 color gamut.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  Samsung is expanding its Micro RGB lineup dramatically, offering sizes from 55 to 115 inches. LG counters with its Micro RGB evo series in 75, 86, and 100-inch models. Sony has trademarked "True RGB" for its implementation, while Hisense already offers a 116-inch model.
                </p>
              </div>
            </section>

            {/* Section 4: Next-Gen Laptops */}
            <section id="laptops-chips" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Laptop className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">4. Next-Gen Laptops and Chips</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={intelPantherLakeImg} alt="Intel Panther Lake 18A processors at CES 2026" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Intel's Panther Lake (Core Ultra Series 3) marks a significant leap using 2-nanometer 18A process technology, delivering 50% more processing performance and matching GPU improvements over previous generations.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  AMD prepares its Ryzen AI 400 series with Zen 5 architecture, whereas Qualcomm's Snapdragon X2 Elite chips continue pushing Windows on Arm forward. These advancements enable premium laptops that combine extraordinary battery life—some exceeding 24 hours—with unprecedented performance.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  ASUS teases its next-generation Zenbook Duo featuring a redesigned hinge and dual battery system. Lenovo plans to unveil its ThinkBook Plus Gen 7 Auto-Twist—a $1,499 laptop with motorized hinges that automatically rotate the screen based on user position.
                </p>
              </div>
            </section>

            {/* Section 5: Smart Home */}
            <section id="smart-home" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Home className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">5. Smart Home Innovations</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={smartHomeImg} alt="Smart home with robots and connected devices at CES 2026" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The smart home sector at CES 2026 is set to showcase technologies that transform living spaces into efficient, healthy, and hassle-free environments. With over 14,000 industry attendees listing smart home as a business interest, this category remains a cornerstone of the annual tech gathering.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  Energy efficiency takes priority through solar-powered devices, smart thermostats, and advanced power systems. Home robotics continue evolving beyond basic functionality. Security systems now offer smarter detection capabilities alongside privacy-focused, subscription-free solutions.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  Hisense expands its ConnectLife platform with task-specific AI agents that learn habits and coordinate across devices. The AI Rejuvenation Shower analyzes skin conditions via near-infrared sensors, automatically adjusting water pH and vitamin infusion.
                </p>
              </div>
            </section>

            {/* Section 6: Health Tech */}
            <section id="health-tech" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <HeartPulse className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">6. Health Tech and Longevity Devices</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={healthTechImg} alt="CES 2026 Health Tech and Cybersecurity" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Digital health innovation dominates CES 2026 with technologies designed to transform personal wellness monitoring and care. The global wearable medical device market highlights this growth, expected to triple from $103 billion in 2025 to nearly $325 billion by 2032.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  Standout innovations include Earflo, the first non-invasive device treating negative middle ear pressure in children; Cosmo Robotics' Bambini, the first overground walking exoskeletons with powered ankle motion; and Garmin's Venu® 4 for 24/7 health tracking.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  The Digital Health Summit features Abbott, Dexcom, Oura Ring, and Samsung Health showcasing innovations. AARP returns with its AgeTech Collaborative, highlighting AI-focused startups targeting the $96 trillion global AgeTech economy.
                </p>
              </div>
            </section>

            {/* Section 7: Robotics */}
            <section id="robotics" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Bot className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">7. Robotics and Home Assistants</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={roboticsImg} alt="Humanoid robot assistant at CES 2026" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Home robotics leaps from concept to reality at CES 2026 with advanced machines designed to handle everyday tasks and transform household routines.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  LG's CLOiD stands out with its two articulated arms, each featuring seven degrees of freedom for natural movement and five individually actuated fingers for delicate tasks. This humanoid houses its chipset in its head, which functions as the robot's "brain."
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  Visitors can see CLOiD in action at LG's booth demonstrating "Zero Labor Home" scenarios. Hyundai Motor Group will publicly debut Boston Dynamics' new Atlas robot at CES for the first time.
                </p>
              </div>
            </section>

            {/* Section 8: Foldables */}
            <section id="foldables" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Smartphone className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">8. Foldable and Thin Mobile Devices</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={iphoneFoldImg} alt="iPhone Fold concept device" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Foldable devices dominate the mobile tech landscape at CES 2026, with manufacturers pushing the limits of physical design and functionality. This year marks a turning point as tri-fold designs enter the mainstream.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  Samsung's Galaxy Z Fold7 stands out as their most innovative design yet, 25% thinner than its predecessor and featuring an impressive 200MP camera. Samsung's Galaxy Z TriFold introduces a revolutionary form factor that unfolds twice to reveal a stunning 10-inch display measuring just 3.9mm at its thinnest point.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  Motorola might finally enter the book-style foldable market. Rumors of Apple's first foldable iPhone persist. Counterpoint Research expects foldable phone shipments to climb 38% in 2026.
                </p>
              </div>
            </section>

            {/* Section 9: Gaming Monitors */}
            <section id="gaming-monitors" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Gamepad2 className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">9. Gaming Monitors and Peripherals</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={gamingMonitorsImg} alt="LG UltraGear evo AI gaming monitors lineup" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Gaming displays push hardware limitations at CES 2026 with manufacturers showcasing monitors that redefine what's possible for competitive players.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  The race for faster refresh rates takes center stage as display makers break the 1000Hz barrier. Samsung's Odyssey G6 achieves an extraordinary 1,040Hz refresh rate. LG unveils a 27-inch OLED gaming monitor with a blazing 720Hz refresh rate and ultra-fast 0.02ms response time.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  Samsung unveils five new Odyssey gaming monitors, including the 32-inch Odyssey 3D—the world's first 6K glasses-free 3D monitor. ASUS ROG promises "world-first technologies" throughout their portfolio.
                </p>
              </div>
            </section>

            {/* Section 10: Creator Tools */}
            <section id="creator-tools" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Palette className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">10. Creator Tools and Content Tech</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={creatorToolsImg} alt="SN Display creator tools showcase at CES 2026" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Content creation technology at CES 2026 emphasizes tools that streamline professional workflows while maintaining exceptional quality standards.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  Advanced displays now offer exceptional color accuracy for professional editing. New laptop chipsets provide desktop-class performance in portable form factors, enabling creators to work anywhere without compromise.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  STUDIO LAB earned the prestigious "Best of Innovation Award" for its robotics-based automated photography solution. Samsung's display technology offers full BT.2020 color gamut coverage for accurate content creation.
                </p>
              </div>
            </section>

            {/* Section 11: Audio Tech */}
            <section id="audio-tech" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Headphones className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">11. Audio Tech: Soundbars and Headphones</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={audioTechImg} alt="Massive speaker display at CES 2026 audio exhibition" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Audio innovation reaches new heights at CES 2026 with sound systems that adapt to spaces and listening preferences, creating immersive experiences without complex setup.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  LG introduces the world's first soundbar with Dolby Atmos FlexConnect, delivering optimized audio regardless of speaker placement. Samsung's flagship HW-Q990H soundbar features an 11.1.4-channel system with up-firing speakers.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  Anticipated headphone releases include the AirPods Max 2, Galaxy Buds 4, and Sony WF-1000XM6 wireless earbuds. Cleer Audio unveils the Arc 4 Series—open-ear designs that are 10% lighter than previous models.
                </p>
              </div>
            </section>

            {/* Section 12: Transparent Displays */}
            <section id="transparent-displays" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Monitor className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">12. Transparent and Flexible Displays</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={transparentDisplaysImg} alt="TCL transparent automotive display at CES" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Transparent displays emerge as a standout innovation at CES 2026, bridging the gap between technology and invisibility when not in use.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  LG SIGNATURE OLED T delivers a groundbreaking visual experience through its transparent OLED display and wireless box solution. Paper's 13.2-inch flexible AMOLED supports 120Hz refresh rate with a sleek 4mm ultra-slim body design.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  LG Display captured two CES 2026 Innovation Awards with its Dual View OLED, which allows a single automotive display to show different content depending on viewing position.
                </p>
              </div>
            </section>

            {/* Section 13: Automotive */}
            <section id="automotive" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Car className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">13. Automotive and Mobility Tech</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={automotiveImg} alt="Holographic car design visualization at CES 2026" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Automotive technology dominates CES 2026 as the industry rapidly shifts from mechanical engineering to software-defined, AI-powered mobility experiences.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  CES 2026 showcases the transition to software-defined vehicles with richer in-cabin AI assistants, biometrics, and personalized driver experiences. The exhibition highlights EV platforms, robotaxis, and home-vehicle-grid energy integration.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  LG unveils its AI-powered In-Vehicle Solutions featuring a transparent OLED windshield with eye-tracking. Valeo presents highly integrated and efficient EV platforms. The Mobility Stage presented by Bosch expands to a prime spot in LVCC West Hall.
                </p>
              </div>
            </section>

            {/* Section 14: Startups */}
            <section id="startups" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Rocket className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">14. Startups and Concept Gadgets</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img src={startupsImg} alt="Innovators show up - CES 2026 startups showcase" className="w-full h-64 md:h-80 object-cover" loading="lazy" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Eureka Park emerges as the beating heart of innovation at CES 2026, with over 1,400 emerging companies showcasing breakthrough products at the Venetian Expo.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  CES introduces the new Foundry hub at Fontainebleau Las Vegas, specifically designed for startups pioneering AI and quantum computing solutions. Many focus on technologies helping older adults maintain independence at home.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  Samsung's C-Lab program shines with 15 startups receiving 17 CES 2026 Innovation Awards. STUDIO LAB earned the prestigious "Best of Innovation Award" for its robotics-based automated photography solution.
                </p>
              </div>
            </section>

            {/* Section 15: Keynotes */}
            <section id="keynotes" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  <Mic className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">15. CES 2026 Keynotes and Brand Showcases</h2>
              </div>
              <div className="mb-6 rounded-xl overflow-hidden">
                <img alt="ASUS Always Incredible CES 2026 launch event" className="w-full h-64 md:h-80 object-cover" loading="lazy" src="/lovable-uploads/05db8484-d8c0-406e-88ad-49073366dc1b.webp" />
              </div>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  CES 2026 brings together technology's biggest influencers for a series of powerhouse keynotes that set the industry's direction for the year ahead.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Key Features</h3>
                <p>
                  Monday, January 5, kicks off with AMD Chair and CEO Dr. Lisa Su's opening keynote at 6:30 PM PT. The next day continues with CTA's State of the Industry Address followed by Siemens CEO Roland Busch's presentation. The most visually striking may be Lenovo CEO Yuanqing Yang's presentation at the Las Vegas Sphere.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Brand Highlights</h3>
                <p>
                  NVIDIA's special presentation with founder Jensen Huang promises "what's next in AI" alongside hands-on demos. Siemens pairs CEO Roland Busch with NVIDIA's Jensen Huang, Microsoft's Jay Parikh, and industry leaders.
                </p>
              </div>
            </section>

            {/* Conclusion */}
            <section className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Conclusion</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Wandering through CES 2026 feels like stepping into tomorrow's reality today. Beyond individual product categories, the collective innovations reveal clear technology patterns reshaping our digital landscape.
                </p>
                <p>
                  <strong className="text-foreground">Four distinct themes define this year's show:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>The fusion of physical and digital worlds through transparent displays and spatial computing</li>
                  <li>The shift toward autonomous decision-making across devices that anticipate needs</li>
                  <li>Form factors continuing to shrink while capabilities expand</li>
                  <li>Sustainability featuring prominently with energy-efficient designs and eco-friendly materials</li>
                </ul>
                <p>
                  The CES conference serves as both crystal ball and catalyst, providing glimpses of products arriving on shelves within months alongside concepts still years from production.
                </p>
              </div>
            </section>

            {/* Related Articles */}
            <section className="mt-16">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">You May Also Like</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link to="/laptops" className="group p-4 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Laptop className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Best Laptops 2025</h3>
                      <p className="text-sm text-muted-foreground">Our top laptop picks for every budget</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
                  </div>
                </Link>
                <Link to="/phones" className="group p-4 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Smartphone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Best Phones 2025</h3>
                      <p className="text-sm text-muted-foreground">The ultimate smartphone guide</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
                  </div>
                </Link>
                <Link to="/wearables" className="group p-4 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Glasses className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Best Wearables 2025</h3>
                      <p className="text-sm text-muted-foreground">Smartwatches, fitness trackers & more</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
                  </div>
                </Link>
                <Link to="/game-console" className="group p-4 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Gamepad2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Best Gaming Consoles</h3>
                      <p className="text-sm text-muted-foreground">PS5, Xbox, Switch & handhelds</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
                  </div>
                </Link>
              </div>
            </section>
          </article>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && <button onClick={scrollToTop} className="fixed bottom-8 right-8 p-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:scale-110 transition-all z-50" aria-label="Back to top">
          <ArrowUp className="w-5 h-5" />
        </button>}

      <Footer />
    </div>;
};
export default CES2026Article;