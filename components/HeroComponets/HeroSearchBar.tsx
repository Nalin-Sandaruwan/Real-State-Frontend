"use client";

import { Briefcase, Mail, Phone, Building2, ChevronDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

interface HeroSearchBarProps {
  isInView: boolean;
}

export function HeroSearchBar({ isInView }: HeroSearchBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80, x: "-50%", scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, x: "-50%", scale: 1 } : { opacity: 0, y: 80, x: "-50%", scale: 0.95 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 1 }}
      className="absolute bottom-10 lg:bottom-40 left-1/2 w-[95%] max-w-[1500px] bg-white rounded-3xl lg:rounded-full shadow-2xl p-3 flex flex-col lg:flex-row items-center justify-between z-20 gap-4 lg:gap-0"
    >
      <div className="flex flex-col lg:flex-row items-center w-full gap-3 pr-0 lg:pr-4">
        {/* Input 1 */}
        <div className="flex-1 w-full bg-input-bg rounded-full px-6 py-4 flex items-center gap-3">
          <Briefcase className="w-5 h-5 shrink-0 text-main-dark" />
          <input
            type="text"
            placeholder="Your Name"
            className="bg-transparent outline-none w-full text-sm font-semibold text-main-dark placeholder:text-main-dark"
          />
        </div>
        {/* Input 2 */}
        <div className="flex-1 w-full bg-input-bg rounded-full px-6 py-4 flex items-center gap-3">
          <Mail className="w-5 h-5 shrink-0 text-main-dark" />
          <input
            type="email"
            placeholder="Contact Email"
            className="bg-transparent outline-none w-full text-sm font-semibold text-main-dark placeholder:text-main-dark"
          />
        </div>
        {/* Input 3 */}
        <div className="flex-1 w-full bg-input-bg rounded-full px-6 py-4 flex items-center gap-3">
          <Phone className="w-5 h-5 shrink-0 text-main-dark" />
          <input
            type="tel"
            placeholder="Phone Number"
            className="bg-transparent outline-none w-full text-sm font-semibold text-main-dark placeholder:text-main-dark"
          />
        </div>
        {/* Input 4 */}
        <div className="flex-1 w-full bg-input-bg rounded-full px-6 py-4 flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-3">
            <Building2 className="w-5 h-5 shrink-0 text-main-dark" />
            <span className="text-sm font-semibold text-main-dark">Residence Type</span>
          </div>
          <ChevronDown className="w-5 h-5 shrink-0 text-main-dark" />
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full lg:w-auto bg-main-dark text-white py-2 pl-8 pr-2 rounded-full flex items-center justify-between lg:justify-start gap-4 hover:bg-main-dark/90 transition-colors shrink-0 mt-2 lg:mt-0"
      >
        <span className="font-semibold text-sm whitespace-nowrap">Explore Now</span>
        <div className="bg-white text-main-dark rounded-full p-2 flex items-center justify-center">
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </div>
      </motion.button>
    </motion.div>
  );
}
