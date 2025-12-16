import HeroSection from "@/components/HeroSection";
import DealsSection from "@/components/DealsSection";
import MainContent from "@/components/MainContent";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <DealsSection />
      <MainContent />
      <NewsletterSection />
      <Footer />
    </div>
  );
};

export default Index;
