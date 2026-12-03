import { motion } from "framer-motion";

import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import InternationalStandards from "../componenets/InternationalStandards";
import RegulatoryComplianceProcess from "../componenets/RegulatoryComplianceProcess";
import RegulatoryExportDocuments from "../componenets/RegulatoryExportDocuments";
import RegulatoryFramework from "../componenets/RegulatoryFramework";
import RegulatoryInformationHero from "../componenets/RegulatoryInformationHero";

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
// REGULATORY INFORMATION PAGE
// ==========================================

const RegulatoryInformation = () => {
  return (
    <main className="flex w-full flex-col gap-[60px] overflow-x-clip">
      {/* 1. REGULATORY INFORMATION HERO */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <RegulatoryInformationHero />
      </motion.div>

      {/* 2. REGULATORY FRAMEWORK */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <RegulatoryFramework />
      </motion.div>

      {/* 3. REGULATORY EXPORT DOCUMENTS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <RegulatoryExportDocuments />
      </motion.div>

      {/* 4. REGULATORY COMPLIANCE PROCESS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <RegulatoryComplianceProcess />
      </motion.div>

      {/* 5. INTERNATIONAL STANDARDS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <InternationalStandards />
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

export default RegulatoryInformation;
