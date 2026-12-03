import { motion } from "framer-motion";

import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import InternationalReach from "../componenets/GlobalReach";
import GlobalReachHero from "../componenets/GlobalReachHero";
import InternationalRequirements from "../componenets/InternationalRequirements";
import MarketsWeServe from "../componenets/MarketsWeServe";
import ReliableExportNetwork from "../componenets/ReliableExportNetwork";
import TrustedAcrossBorders from "../componenets/TrustedAcrossBorders";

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
// GLOBAL REACH PAGE
// ==========================================

const GlobalReach = () => {
  return (
    <main className="flex w-full flex-col gap-[60px] overflow-x-clip">
      {/* 1. GLOBAL REACH HERO */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <GlobalReachHero />
      </motion.div>

      {/* 2. MARKETS WE SERVE */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <MarketsWeServe />
      </motion.div>

      {/* 3. INTERNATIONAL REACH */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <InternationalReach />
      </motion.div>

      {/* 4. RELIABLE EXPORT NETWORK */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ReliableExportNetwork />
      </motion.div>

      {/* 5. INTERNATIONAL REQUIREMENTS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <InternationalRequirements />
      </motion.div>

      {/* 6. TRUSTED ACROSS BORDERS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <TrustedAcrossBorders />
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

export default GlobalReach;
