
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Statistics from "./pages/Statistics";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/stats/:category?" element={<Statistics />} />
          {/* These routes will be implemented later as needed */}
          <Route path="/about" element={<Index />} />
          <Route path="/methodology" element={<Index />} />
          <Route path="/sources" element={<Index />} />
          <Route path="/glossary" element={<Index />} />
          <Route path="/reports" element={<Index />} />
          <Route path="/reports/:reportId" element={<Index />} />
          <Route path="/contribute" element={<Index />} />
          <Route path="/contact" element={<Index />} />
          <Route path="/newsletter" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
