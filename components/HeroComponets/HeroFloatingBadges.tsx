"use client";

import { Crown, Armchair } from "lucide-react";
import { motion } from "framer-motion";

interface HeroFloatingBadgesProps {
  isInView: boolean;
}

export function HeroFloatingBadges({ isInView }: HeroFloatingBadgesProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
        transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        className="hidden md:flex absolute left-[22%] top-[49%] pointer-events-auto cursor-pointer"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.05 }}
          className="bg-white px-5 py-3 rounded-full flex items-center gap-3 shadow-xl"
        >
          <Crown className="w-4 h-4 text-main-dark" />
          <span className="text-sm font-bold text-main-dark">Premium Design</span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
        transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
        className="hidden md:flex absolute right-[20%] top-[55%] pointer-events-auto cursor-pointer"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          whileHover={{ scale: 1.05 }}
          className="bg-white px-5 py-3 rounded-full flex items-center gap-3 shadow-xl"
        >
          <Armchair className="w-4 h-4 text-main-dark" />
          <span className="text-sm font-bold text-main-dark">Exclusive Comfort</span>
        </motion.div>
      </motion.div>
    </>
  );
}
