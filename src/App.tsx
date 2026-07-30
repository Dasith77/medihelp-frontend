import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import SlotSelection from "./pages/SlotSelection";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";
import TrackBooking from "./pages/TrackBooking";
import NotFound from "./pages/NotFound";
import AdminRoutes from "./admin/AdminRoutes";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Patient Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/select-slots/:sessionId" element={<SlotSelection />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation/:reference" element={<Confirmation />} />
          <Route path="/track" element={<TrackBooking />} />
          <Route path="/track/:reference" element={<TrackBooking />} />
          
          {/* Admin Routes */}
          <Route path="/admin/*" element={<AdminRoutes />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
