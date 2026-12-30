"use client";

import React from "react";
import { ESTATE_STATS } from "@/data/estate";
import { Reveal } from "./Reveal";

export function WelcomeSection() {
  return (
    <section
      id="welcome"
      className="relative bg-cream py-24 sm:py-28 lg:py-32 border-b border-cream-border"
    >
      {/* Subtle botanical wash along top edge */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-mist-blue-wash/70 to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-[1240px] mx-auto px-6 sm:px-10">
        <div className="max-w-[780px] mx-auto text-center">
          <Reveal direction="up">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.3em] text-estate-green mb-4">
              Welcome to Kloof Golf Estate
            </p>
            <h2 className="font-editorial text-[34px] sm:text-[42px] lg:text-[48px] text-highveld-blue leading-[1.18]">
              Where Nature Meets Refined Living
            </h2>
            <div className="flex items-center justify-center gap-3 my-7">
              <span className="h-[1px] w-10 bg-mist-blue" />
              <span className="w-1.5 h-1.5 rotate-45 bg-estate-green" />
              <span className="h-[1px] w-10 bg-mist-blue" />
            </div>
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.85] text-ink-muted font-light">
              Set along the sheltered dolomite ridges of Centurion, Kloof Golf
              Estate brings together championship golf, generous contemporary
              architecture and protected Highveld wilderness. Residents wake to
              mist drifting across tranquil dams, mature acacia canopies and
              effortless access to Pretoria, Midrand, the Gautrain and OR Tambo
              International Airport.
            </p>
          </Reveal>
        </div>

        {/* Architectural Metric Strip */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 border-y border-cream-border bg-white/70">
          {ESTATE_STATS.map((stat, idx) => (
            <Reveal
              key={stat.label}
              direction="up"
              delay={idx * 0.08}
              className={`px-6 py-9 sm:py-11 text-center ${
                idx % 2 === 1 ? "border-l border-cream-border" : ""
              } ${idx >= 2 ? "border-t lg:border-t-0 lg:border-l border-cream-border" : ""}`}
            >
              <p className="font-editorial text-[34px] sm:text-[42px] text-estate-green leading-none">
                {stat.value}
              </p>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-highveld-blue mt-3.5">
                {stat.label}
              </p>
              <p className="text-[12.5px] text-ink-muted mt-1.5">{stat.sub}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
