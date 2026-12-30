"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LIFESTYLE_SLIDES } from "@/data/estate";
import { Reveal } from "./Reveal";

export function LifestyleSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setIndex((prev) => (prev + 1) % LIFESTYLE_SLIDES.length),
    []
  );
  const prev = useCallback(
    () =>
      setIndex(
        (prev) => (prev - 1 + LIFESTYLE_SLIDES.length) % LIFESTYLE_SLIDES.length
      ),
    []
  );

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, [paused, next]);

  const active = LIFESTYLE_SLIDES[index];
  const nextPreview = LIFESTYLE_SLIDES[(index + 1) % LIFESTYLE_SLIDES.length];

  return (
    <section
      id="lifestyle"
      className="relative bg-cream py-24 sm:py-28 lg:py-32 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Heading Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <Reveal direction="up" className="max-w-[660px]">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.3em] text-estate-green mb-3">
              Live, Play &amp; Belong
            </p>
            <h2 className="font-editorial text-[32px] sm:text-[42px] lg:text-[46px] text-highveld-blue leading-[1.16]">
              A Life of Leisure, Wellness &amp; Discovery
            </h2>
          </Reveal>

          {/* Controls */}
          <Reveal direction="up" delay={0.1} className="flex items-center gap-3">
            <span className="text-[12px] tracking-[0.22em] text-ink-muted mr-2 tabular-nums">
              0{index + 1} / 0{LIFESTYLE_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous lifestyle experience"
              className="w-11 h-11 rounded-full border border-highveld-blue/30 text-highveld-blue hover:bg-highveld-blue hover:text-cream hover:border-highveld-blue flex items-center justify-center transition-all duration-300 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next lifestyle experience"
              className="w-11 h-11 rounded-full border border-highveld-blue/30 text-highveld-blue hover:bg-estate-green hover:text-cream hover:border-estate-green flex items-center justify-center transition-all duration-300 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-4 mb-6">
          {LIFESTYLE_SLIDES.map((slide, idx) => {
            const isActive = idx === index;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={`shrink-0 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-estate-green border-estate-green text-cream"
                    : "bg-transparent border-cream-border text-ink-muted hover:border-mist-blue hover:text-highveld-blue"
                }`}
              >
                {slide.category}
              </button>
            );
          })}
        </div>

        {/* Interactive Carousel Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Primary Feature Card */}
          <div className="lg:col-span-9 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] overflow-hidden bg-highveld-blue-dark shadow-[0_28px_60px_-28px_rgba(26,58,82,0.42)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0.25, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25, scale: 0.98 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 72vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-highveld-blue-dark/90 via-highveld-blue-dark/25 to-transparent" />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${active.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-12 text-cream max-w-[660px]"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-mist-blue-light">
                  {active.category}
                </p>
                <h3 className="font-editorial text-[26px] sm:text-[36px] leading-[1.18] mt-2">
                  {active.title}
                </h3>
                <p className="text-[13.5px] sm:text-[15px] text-cream/88 leading-relaxed mt-3 hidden sm:block">
                  {active.description}
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-mist-blue-light mt-4 pt-3 border-t border-cream/25 inline-block">
                  {active.meta}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Side Next-Slide Preview Card */}
          <button
            type="button"
            onClick={next}
            aria-label={`View next: ${nextPreview.title}`}
            className="hidden lg:flex lg:col-span-3 flex-col justify-between bg-mist-blue-wash border border-cream-border text-left group overflow-hidden cursor-pointer hover:border-mist-blue transition-colors"
          >
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <Image
                src={nextPreview.image}
                alt={nextPreview.imageAlt}
                fill
                sizes="300px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-highveld-blue-dark/20 group-hover:bg-highveld-blue-dark/10 transition-colors" />
            </div>

            <div className="p-6 flex flex-col flex-1 justify-between">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-estate-green">
                  Up Next
                </p>
                <h4 className="font-editorial text-[23px] text-highveld-blue leading-snug mt-2">
                  {nextPreview.title}
                </h4>
                <p className="text-[13px] text-ink-muted leading-relaxed mt-3 line-clamp-3">
                  {nextPreview.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-highveld-blue group-hover:text-estate-green mt-6">
                View Slide
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </button>
        </div>

        {/* Progress Bar Indicators */}
        <div className="mt-6 flex items-center gap-2">
          {LIFESTYLE_SLIDES.map((slide, idx) => (
            <button
              key={`dot-${slide.id}`}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Go to ${slide.title}`}
              className="h-[3px] flex-1 bg-cream-border overflow-hidden cursor-pointer"
            >
              <span
                className={`block h-full transition-all duration-500 ${
                  idx === index
                    ? "w-full bg-estate-green"
                    : idx < index
                    ? "w-full bg-mist-blue/70"
                    : "w-0 bg-transparent"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
