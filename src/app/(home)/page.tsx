"use client";

import { motion, Variants } from "framer-motion";
import InternshipPreview from "@/components/home/InternshipPreview";
import CTASection from "@/components/home/CTASection";
import FAQSection from "@/components/home/FAQSection";
import FeatureSection from "@/components/home/FeatureSection";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import InstructorSection from "@/components/home/InstructorSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import ShikshArtOS from "@/components/home/ShikshartOS";
import Testimonials from "@/components/home/Testimonials";
import Collaborations from "@/components/home/Collaborations";
// import StartupPrayogshalaSection from "@/components/home/StartupPrayogshalaSection";

// Fade in animation variants
const fadeInUp: Variants = {
  initial: {
    opacity: 0,
    y: 60,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const staggerContainer: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function Home() {
  return (
    <div className="px-2 sm:px-0">
      <HeroSection />

      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={fadeInUp}>
          <ShikshArtOS />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <InternshipPreview />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <InstructorSection />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <HowItWorks />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <FeatureSection />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Collaborations />
        </motion.div>

        {/* <motion.div variants={fadeInUp}>
          <StartupPrayogshalaSection />
        </motion.div> */}

        <motion.div variants={fadeInUp}>
          <Testimonials />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <CTASection />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <FAQSection />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <NewsletterSection />
        </motion.div>
      </motion.div>
    </div>
  );
}
