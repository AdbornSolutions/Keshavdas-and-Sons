import { motion } from "framer-motion";

import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import QualityAssurance from "../componenets/QualityAssurance";
import QualityCommitment from "../componenets/QualityCommitment";
import QualityHero from "../componenets/QualityHero";
import QualitySystems from "../componenets/QualitySystems";
import RegulatoryCompliance from "../componenets/RegulatoryCompliance";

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
// QUALITY COMPLIANCE PAGE
// ==========================================

const QualityCompliance = () => {
  return (
    <main className="flex w-full flex-col gap-[60px] overflow-x-clip">
      {/* 1. QUALITY HERO */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <QualityHero />
      </motion.div>

      {/* 2. QUALITY COMMITMENT */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <QualityCommitment />
      </motion.div>

      {/* 3. QUALITY SYSTEMS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <QualitySystems />
      </motion.div>

      {/* 4. REGULATORY COMPLIANCE */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <RegulatoryCompliance />
      </motion.div>

      {/* 5. QUALITY ASSURANCE */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <QualityAssurance />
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

export default QualityCompliance;
