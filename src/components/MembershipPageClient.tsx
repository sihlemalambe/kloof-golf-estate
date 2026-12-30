"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Info } from "lucide-react";
import {
  RESIDENTIAL_FEES,
  NON_RESIDENTIAL_FEES,
  MEMBERSHIP_TERMS,
} from "@/data/golfFees";
import { FeeAccordion } from "./FeeAccordion";
import { MembershipModal } from "./MembershipModal";
import { Reveal } from "./Reveal";

export function MembershipPageClient() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string | undefined>(undefined);

  const openModal = (tier?: string) => {
    setSelectedTier(tier);
    setModalOpen(true);
  };

  return (
    <>
      {/* Quick Jump Banner */}
      <section className="bg-cream-dark border-b border-cream-border py-6">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#residential"
              className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] bg-estate-green text-cream hover:bg-highveld-blue transition-colors"
            >
              Residential Membership
            </a>
            <a
              href="#non-residential"
              className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] bg-highveld-blue text-cream hover:bg-estate-green transition-colors"
            >
              Non-Residential Membership
            </a>
            <a
              href="#terms"
              className="px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] border border-cream-border text-highveld-blue hover:border-mist-blue transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
          <p className="text-[12px] text-ink-muted inline-flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-estate-green shrink-0" />
            All displayed figures are indicative 2027 rates (incl. VAT).
          </p>
        </div>
      </section>

      {/* RESIDENTIAL MEMBERSHIP */}
      <section
        id="residential"
        className="py-20 sm:py-24 bg-cream scroll-mt-[140px]"
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal direction="up" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-8">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.3em] text-estate-green mb-3">
                For Estate Homeowners
              </p>
              <h2 className="font-editorial text-[34px] sm:text-[44px] text-highveld-blue leading-[1.15]">
                Residential Membership
              </h2>
              <div className="w-12 h-[1.5px] bg-mist-blue my-5" />
              <p className="text-[15.5px] text-ink-muted leading-[1.82] font-light">
                As a resident of Kloof Golf Estate, you can take advantage of our
                exclusive residential membership packages. Our residential
                membership includes access for your spouse and children under 21,
                ensuring that your entire family can enjoy the benefits of being
                a part of our community.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => openModal("Residential Membership (Full 7-Day)")}
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-estate-green text-cream text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-highveld-blue transition-colors cursor-pointer"
              >
                Join Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.08}>
            <FeeAccordion
              sections={RESIDENTIAL_FEES}
              defaultOpenFirst={true}
              accent="green"
            />
          </Reveal>
        </div>
      </section>

      {/* NON-RESIDENTIAL MEMBERSHIP */}
      <section
        id="non-residential"
        className="py-20 sm:py-24 bg-cream-dark border-t border-cream-border scroll-mt-[140px]"
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal direction="up" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-8">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.3em] text-highveld-blue mb-3">
                For External Golfers &amp; Families
              </p>
              <h2 className="font-editorial text-[34px] sm:text-[44px] text-highveld-blue leading-[1.15]">
                Non-Residential Membership
              </h2>
              <div className="w-12 h-[1.5px] bg-estate-green my-5" />
              <p className="text-[15.5px] text-ink-muted leading-[1.82] font-light">
                If you don’t reside within Kloof Golf Estate, you can still enjoy
                our exceptional facilities and services by opting for one of our
                non-residential membership plans. We offer a range of options to
                cater to your specific interests and needs.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => openModal("Non-Residential Full (7-Day)")}
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-highveld-blue text-cream text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-estate-green transition-colors cursor-pointer"
              >
                Join Now <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.08}>
            <FeeAccordion
              sections={NON_RESIDENTIAL_FEES}
              defaultOpenFirst={true}
              accent="blue"
            />
          </Reveal>
        </div>
      </section>

      {/* Welcome Callout Band */}
      <section className="py-20 bg-highveld-blue text-cream">
        <div className="max-w-[960px] mx-auto px-6 text-center">
          <Reveal direction="up">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-mist-blue-light">
              Welcome to the Club
            </p>
            <h2 className="font-editorial text-[32px] sm:text-[42px] leading-[1.18] mt-3">
              We look forward to welcoming you to the Kloof Golf Club family!
            </h2>
            <p className="text-[15.5px] text-cream/85 leading-[1.85] font-light mt-5 max-w-[700px] mx-auto">
              At Kloof Golf Club, we strive to provide our members with an
              unparalleled experience, both on and off the course. Our membership
              plans are designed to offer flexibility, value, and access to our
              world-class facilities.
            </p>
            <button
              type="button"
              onClick={() => openModal("Residential Membership (Full 7-Day)")}
              className="mt-8 inline-flex items-center gap-2.5 px-9 py-4 bg-cream text-highveld-blue text-[11.5px] font-semibold uppercase tracking-[0.24em] hover:bg-mist-blue-light transition-colors cursor-pointer"
            >
              Join Now <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* TERMS & CONDITIONS */}
      <section
        id="terms"
        className="py-20 sm:py-24 bg-cream scroll-mt-[140px]"
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal direction="up" className="mb-12">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.3em] text-estate-green mb-2">
              Important Information
            </p>
            <h2 className="font-editorial text-[32px] sm:text-[40px] text-highveld-blue">
              Terms &amp; Conditions
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MEMBERSHIP_TERMS.map((term, idx) => (
              <Reveal
                key={term.title}
                direction="up"
                delay={idx * 0.06}
                className="p-8 bg-white border border-cream-border"
              >
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-highveld-blue pb-4 border-b border-cream-border">
                  {term.title}
                </h3>
                <ul className="mt-5 space-y-3 text-[14px] text-ink-muted leading-relaxed">
                  {term.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-estate-green shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MembershipModal
        key={selectedTier ?? "default"}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultTier={selectedTier}
      />
    </>
  );
}
