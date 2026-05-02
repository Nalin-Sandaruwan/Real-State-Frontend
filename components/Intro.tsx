"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";

export function Intro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  return (
    <section ref={ref} className="w-full bg-gradient-to-b from-[#80c4e9]/40 to-transparent overflow-hidden">
      <div className="py-16 md:py-32 px-6 md:px-10 max-w-[1400px] mx-auto flex flex-col-reverse md:flex-row items-center gap-8 md:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="w-full md:w-1/4 flex justify-center md:justify-start"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-main-dark text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-main-dark/90 transition-colors text-sm font-semibold"
          >
            Explore More <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-3/4 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-5xl font-medium leading-tight text-main-dark">
            Luxing is a luxury living brand dedicated to crafting refined spaces that blend <span className="text-text-gray">timeless elegance with modern comfort and exclusivity</span>
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
