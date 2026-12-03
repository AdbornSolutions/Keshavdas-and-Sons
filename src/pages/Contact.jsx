import { motion } from "framer-motion";

import ContactBanner from "../componenets/ContactBanner";
import ContactEnquiry from "../componenets/ContactEnquiry";
import ContactHighlights from "../componenets/ContactHighlights";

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
// CONTACT PAGE
// ==========================================

const Contact = () => {
  return (
    <main className="w-full overflow-x-clip">
      {/* 1. CONTACT BANNER */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <ContactBanner />
      </motion.div>

      {/* 2. CONTACT ENQUIRY */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ContactEnquiry />
      </motion.div>

      {/* 3. CONTACT HIGHLIGHTS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <ContactHighlights />
      </motion.div>
    </main>
  );
};

export default Contact;
