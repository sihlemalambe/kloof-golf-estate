"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GOLF_TABS } from "@/data/estate";
import { Reveal } from "./Reveal";

export function GolfSection() {
  const [activeId, setActiveId] = useState(GOLF_TABS[0].id);
  const current = GOLF_TABS.find((t) => t.id === activeId) || GOLF_TABS[0];

  return (
    <section
      id="golf"
      className="relative bg-cream-dark py-24 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Decorative vertical subtle accent line */}
      <div
        className="hidden lg:block absolute top-0 bottom-0 left-[6%] w-[1px] bg-mist-blue/25 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1340px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 sm:mb-14">
          <Reveal direction="left" className="max-w-[680px]">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.3em] text-estate-green mb-3">
              The Golf Experience
            </p>
            <h2 className="font-editorial text-[32px] sm:text-[42px] lg:text-[46px] text-highveld-blue leading-[1.16]">
              Championship Golf Shaped by the Centurion Kloof
            </h2>
          </Reveal>

          {/* Editorial Switcher Tabs */}
          <Reveal direction="right" className="flex items-center gap-2 border-b border-cream-border pb-1 self-start lg:self-end">
            {GOLF_TABS.map((tab) => {
              const active = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`relative px-4 sm:px-5 py-3 text-[11.5px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                    active
                      ? "text-highveld-blue"
                      : "text-ink-muted hover:text-estate-green"
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="golf-tab-indicator"
                      className="absolute bottom-[-5px] left-0 right-0 h-[2px] bg-estate-green"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </Reveal>
        </div>

        {/* Active Split Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Image Column */}
            <div className="lg:col-span-7 relative">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-highveld-blue-dark shadow-[0_24px_60px_-24px_rgba(26,58,82,0.35)]">
                <Image
                  src={current.image}
                  alt={current.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              {/* Offset editorial border accent */}
              <div
                className="hidden sm:block absolute -bottom-4 -right-4 w-36 h-36 border-r border-b border-mist-blue pointer-events-none"
                aria-hidden="true"
              />
            </div>

            {/* Copy & Stats Column */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-mist-blue mb-3">
                {current.eyebrow}
              </p>
              <h3 className="font-editorial text-[28px] sm:text-[33px] text-highveld-blue leading-[1.24]">
                {current.title}
              </h3>
              <div className="w-12 h-[1.5px] bg-estate-green my-5" />
              <p className="text-[15px] leading-[1.82] text-ink-muted font-light">
                {current.description}
              </p>

              {/* Spec Grid */}
              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-cream-border pt-6">
                {current.highlights.map((item) => (
                  <div key={item.label}>
                    <p className="text-[10.5px] uppercase tracking-[0.22em] text-estate-green font-semibold">
                      {item.label}
                    </p>
                    <p className="text-[14px] font-medium text-highveld-blue mt-1">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  href="/golf#book-a-round"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-highveld-blue text-cream text-[11.5px] font-medium uppercase tracking-[0.2em] hover:bg-estate-green transition-colors duration-300"
                >
                  Reserve a Tee Time
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/golf/membership"
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-medium uppercase tracking-[0.2em] text-estate-green border-b border-estate-green/60 pb-1 hover:text-highveld-blue hover:border-highveld-blue transition-colors"
                >
                  Golf Membership
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
