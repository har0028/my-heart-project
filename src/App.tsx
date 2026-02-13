import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import FloatingHearts from "./components/FloatingHearts";
import BackgroundMusic from "./components/BackgroundMusic";
import Landing from "./pages/Index";
import OurStory from "./pages/OurStory";
import MemoryGallery from "./pages/MemoryGallery";
import LoveLetter from "./pages/LoveLetter";
import CuteGames from "./pages/CuteGames";
import Quiz from "./pages/Quiz";
import LongDistance from "./pages/LongDistance";
import FutureDreams from "./pages/FutureDreams";
import ReasonsILoveYou from "./pages/ReasonsILoveYou";
import FinalProposal from "./pages/FinalProposal";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/gallery" element={<MemoryGallery />} />
        <Route path="/love-letter" element={<LoveLetter />} />
        <Route path="/games" element={<CuteGames />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/long-distance" element={<LongDistance />} />
        <Route path="/future-dreams" element={<FutureDreams />} />
        <Route path="/reasons" element={<ReasonsILoveYou />} />
        <Route path="/forever" element={<FinalProposal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

const App = () => (
  <BrowserRouter>
    <FloatingHearts />
    <BackgroundMusic />
    <ScrollToTop />
    <AnimatedRoutes />
  </BrowserRouter>
);

export default App;
