import { motion } from "framer-motion";

import BusinessPartners from "../componenets/BusinessPartners";
import ExportInquiryCTA from "../componenets/ExportInquiryCTA";
import InternationalMarkets from "../componenets/InternationalMarkets";
import OurMission from "../componenets/OurMission";
import PharmaceuticalExpertise from "../componenets/PharmaceuticalExpertise";
import PharmaceuticalHero from "../componenets/PharmaceuticalHero";
import SourcingProcess from "../componenets/SourcingProcess";
import WhatWeValue from "../componenets/WhatWeValue";
import WhoWeAre from "../componenets/WhoWeAre";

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
// ABOUT COMPONENT
// ==========================================

const About = () => {
  return (
    <main className="flex w-full flex-col gap-[60px] overflow-x-clip">
      {/* 1. PHARMACEUTICAL HERO */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <PharmaceuticalHero />
      </motion.div>

      {/* 2. WHO WE ARE */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <WhoWeAre />
      </motion.div>

      {/* 3. OUR MISSION */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <OurMission />
      </motion.div>

      {/* 4. PHARMACEUTICAL EXPERTISE */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <PharmaceuticalExpertise />
      </motion.div>

      {/* 5. INTERNATIONAL MARKETS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <InternationalMarkets />
      </motion.div>

      {/* 6. SOURCING PROCESS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <SourcingProcess />
      </motion.div>

      {/* 7. WHAT WE VALUE */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <WhatWeValue />
      </motion.div>

      {/* 8. BUSINESS PARTNERS */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
      >
        <BusinessPartners />
      </motion.div>

      {/* 9. EXPORT INQUIRY CTA */}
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

export default About;
