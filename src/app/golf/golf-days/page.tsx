import React from "react";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { GolfSubNav } from "@/components/GolfSubNav";
import { GolfDayForm } from "@/components/GolfDayForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Book Your Golf Day | Kloof Golf Estate",
  description:
    "Host an unforgettable corporate or charity golf day at Kloof Golf Estate in Centurion with full hospitality, branding and event coordination.",
};

const PACKAGES = [
  {
    name: "Classic Two-Tee Start",
    price: "R1 290",
    unit: "per player (incl. VAT)",
    ideal: "Ideal for 36 – 72 players",
    features: [
      "18 holes on The Escarpment or The Valley",
      "Shared GPS lithium golf cart",
      "Coffee & pastry registration table",
      "Halfway house lunch voucher",
      "Scoring desk & prize-giving terrace setup",
    ],
  },
  {
    name: "Executive Corporate Day",
    price: "R1 690",
    unit: "per player (incl. VAT)",
    ideal: "Our most popular package · 60 – 120 players",
    featured: true,
    features: [
      "Choice of full championship layout",
      "Shared GPS lithium golf cart & welcome gift pack",
      "Warm-up range balls at the Academy pavilion",
      "Plated halfway lunch & evening braai or dinner buffet",
      "Hole branding setup & dedicated event coordinator",
      "Live digital leaderboard & prize table",
    ],
  },
  {
    name: "Premier Shotgun Showcase",
    price: "R2 150",
    unit: "per player (incl. VAT)",
    ideal: "Exclusive full-field · 100 – 144 players",
    features: [
      "Exclusive shotgun start across 18 championship holes",
      "Fleet staging with custom player bag tags",
      "Gourmet breakfast, halfway & three-course gala dinner",
      "On-course beverage cart & activation lounges",
      "Complete brand takeover around clubhouse veranda",
    ],
  },
];

export default function GolfDaysPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Corporate & Charity Events"
          title="Book Your Golf Day"
          subtitle="Seamless tournament planning, curated clubhouse hospitality and unforgettable Centurion views for clients, teams and charity fundraisers."
          image="/images/golf-course.jpg"
          imageAlt="Championship golf course ready for a corporate golf day"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Golf", href: "/golf" },
            { label: "Book Your Golf Day" },
          ]}
        />
        <GolfSubNav />

        <section className="py-20 sm:py-24 bg-cream">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
            <Reveal direction="up" className="max-w-[700px] mx-auto text-center mb-14">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.28em] text-estate-green">
                Tailored Packages · 2027 Season
              </p>
              <h2 className="font-editorial text-[34px] sm:text-[44px] text-highveld-blue mt-2">
                Exceptional Corporate Golf Experiences
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch mb-20">
              {PACKAGES.map((pkg, idx) => (
                <Reveal key={pkg.name} direction="up" delay={idx * 0.08}>
                  <div
                    className={`h-full flex flex-col p-8 sm:p-9 border ${
                      pkg.featured
                        ? "bg-highveld-blue text-cream border-highveld-blue shadow-[0_24px_54px_-22px_rgba(26,58,82,0.45)]"
                        : "bg-white text-ink border-cream-border"
                    }`}
                  >
                    <p
                      className={`text-[10.5px] font-semibold uppercase tracking-[0.22em] ${
                        pkg.featured ? "text-mist-blue-light" : "text-estate-green"
                      }`}
                    >
                      {pkg.ideal}
                    </p>
                    <h3
                      className={`font-editorial text-[28px] mt-2 ${
                        pkg.featured ? "text-cream" : "text-highveld-blue"
                      }`}
                    >
                      {pkg.name}
                    </h3>
                    <div className="mt-5 pb-6 border-b border-current/15">
                      <span className="font-editorial text-[42px] leading-none">
                        {pkg.price}
                      </span>
                      <span
                        className={`block text-[12px] mt-1.5 ${
                          pkg.featured ? "text-cream/75" : "text-ink-muted"
                        }`}
                      >
                        {pkg.unit}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3 flex-1">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-[13.5px] leading-relaxed ${
                            pkg.featured ? "text-cream/90" : "text-ink-muted"
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              pkg.featured ? "text-mist-blue-light" : "text-estate-green"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="max-w-[820px] mx-auto">
              <GolfDayForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
