import { motion } from "framer-motion";

import ExportDocumentation from "../componenets/ExportDocumentation";
import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import ExportPackagingQuality from "../componenets/ExportPackagingQuality";
import ExportProcessHero from "../componenets/ExportProcessHero";
import ExportProcessSteps from "../componenets/ExportProcessSteps";
import ExportShippingCoordination from "../componenets/ExportShippingCoordination";
import ExportSupport from "../componenets/ExportSupport";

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
// EXPORT PROCESS PAGE
// ==========================================

const ExportProcess = () => {
  return (
    <main className="flex w-full flex-col gap-[60px] overflow-x-clip">
      {/* 1. EXPORT PROCESS HERO */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <ExportProcessHero />
      </motion.div>

      {/* 2. EXPORT PROCESS STEPS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ExportProcessSteps />
      </motion.div>

      {/* 3. EXPORT DOCUMENTATION */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ExportDocumentation />
      </motion.div>

      {/* 4. EXPORT PACKAGING & QUALITY */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ExportPackagingQuality />
      </motion.div>

      {/* 5. EXPORT SHIPPING COORDINATION */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ExportShippingCoordination />
      </motion.div>

      {/* 6. EXPORT SUPPORT */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ExportSupport />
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

export default ExportProcess;
