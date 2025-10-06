import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ProductSense from "./pages/ProductSense";
import ProductAnalyze from "./pages/ProductAnalyze";
import ProductAct from "./pages/ProductAct";
import Solutions from "./pages/Solutions";
import OurStory from "./pages/OurStory";
import LifeAtKrishakSaarathi from "./pages/LifeAtKrishakSaarathi";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/product-sense" element={<ProductSense />} />
          <Route path="/product-analyze" element={<ProductAnalyze />} />
          <Route path="/product-act" element={<ProductAct />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/life-at-krishak-saarathi" element={<LifeAtKrishakSaarathi />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
