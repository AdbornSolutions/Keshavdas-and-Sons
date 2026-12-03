import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import AboutSection from "../componenets/AboutSection";
import AyurvedicBrands from "../componenets/AyurvedicBrands";
import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import FAQSection from "../componenets/FAQSection";
import FeaturedBrands from "../componenets/FeaturedBrands";
import GlobalReach from "../componenets/GlobalReach";
import HealthCategories from "../componenets/HealthCategories";
import HeroBanner from "../componenets/HeroBanner";
import HowWeWork from "../componenets/HowWeWork";
import InsightsSection from "../componenets/InsightsSection";
import OurCommitment from "../componenets/OurCommitment";
import ProductPortfolio from "../componenets/ProductPortfolio";
import WhyPartnerWithUs from "../componenets/WhyPartnerWithUs";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const viewport = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -60px 0px",
};

const Home = () => {
  const navigate = useNavigate();

  return (
    <main className="flex w-full flex-col gap-[60px] overflow-x-clip">
      {/* 1. HERO BANNER */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <HeroBanner />
      </motion.div>

      {/* 2. HEALTH CATEGORIES */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <HealthCategories />
      </motion.div>

      {/* 3. PRODUCT PORTFOLIO */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ProductPortfolio
          onProductClick={(product) =>
            navigate(`/product/${product.categorySlug}/${product.slug}`)
          }
        />
      </motion.div>

      {/* 4. FEATURED BRANDS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <FeaturedBrands />
      </motion.div>

      {/* 5. ABOUT SECTION */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <AboutSection />
      </motion.div>

      {/* 6. AYURVEDIC BRANDS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <AyurvedicBrands />
      </motion.div>

      {/* 7. WHY PARTNER WITH US */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <WhyPartnerWithUs />
      </motion.div>

      {/* 8. GLOBAL REACH */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <GlobalReach />
      </motion.div>

      {/* 9. HOW WE WORK */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <HowWeWork />
      </motion.div>

      {/* 10. OUR COMMITMENT */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <OurCommitment />
      </motion.div>

      {/* 11. INSIGHTS SECTION */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <InsightsSection />
      </motion.div>

      {/* 12. FAQ SECTION */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <FAQSection />
      </motion.div>

      {/* 13. EXPORT INQUIRY CTA */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ExportInquiryCTA />
      </motion.div>
    </main>
  );
};

export default Home;
