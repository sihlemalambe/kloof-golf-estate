import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Target, Coffee, ShieldCheck, BatteryCharging, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { GolfSubNav } from "@/components/GolfSubNav";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Facilities, Driving Range & Academy | Kloof Golf Estate",
  description:
    "Train at the Kloof Golf Academy and driving range pavilion, explore short-game practice greens, lithium cart fleet, halfway house and locker rooms.",
};

const COACHING_RATES = [
  { session: "Individual 45-Minute Lesson", pro: "PGA Teaching Pro", price: "R650" },
  { session: "Performance Assessment (90 Min)", pro: "Radar Launch + Video", price: "R1 250" },
  { session: "5-Lesson Development Pack", pro: "Structured Swing Plan", price: "R2 900" },
  { session: "Junior Development Clinic", pro: "Weekly Group Session", price: "R260" },
  { session: "9-Hole Playing Lesson", pro: "On-Course Strategy", price: "R1 450" },
];

const CLUB_FACILITIES = [
  {
    icon: Target,
    title: "Short-Game Sanctuary",
    desc: "Dedicated chipping green, wedge distance markers and deep silica bunkers mirroring on-course greens.",
  },
  {
    icon: BatteryCharging,
    title: "GPS Lithium Cart Fleet",
    desc: "Quiet, reliable carts fitted with distance displays, cooler boxes and sand bottles ready at bag drop.",
  },
  {
    icon: Coffee,
    title: "Halfway House & Veranda",
    desc: "Efficient grab-and-go breakfasts, hearty toasted lunches and cold refreshments between nines.",
  },
  {
    icon: ShieldCheck,
    title: "Locker Rooms & Bag Storage",
    desc: "Secure climate-aware locker rooms, towel service, shoe cleaning and private annual bag storage.",
  },
];

export default function FacilitiesPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Practice & Club Amenities"
          title="Driving Range, Academy & Facilities"
          subtitle="Architectural covered hitting bays, radar swing technology and attentive club amenities designed for focused improvement."
          image="/images/golf-academy.jpg"
          imageAlt="Driving range pavilion at Kloof Golf Estate"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Golf", href: "/golf" },
            { label: "Facilities & Academy" },
          ]}
        />
        <GolfSubNav />

        {/* Range & Academy Split */}
        <section className="py-20 sm:py-24 bg-cream">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden shadow-[0_24px_54px_-24px_rgba(26,58,82,0.38)]">
                <Image
                  src="/images/golf-academy.jpg"
                  alt="Covered hitting bays overlooking emerald range turf"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-estate-green">
                The Kloof Golf Academy
              </p>
              <h2 className="font-editorial text-[34px] sm:text-[42px] text-highveld-blue mt-2 leading-tight">
                Precision Coaching Beneath Wide Highveld Skies
              </h2>
              <div className="w-12 h-[1.5px] bg-mist-blue my-5" />
              <p className="text-[15px] text-ink-muted leading-[1.82] font-light">
                Featuring 14 covered cream-stone hitting bays, an elevated grass
                tee line, dedicated putting greens and two radar-equipped
                instruction studios, the Academy serves beginners, ambitious
                juniors and seasoned low-handicappers alike.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 bg-white border border-cream-border p-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-estate-green font-semibold">
                    Opening Hours
                  </p>
                  <p className="text-[14px] font-medium text-highveld-blue mt-1">
                    Daily · 06:00 – 18:30
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-estate-green font-semibold">
                    Range Buckets
                  </p>
                  <p className="text-[14px] font-medium text-highveld-blue mt-1">
                    R60 (50) · R110 (100)
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Coaching Pricing Table */}
        <section className="py-20 bg-cream-dark border-t border-cream-border">
          <div className="max-w-[1040px] mx-auto px-6 sm:px-10">
            <Reveal direction="up" className="text-center mb-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-estate-green">
                PGA Instruction
              </p>
              <h2 className="font-editorial text-[32px] sm:text-[40px] text-highveld-blue mt-2">
                Indicative Academy Coaching Rates
              </h2>
            </Reveal>

            <div className="bg-white border border-cream-border overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[520px]">
                <thead>
                  <tr className="bg-highveld-blue text-cream">
                    <th className="px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em]">
                      Programme
                    </th>
                    <th className="px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em]">
                      Format
                    </th>
                    <th className="px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-right">
                      Rate (incl. VAT)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-border">
                  {COACHING_RATES.map((row) => (
                    <tr key={row.session} className="hover:bg-estate-green-wash/40">
                      <td className="px-6 py-4 font-medium text-highveld-blue text-[14px]">
                        {row.session}
                      </td>
                      <td className="px-6 py-4 text-ink-muted text-[13.5px]">
                        {row.pro}
                      </td>
                      <td className="px-6 py-4 text-right font-semibold text-estate-green tabular-nums">
                        {row.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Club Facilities Grid */}
        <section className="py-20 sm:py-24 bg-cream">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CLUB_FACILITIES.map((fac, idx) => {
                const Icon = fac.icon;
                return (
                  <Reveal
                    key={fac.title}
                    direction="up"
                    delay={idx * 0.06}
                    className="p-7 bg-white border border-cream-border"
                  >
                    <div className="w-11 h-11 rounded-full bg-mist-blue-wash flex items-center justify-center text-estate-green mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-editorial text-[22px] text-highveld-blue">
                      {fac.title}
                    </h3>
                    <p className="text-[13.5px] text-ink-muted leading-relaxed mt-2">
                      {fac.desc}
                    </p>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-14 text-center">
              <Link
                href="/golf/pro-shop"
                className="inline-flex items-center gap-2 px-8 py-4 bg-highveld-blue text-cream text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-estate-green transition-colors"
              >
                Explore The Pro Shop <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
