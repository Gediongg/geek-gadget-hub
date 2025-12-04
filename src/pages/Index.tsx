import HeroSection from "@/components/HeroSection";
import DealsSection from "@/components/DealsSection";
import MainContent from "@/components/MainContent";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <DealsSection />
      <MainContent />
      <Footer />
    </div>
  );
};

export default Index;
