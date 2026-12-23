import { motion } from "framer-motion";

import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import PartnershipGlobalReach from "../componenets/PartnershipGlobalReach";
import PartnershipHero from "../componenets/PartnershipHero";
import PartnershipOpportunities from "../componenets/PartnershipOpportunities";
import PartnershipTestimonials from "../componenets/PartnershipTestimonials";
import PartnershipWhyPartnerWithUs from "../componenets/PartnershipWhyPartnerWithUs";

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
// PARTNERSHIP PAGE
// ==========================================

const Partnership = () => {
  return (
    <main className="flex w-full flex-col gap-[60px] overflow-x-clip">
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <PartnershipHero />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <PartnershipWhyPartnerWithUs />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <PartnershipOpportunities />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <PartnershipGlobalReach />
      </motion.div>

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

export default Partnership;
