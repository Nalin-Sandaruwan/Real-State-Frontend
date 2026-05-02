"use client";

import { useRef } from "react";
import { useScroll, useTransform, useInView } from "framer-motion";

import { HeroBackground } from "./HeroComponets/HeroBackground";
import { HeroContent } from "./HeroComponets/HeroContent";
import { HeroFloatingBadges } from "./HeroComponets/HeroFloatingBadges";
import { HeroSearchBar } from "./HeroComponets/HeroSearchBar";

export function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const textY = useTransform(scrollY, [0, 500], [0, -100]);
  const opacityFade = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section ref={ref} className="relative w-full">
      <div className="relative w-full min-h-screen overflow-hidden">
        <HeroBackground y={y} isInView={isInView} />
        
        <div className="absolute inset-0 flex flex-col items-center justify-start text-center pt-24 px-4 pointer-events-none">
          <HeroContent isInView={isInView} textY={textY} opacityFade={opacityFade} />
          <HeroFloatingBadges isInView={isInView} />
        </div>

        <HeroSearchBar isInView={isInView} />
      </div>
    </section>
  );
}
