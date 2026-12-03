import { motion } from "framer-motion";

import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import FAQBrowseTopics from "../componenets/FAQBrowseTopics";
import FAQDocumentation from "../componenets/FAQDocumentation.jsx";
import FAQExportProcess from "../componenets/FAQExportProcess.jsx";
import FAQHero from "../componenets/FAQHero";
import FAQOrdersPaymentsSupport from "../componenets/FAQOrdersPaymentsSupport.jsx";
import FAQPopularQuestions from "../componenets/FAQPopularQuestions.jsx";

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
// FAQs PAGE
// ==========================================

const FAQs = () => {
  return (
    <main className="flex w-full flex-col gap-[60px] overflow-x-clip">
      {/* 1. FAQ HERO */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <FAQHero />
      </motion.div>

      {/* 2. FAQ BROWSE TOPICS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <FAQBrowseTopics />
      </motion.div>

      {/* 3. FAQ POPULAR QUESTIONS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <FAQPopularQuestions />
      </motion.div>

      {/* 4. FAQ EXPORT PROCESS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <FAQExportProcess />
      </motion.div>

      {/* 5. FAQ DOCUMENTATION */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <FAQDocumentation />
      </motion.div>

      {/* 6. FAQ ORDERS, PAYMENTS & SUPPORT */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <FAQOrdersPaymentsSupport />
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

export default FAQs;
