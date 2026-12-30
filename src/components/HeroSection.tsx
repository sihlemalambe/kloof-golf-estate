"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center bg-highveld-blue-dark"
    >
      {/* Parallax Background Media */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-6 -bottom-12 w-full"
      >
        <Image
          src="/images/hero-estate.jpg"
          alt="Aerial golden-hour panorama of Kloof Golf Estate in Centurion, Gauteng"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center animate-ken-burns"
        />
        {/* Layered Blue & Green Editorial Scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-highveld-blue-dark/60 via-estate-green-dark/35 to-highveld-blue-dark/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-highveld-blue-dark/35 via-transparent to-estate-green-dark/30" />
      </motion.div>

      {/* Hero Editorial Copy */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 max-w-[1040px] mx-auto px-6 sm:px-10 text-center pt-20 pb-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 mb-6"
        >
          <span className="h-[1px] w-8 sm:w-12 bg-mist-blue-light/80" />
          <span className="text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.32em] text-mist-blue-light">
            Centurion · Gauteng · South Africa
          </span>
          <span className="h-[1px] w-8 sm:w-12 bg-mist-blue-light/80" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-[40px] sm:text-[58px] lg:text-[74px] text-cream tracking-[0.06em] uppercase leading-[1.06]"
        >
          Kloof Golf Estate
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial italic text-[20px] sm:text-[24px] lg:text-[27px] text-cream/92 mt-5 max-w-[700px] mx-auto leading-relaxed"
        >
          Gauteng’s Premier Golf & Sanctuary Estate
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="text-[12px] sm:text-[13px] font-normal uppercase tracking-[0.28em] text-mist-blue-light mt-4"
        >
          Highveld · Fairway · Tranquil
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/living"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-cream text-highveld-blue text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-mist-blue-light transition-colors duration-300"
          >
            Explore Estate Living
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/golf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 border border-cream/75 text-cream text-[11.5px] font-medium uppercase tracking-[0.22em] hover:bg-estate-green/80 hover:border-estate-green transition-colors duration-300"
          >
            Discover Golf
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#welcome"
        aria-label="Scroll to welcome section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream/80 hover:text-cream transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-mist-blue-light" />
        </motion.span>
      </motion.a>
    </section>
  );
}
