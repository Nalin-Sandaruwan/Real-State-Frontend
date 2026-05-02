"use client";

import { motion, MotionValue } from "framer-motion";

interface HeroContentProps {
  isInView: boolean;
  textY: MotionValue<number>;
  opacityFade: MotionValue<number>;
}

export function HeroContent({ isInView, textY, opacityFade }: HeroContentProps) {
  return (
    <>
      {/* Top Badge */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="bg-white px-6 py-2.5 rounded-full mb-10 flex items-center gap-3 shadow-sm pointer-events-auto"
      >
        <div className="w-2 h-2 rounded-full bg-accent-blue" />
        <span className="text-sm font-semibold tracking-wide text-main-dark">Luxury Living</span>
      </motion.div>

      {/* Headline */}
      <motion.div style={{ y: textY, opacity: opacityFade }} className="pointer-events-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-[84px] font-semibold tracking-tight leading-[1.1] max-w-[1200px] mb-6 md:mb-8 text-main-dark"
        >
          Crafting Exclusive Spaces for<br />Refined Modern Living
        </motion.h1>
      </motion.div>

      {/* Subheadline */}
      <motion.div style={{ y: textY, opacity: opacityFade }} className="pointer-events-auto">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="text-lg md:text-xl font-medium max-w-[800px] text-main-dark/80"
        >
          Premium residences built to deliver comfort, prestige, and lasting value.
        </motion.p>
      </motion.div>
    </>
  );
}
