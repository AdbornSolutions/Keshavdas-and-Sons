import { motion } from "framer-motion";

import ExploreByTopic from "../componenets/ExploreByTopic";
import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import FeaturedInsights from "../componenets/FeaturedInsights";
import IndustryTrends from "../componenets/IndustryTrends";
import InsightsHero from "../componenets/InsightsHero";
import ResourcesKnowledgeHub from "../componenets/ResourcesKnowledgeHub";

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
// INSIGHTS PAGE
// ==========================================

const Insights = () => {
  return (
    <main className="w-full overflow-x-clip">
      {/* 1. INSIGHTS HERO */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <InsightsHero />
      </motion.div>

      {/* 2. FEATURED INSIGHTS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <FeaturedInsights />
      </motion.div>

      {/* 3. EXPLORE BY TOPIC */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ExploreByTopic />
      </motion.div>

      {/* 4. INDUSTRY TRENDS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <IndustryTrends />
      </motion.div>

      {/* 5. RESOURCES & KNOWLEDGE HUB */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ResourcesKnowledgeHub />
      </motion.div>

      {/* 6. EXPORT INQUIRY CTA */}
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

export default Insights;
