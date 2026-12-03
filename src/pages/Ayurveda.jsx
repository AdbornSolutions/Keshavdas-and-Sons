import { motion } from "framer-motion";

import AyurvedaCategories from "../componenets/AyurvedaCategories";
import AyurvedaHero from "../componenets/AyurvedaHero";
import AyurvedaJourney from "../componenets/AyurvedaJourney";
import AyurvedaWisdom from "../componenets/AyurvedaWisdom";
import AyurvedicFeaturedBrands from "../componenets/AyurvedicFeaturedBrands";
import AyurvedicPortfolio from "../componenets/AyurvedicPortfolio";
import ExportInquiryCTA from "../componenets/ExportInquiryCTA";

// ==========================================
// FADE UP ANIMATION
// ==========================================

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

// ==========================================
// VIEWPORT SETTINGS
// ==========================================

const viewport = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -60px 0px",
};

// ==========================================
// AYURVEDA PAGE
// ==========================================

const Ayurveda = () => {
  return (
    <main className="flex w-full flex-col gap-[60px] overflow-x-clip">
      {/* 1. AYURVEDA HERO */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <AyurvedaHero />
      </motion.div>

      {/* 2. AYURVEDA WISDOM */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <AyurvedaWisdom />
      </motion.div>

      {/* 3. AYURVEDA CATEGORIES */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <AyurvedaCategories />
      </motion.div>

      {/* 4. AYURVEDIC FEATURED BRANDS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <AyurvedicFeaturedBrands />
      </motion.div>

      {/* 5. AYURVEDA JOURNEY */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <AyurvedaJourney />
      </motion.div>

      {/* 6. AYURVEDIC PORTFOLIO */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <AyurvedicPortfolio />
      </motion.div>

      {/* 7. EXPORT INQUIRY CTA */}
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

export default Ayurveda;
