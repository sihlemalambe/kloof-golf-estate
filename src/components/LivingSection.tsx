"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, FileText, MapPin, ArrowUpRight } from "lucide-react";
import { PRECINCTS } from "@/data/estate";
import { Reveal } from "./Reveal";

export function LivingSection() {
  const [selectedId, setSelectedId] = useState(PRECINCTS[0].id);

  return (
    <section
      id="living"
      className="relative bg-cream-dark py-24 sm:py-28 lg:py-32 border-t border-cream-border"
    >
      <div className="max-w-[1340px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Residential Precincts */}
          <div className="lg:col-span-7">
            <Reveal direction="up">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.3em] text-estate-green mb-3">
                Estate Living
              </p>
              <h2 className="font-editorial text-[32px] sm:text-[42px] text-highveld-blue leading-[1.18]">
                Three Distinct Precincts, One Enduring Address
              </h2>
              <p className="text-[15px] leading-[1.82] text-ink-muted font-light mt-5 max-w-[600px]">
                Thoughtfully masterplanned to preserve natural sightlines and
                neighbourly privacy, every precinct follows cohesive Highveld
                architectural guidelines in cream stone, natural timber and
                muted slate blue.
              </p>
            </Reveal>

            <div className="mt-10 divide-y divide-cream-border border-y border-cream-border">
              {PRECINCTS.map((precinct, idx) => {
                const isSelected = precinct.id === selectedId;
                return (
                  <Reveal key={precinct.id} direction="up" delay={idx * 0.08}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(precinct.id)}
                      className={`w-full text-left py-7 px-4 -mx-4 transition-colors duration-300 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        isSelected ? "bg-cream/90" : "hover:bg-cream/50"
                      }`}
                    >
                      <div className="max-w-[520px]">
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mist-blue">
                            0{idx + 1} · {precinct.tag}
                          </span>
                        </div>
                        <h3 className="font-editorial text-[26px] text-highveld-blue mt-1.5">
                          {precinct.name}
                        </h3>
                        <p
                          className={`text-[14px] leading-relaxed text-ink-muted mt-2 transition-opacity ${
                            isSelected ? "opacity-100" : "opacity-80"
                          }`}
                        >
                          {precinct.summary}
                        </p>
                      </div>

                      <div className="sm:text-right shrink-0">
                        <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-estate-green">
                          {precinct.stands}
                        </p>
                        <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-highveld-blue mt-2 border-b border-highveld-blue/40 pb-0.5">
                          Enquire
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right Column: Highveld Blue Security & Governance Panel */}
          <Reveal direction="right" delay={0.12} className="lg:col-span-5">
            <div className="bg-highveld-blue text-cream p-8 sm:p-11 relative overflow-hidden shadow-[0_24px_54px_-22px_rgba(18,41,59,0.45)]">
              {/* Subtle geometric corner ring */}
              <div
                className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full border border-mist-blue/25"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-20 -left-16 w-56 h-56 rounded-full border border-estate-green-light/25"
                aria-hidden="true"
              />

              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-mist-blue-light">
                Peace of Mind
              </p>
              <h3 className="font-editorial text-[30px] leading-[1.2] mt-3">
                Security, Convenience &amp; Stewardship
              </h3>
              <div className="w-12 h-[1.5px] bg-mist-blue my-6" />

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-cream/10 border border-mist-blue/30 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-mist-blue-light" />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-semibold uppercase tracking-[0.16em]">
                      24/7 Biometric Security &amp; Medical
                    </h4>
                    <p className="text-[13.5px] text-cream/80 leading-relaxed mt-1.5">
                      Layered perimeter monitoring, license-plate recognition,
                      dedicated tactical patrols and on-site rapid medical
                      assistance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-cream/10 border border-mist-blue/30 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-mist-blue-light" />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-semibold uppercase tracking-[0.16em]">
                      Prime Centurion Connectivity
                    </h4>
                    <p className="text-[13.5px] text-cream/80 leading-relaxed mt-1.5">
                      Close to leading private schools, Netcare Unitas,
                      Gautrain Centurion Station, Irene Farm Villages and major
                      N1 / R21 corridors.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-cream/10 border border-mist-blue/30 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-mist-blue-light" />
                  </div>
                  <div>
                    <h4 className="text-[13px] font-semibold uppercase tracking-[0.16em]">
                      Homeowner Document Library
                    </h4>
                    <p className="text-[13.5px] text-cream/80 leading-relaxed mt-1.5">
                      Transparent estate governance with easy access to
                      architectural guidelines, HOA rules and contractor access
                      procedures.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-9 pt-6 border-t border-cream/20 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/living"
                  className="flex-1 text-center py-3.5 bg-cream text-highveld-blue text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-mist-blue-light transition-colors"
                >
                  Explore Precincts
                </Link>
                <Link
                  href="/contact"
                  className="flex-1 text-center py-3.5 border border-cream/45 text-cream text-[11px] font-medium uppercase tracking-[0.2em] hover:bg-estate-green hover:border-estate-green transition-colors"
                >
                  Book a Viewing
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
