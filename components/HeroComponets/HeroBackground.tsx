"use client";

import Image from "next/image";
import { motion, MotionValue } from "framer-motion";

interface HeroBackgroundProps {
  y: MotionValue<number>;
  isInView: boolean;
}

export function HeroBackground({ y, isInView }: HeroBackgroundProps) {
  return (
    <>
      {/* Parallax Background */}
      <motion.div style={{ y }} className="absolute inset-0 w-full h-full">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={isInView ? { scale: 1 } : { scale: 1.1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-full h-full relative"
        >
          <Image
            src="/images/hero.png"
            alt="Luxury Bedroom"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </motion.div>

      {/* Gradient Overlay matching the image */}
      <motion.div
        animate={{
          background: [
            "linear-gradient(to bottom, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.5), rgba(128, 196, 233, 0.8))",
            "linear-gradient(to bottom, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.5), rgba(152, 180, 229, 0.8))",
            "linear-gradient(to bottom, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.5), rgba(128, 214, 201, 0.8))",
            "linear-gradient(to bottom, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.5), rgba(128, 196, 233, 0.8))",
          ]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 mix-blend-normal pointer-events-none"
      />
    </>
  );
}
