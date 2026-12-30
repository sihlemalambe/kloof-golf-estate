import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ShoppingBag, Wrench, Gift, Clock, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { GolfSubNav } from "@/components/GolfSubNav";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "The Pro Shop | Kloof Golf Estate",
  description:
    "Curated golf apparel, custom club fitting, regripping, club hire and vouchers at Kloof Golf Estate’s Pro Shop in Centurion.",
};

const SERVICES = [
  {
    icon: ShoppingBag,
    title: "Apparel & Footwear",
    desc: "Tailored technical golfwear, estate-crested knitwear, sun protection hats and tour-grade shoes.",
    price: "Member 10% benefit",
  },
  {
    icon: Wrench,
    title: "Custom Fitting & Repairs",
    desc: "Launch-monitor shaft fitting, lie/loft adjustments, same-day regripping and spike replacement.",
    price: "Fitting from R450",
  },
  {
    icon: Clock,
    title: "Equipment & Cart Hire",
    desc: "Premium men’s, ladies’ and left-handed rental sets alongside GPS lithium carts and pull trolleys.",
    price: "Club set R490 / round",
  },
  {
    icon: Gift,
    title: "Gift Vouchers & Prizes",
    desc: "Digital vouchers for green fees, academy sessions, retail credit and corporate prize tables.",
    price: "Tailored values",
  },
];

export default function ProShopPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Retail & Tee-Time Desk"
          title="The Pro Shop"
          subtitle="Equipment, tailored estate apparel, club repairs and warm hospitality right beside the first tee."
          image="/images/golf-academy.jpg"
          imageAlt="Golf pavilion and Pro Shop approach at Kloof Golf Estate"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Golf", href: "/golf" },
            { label: "The Pro Shop" },
          ]}
        />
        <GolfSubNav />

        <section className="py-20 sm:py-24 bg-cream">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
              <Reveal direction="left" className="lg:col-span-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-estate-green">
                  Equipped for Every Round
                </p>
                <h2 className="font-editorial text-[34px] sm:text-[42px] text-highveld-blue mt-2 leading-tight">
                  Expert Advice Meets Curated Club Style
                </h2>
                <div className="w-12 h-[1.5px] bg-mist-blue my-5" />
                <p className="text-[15px] text-ink-muted leading-[1.82] font-light">
                  Serving as your check-in point for both The Escarpment and
                  The Valley, our Pro Shop stocks trusted global hardware and
                  apparel alongside bespoke Kloof Golf Estate crested pieces.
                  Whether you need a last-minute sleeve of balls or a full
                  radar-backed custom bag fitting, our PGA team is here to help.
                </p>
                <div className="mt-7 p-6 bg-white border border-cream-border grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-estate-green font-semibold">
                      Summer Hours
                    </p>
                    <p className="text-[14px] font-medium text-highveld-blue mt-1">
                      05:45 – 18:30 Daily
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-estate-green font-semibold">
                      Direct Desk
                    </p>
                    <p className="text-[14px] font-medium text-highveld-blue mt-1">
                      +27 (0)12 000 0010
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal direction="right" className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden shadow-[0_24px_54px_-24px_rgba(26,58,82,0.38)]">
                  <Image
                    src="/images/community-dusk.jpg"
                    alt="Clubhouse sandstone veranda near Pro Shop at dusk"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((svc, idx) => {
                const Icon = svc.icon;
                return (
                  <Reveal
                    key={svc.title}
                    direction="up"
                    delay={idx * 0.06}
                    className="p-7 bg-white border border-cream-border flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-11 h-11 rounded-full bg-mist-blue-wash flex items-center justify-center text-estate-green mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-editorial text-[23px] text-highveld-blue">
                        {svc.title}
                      </h3>
                      <p className="text-[13.5px] text-ink-muted leading-relaxed mt-2">
                        {svc.desc}
                      </p>
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-estate-green mt-5 pt-4 border-t border-cream-border">
                      {svc.price}
                    </p>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-14 text-center">
              <Link
                href="/golf#book-a-round"
                className="inline-flex items-center gap-2 px-8 py-4 bg-estate-green text-cream text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-highveld-blue transition-colors"
              >
                Book a Round &amp; Rental Set <ArrowRight className="w-4 h-4" />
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
