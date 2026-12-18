import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import "./App.css";

import CategoryNavbar from "./componenets/CategoryNavbar";
import Footer from "./componenets/Footer";
import Header from "./componenets/Header";
import WhatsAppButton from "./componenets/WhatsAppButton";

import BottomCallBar from "./componenets/BottomCallBar";
import About from "./pages/About";
import Ayurveda from "./pages/Ayurveda";
import Contact from "./pages/Contact";
import ExportProcess from "./pages/ExportProcess";
import FAQs from "./pages/FAQs";
import GlobalReach from "./pages/GlobalReach";
import Home from "./pages/Home";
import Insights from "./pages/Insights";
import Partnership from "./pages/Partnership";
import ProductDetails from "./pages/ProductDetails";
import QualityCompliance from "./pages/QualityCompliance";
import RegulatoryInformation from "./pages/RegulatoryInformation";

// ==========================================
// SCROLL TO TOP
// ==========================================

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.15,
    },
  },
};

function App() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />

      {/* HEADER */}
      <Header />

      {/* CATEGORY NAVBAR */}
      <CategoryNavbar />

      {/* ANIMATED PAGE ROUTES */}
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={fadeUp}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/ayurveda" element={<Ayurveda />} />

            <Route path="/partnership" element={<Partnership />} />

            <Route path="/contact" element={<Contact />} />

            <Route
              path="/product/:categorySlug/:productSlug"
              element={<ProductDetails />}
            />

            <Route path="/quality-compliance" element={<QualityCompliance />} />

            <Route path="/insights" element={<Insights />} />

            <Route path="/global-reach" element={<GlobalReach />} />

            <Route path="/export-process" element={<ExportProcess />} />

            <Route
              path="/regulatory-information"
              element={<RegulatoryInformation />}
            />

            <Route path="/faqs" element={<FAQs />} />
          </Routes>
        </motion.div>
      </AnimatePresence>

      {/* FOOTER */}
      <Footer />
      <BottomCallBar />
      <WhatsAppButton />
    </>
  );
}

export default App;
