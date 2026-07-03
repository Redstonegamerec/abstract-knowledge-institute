import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { EnquiryProvider } from "./components/EnquiryContext";
import Footer from "./components/Footer";
import MobileCTA from "./components/MobileCTA";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Courses from "./pages/Courses";
import Facilities from "./pages/Facilities";
import Faculty from "./pages/Faculty";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ResultsAchievements from "./pages/ResultsAchievements";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <EnquiryProvider>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/results-achievements" element={<ResultsAchievements />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <div className="pb-24 lg:pb-0">
        <Footer />
      </div>
      <MobileCTA />
    </EnquiryProvider>
  );
}
