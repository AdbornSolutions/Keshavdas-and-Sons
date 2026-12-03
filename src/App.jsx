import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import CategoryNavbar from "./componenets/CategoryNavbar";
import Footer from "./componenets/Footer";
import Header from "./componenets/Header";
import About from "./pages/About";
import Ayurveda from "./pages/Ayurveda";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Insights from "./pages/Insights";
import Partnership from "./pages/Partnership";
import ProductDetails from "./pages/ProductDetails";
import QualityCompliance from "./pages/QualityCompliance";
import GlobalReach from "./pages/GlobalReach";
import ExportProcess from "./pages/ExportProcess";
import RegulatoryInformation from "./pages/RegulatoryInformation";
import FAQs from "./pages/FAQs";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <CategoryNavbar />
      <Routes>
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
        <Route path="/regulatory-information" element={<RegulatoryInformation />} />
        <Route path="/faqs" element={<FAQs />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
