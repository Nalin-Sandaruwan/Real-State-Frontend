"use client";

import { useState } from "react";
import { Home, Mail, Phone, ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="relative z-50 bg-white">
      <div className="flex items-center justify-between px-6 lg:px-12 py-4 lg:py-6 mx-auto max-w-[1720px]">
        {/* Left: Links Grid */}
        <div className="hidden lg:grid grid-cols-3 gap-x-12 gap-y-3 text-sm font-medium text-main-dark">
          <div className="flex flex-col gap-3">
            <a href="#" className="hover:text-accent-blue transition-colors">Home</a>
            <a href="#" className="hover:text-accent-blue transition-colors">Experiences</a>
          </div>
          <div className="flex flex-col gap-3">
            <a href="#" className="hover:text-accent-blue transition-colors">Living</a>
            <a href="#" className="hover:text-accent-blue transition-colors">Contact</a>
          </div>
          <div className="flex flex-col gap-3">
            <a href="#" className="hover:text-accent-blue transition-colors">Luxury Access</a>
            <a href="#" className="hover:text-accent-blue transition-colors">Get Access</a>
          </div>
        </div>

        {/* Center: Logo */}
        <div className="flex items-center gap-2">
          <div className="text-accent-blue flex items-center justify-center">
            {/* Custom SVG approximation for the logo shown */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 10l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <path d="M9 22V12h6v10" />
              <circle cx="12" cy="15" r="2" />
            </svg>
          </div>
          <span className="text-2xl font-semibold tracking-tight">Luxing</span>
        </div>

        {/* Right: Contact & Button */}
        <div className="flex items-center gap-4 lg:gap-10">
          <div className="hidden lg:flex flex-col gap-2 text-sm font-medium text-main-dark">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-main-dark" />
              <span>contact@luxing.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-main-dark" />
              <span>+1234 567 890</span>
            </div>
          </div>

          <button className="hidden sm:flex items-center gap-3 bg-main-dark text-white pl-6 pr-2 py-2 rounded-full text-sm font-semibold hover:bg-main-dark/90 transition-colors">
            Request Access
            <div className="bg-white text-main-dark rounded-full p-1.5 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>

          {/* Mobile Menu */}
          <button
            className="lg:hidden flex items-center justify-center p-2 text-main-dark hover:bg-gray-100 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-full left-0 w-full bg-white border-t border-gray-100 lg:hidden flex flex-col px-6 shadow-xl overflow-hidden"
          >
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2, delay: 0.1 }}
              className="py-6 flex flex-col gap-6 text-base font-medium text-main-dark"
            >
              <div className="flex flex-col gap-4">
                <a href="#" className="hover:text-accent-blue transition-colors">Home</a>
                <a href="#" className="hover:text-accent-blue transition-colors">Experiences</a>
                <a href="#" className="hover:text-accent-blue transition-colors">Living</a>
                <a href="#" className="hover:text-accent-blue transition-colors">Contact</a>
                <a href="#" className="hover:text-accent-blue transition-colors">Luxury Access</a>
                <a href="#" className="hover:text-accent-blue transition-colors">Get Access</a>
              </div>

              <div className="h-px bg-gray-100 w-full" />

              <div className="flex flex-col gap-4 text-sm">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-main-dark" />
                  <span>contact@luxing.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-main-dark" />
                  <span>+1234 567 890</span>
                </div>
              </div>

              <button className="flex sm:hidden items-center justify-center gap-3 bg-main-dark text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-main-dark/90 transition-colors w-full mt-2">
                Request Access
                <div className="bg-white text-main-dark rounded-full p-1.5 flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
