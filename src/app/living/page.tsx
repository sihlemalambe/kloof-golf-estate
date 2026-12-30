import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, FileText, Home, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";
import { PRECINCTS } from "@/data/estate";

export const metadata: Metadata = {
  title: "Living & Precincts | Kloof Golf Estate",
  description:
    "Explore The Ridge Residences, The Dam Villas and Fairway Terraces, alongside 24/7 estate security and homeowner governance guidelines.",
};

const GOVERNANCE_DOCS = [
  { title: "Architectural & Design Guidelines", meta: "Edition 2027 · Cream, Stone & Slate" },
  { title: "HOA Conduct & Estate Rules", meta: "Resident & Tenant Compliance" },
  { title: "Contractor Access & Building Hours", meta: "Security Gate Registration" },
  { title: "Environmental & Landscaping Policy", meta: "Indigenous Highveld Plant List" },
];

export default function LivingPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Residential Sanctuary"
          title="Estate Living"
          subtitle="Three distinct precincts designed for quiet privacy, architectural harmony and seamless indoor-outdoor Highveld living."
          image="/images/hero-estate.jpg"
          imageAlt="Contemporary homes tucked along the ridges of Kloof Golf Estate"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Living" }]}
        />

        <section className="py-20 sm:py-24 bg-cream">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
            <Reveal direction="up" className="max-w-[700px] mb-14">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.28em] text-estate-green">
                Our Precincts
              </p>
              <h2 className="font-editorial text-[34px] sm:text-[42px] text-highveld-blue mt-2">
                Three Distinct Neighbourhoods
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {PRECINCTS.map((p, idx) => (
                <Reveal
                  key={p.id}
                  direction="up"
                  delay={idx * 0.08}
                  className="p-8 bg-white border border-cream-border flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-full bg-mist-blue-wash flex items-center justify-center text-estate-green mb-5">
                      <Home className="w-5 h-5" />
                    </div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-mist-blue">
                      0{idx + 1} · {p.tag}
                    </p>
                    <h3 className="font-editorial text-[26px] text-highveld-blue mt-1.5">
                      {p.name}
                    </h3>
                    <p className="text-[14px] text-ink-muted leading-relaxed mt-3">
                      {p.summary}
                    </p>
                  </div>
                  <div className="mt-7 pt-5 border-t border-cream-border flex items-center justify-between">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-estate-green">
                      {p.stands}
                    </span>
                    <Link
                      href="/contact"
                      className="text-[11px] font-semibold uppercase tracking-[0.18em] text-highveld-blue hover:text-estate-green inline-flex items-center gap-1"
                    >
                      Enquire <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="security"
          className="py-20 bg-highveld-blue text-cream scroll-mt-[100px]"
        >
          <div className="max-w-[1240px] mx-auto px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-mist-blue-light text-[11px] font-semibold uppercase tracking-[0.26em] mb-3">
                <ShieldCheck className="w-4 h-4" /> 24/7 Protection
              </div>
              <h2 className="font-editorial text-[34px] sm:text-[42px] leading-tight">
                Layered Security &amp; On-Site Medical Assistance
              </h2>
              <p className="text-[15px] text-cream/82 leading-[1.82] font-light mt-4 max-w-[680px]">
                Biometric resident access, license-plate recognition visitor
                lanes, thermal perimeter monitoring, roving response teams and
                rapid-dispatch medical support ensure complete peace of mind for
                every family on the estate.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/golf/membership"
                className="inline-flex items-center gap-2 px-7 py-4 bg-cream text-highveld-blue text-[11.5px] font-semibold uppercase tracking-[0.2em] hover:bg-mist-blue-light transition-colors"
              >
                Resident Club Benefits <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <section
          id="governance"
          className="py-20 sm:py-24 bg-cream-dark border-t border-cream-border scroll-mt-[100px]"
        >
          <div className="max-w-[1240px] mx-auto px-6 sm:px-10">
            <Reveal direction="up" className="mb-10">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.28em] text-estate-green">
                Documentation Library
              </p>
              <h2 className="font-editorial text-[32px] sm:text-[40px] text-highveld-blue mt-2">
                Homeowner Governance &amp; Guidelines
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {GOVERNANCE_DOCS.map((doc) => (
                <div
                  key={doc.title}
                  className="p-6 bg-white border border-cream-border flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-full bg-mist-blue-wash flex items-center justify-center text-estate-green">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-[15px] text-highveld-blue">
                        {doc.title}
                      </h3>
                      <p className="text-[12.5px] text-ink-muted mt-0.5">
                        {doc.meta}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-estate-green hover:text-highveld-blue shrink-0"
                  >
                    Request
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
