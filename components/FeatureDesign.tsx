"use client";

import { useRef } from "react";
import { ArrowUpRight, PenTool, Layout, Building } from "lucide-react";
import { motion, useScroll, useTransform, Variants, useInView } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease: "easeInOut" },
  },
};

const dividerVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 1.5, ease: "easeInOut" },
  },
};

export function FeatureDesign() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });

  // Parallax scroll effect for the blue box
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const boxY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="w-full bg-gradient-to-t from-[#80c4e9]/40 to-transparent overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="py-24 px-10 max-w-[1720px] mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex justify-between items-start mb-32">
          <h2 className="text-5xl lg:text-[64px] font-semibold tracking-tight leading-[1.1] max-w-[900px] text-main-dark">
            Where Thoughtful Design<br />Meets Timeless Luxury Living
          </h2>
          <div className="flex items-center gap-3 mt-4 pr-10">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
            <span className="font-semibold text-sm text-main-dark">Why Luxing</span>
          </div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-12 gap-8 items-start mb-32">
          {/* Left Column */}
          <motion.div variants={itemVariants} className="col-span-3 flex flex-col justify-between h-[360px]">
            <h3 className="text-2xl font-semibold text-main-dark">Luxury Standards</h3>
            <div className="pb-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-between w-[220px] bg-main-dark text-white pl-6 pr-2 py-2 rounded-full text-sm font-semibold hover:bg-main-dark/90 transition-colors"
              >
                <span>Explore More</span>
                <div className="bg-white text-main-dark rounded-full p-1.5 flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </motion.button>
            </div>
          </motion.div>

          {/* Middle and Right Columns */}
          <div className="col-span-9 flex flex-col">
            {/* Row 1: Timeless Design */}
            <motion.div variants={itemVariants} className="flex items-start justify-between pb-10">
              <div className="flex items-center gap-4 w-[40%]">
                <div className="w-10 h-10 rounded-full bg-accent-green flex items-center justify-center shrink-0">
                  <PenTool className="w-5 h-5 text-main-dark" />
                </div>
                <span className="font-semibold text-lg text-main-dark">Timeless Design</span>
              </div>

              <div className="w-[60%] flex items-start justify-between pl-8">
                <p className="text-sm text-text-gray font-medium max-w-[280px] leading-relaxed">
                  Every space is thoughtfully designed to deliver elegance, balance, and lasting appeal.
                </p>
                <a href="#" className="flex items-center gap-2 text-sm font-bold text-main-dark hover:text-accent-blue transition-colors">
                  Learn More <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Divider */}
            <motion.div
              variants={dividerVariants}
              style={{ originX: 0 }}
              className="w-full h-px bg-divider mb-10"
            />

            {/* Row 2: Premium Comfort & Blue Box */}
            <motion.div variants={itemVariants} className="flex items-start justify-between">
              <div className="w-[40%] flex flex-col justify-between h-[220px]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent-green flex items-center justify-center shrink-0">
                    <Layout className="w-5 h-5 text-main-dark" />
                  </div>
                  <span className="font-semibold text-lg text-main-dark">Premium Comfort</span>
                </div>

                <div className="w-[80%] border-t border-divider pt-6">
                  <a href="#" className="flex items-center justify-between text-sm font-bold text-main-dark hover:text-accent-blue transition-colors">
                    View Details <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="w-[60%] pl-8">
                <motion.div
                  style={{ y: boxY }}
                  whileHover={{ scale: 1.02 }}
                  className="w-full h-[220px] bg-gradient-to-b from-accent-blue to-[#80c4e9] rounded-3xl relative overflow-hidden flex items-start justify-end p-6 shadow-sm"
                >
                  <div className="bg-white px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
                    <Building className="w-4 h-4 text-main-dark" />
                    <span className="text-xs font-bold text-main-dark">Refined Living</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-32 pt-10">
          <div className="flex items-center gap-6">
            <span className="text-6xl lg:text-[72px] font-normal tracking-tight text-main-dark">50K+</span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-main-dark">Satisfied</span>
              <span className="text-sm font-semibold text-text-gray">Luxury Residents</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-6xl lg:text-[72px] font-normal tracking-tight text-main-dark">80K+</span>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-main-dark">Exclusive</span>
              <span className="text-sm font-semibold text-text-gray">Living Spaces</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
