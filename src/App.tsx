import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ReviewPage from "./pages/ReviewPage";
import Deals from "./pages/Deals";
import DealPage from "./pages/DealPage";
import TopReview from "./pages/TopReview";
import Laptops from "./pages/Laptops";
import Phones from "./pages/Phones";
import Tablets from "./pages/Tablets";
import GameConsole from "./pages/GameConsole";
import Wearables from "./pages/Wearables";
import AdminFetchImages from "./pages/AdminFetchImages";
import CES2026Article from "./pages/CES2026Article";
import Compare from "./pages/Compare";
import Header from "./components/Header";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/deal/:slug" element={<DealPage />} />
          <Route path="/top-review" element={<TopReview />} />
          <Route path="/laptops" element={<Laptops />} />
          <Route path="/phones" element={<Phones />} />
          <Route path="/tablets" element={<Tablets />} />
          <Route path="/game-console" element={<GameConsole />} />
          <Route path="/wearables" element={<Wearables />} />
          <Route path="/ces-2026" element={<CES2026Article />} />
          <Route path="/compare" element={<Compare />} />
          {import.meta.env.DEV && (
            <Route path="/admin/fetch-images" element={<AdminFetchImages />} />
          )}
          <Route path="/review/:title" element={<ReviewPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
