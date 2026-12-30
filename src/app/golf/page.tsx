import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  Flag,
  Target,
  ShoppingBag,
  ShieldAlert,
  Award,
  Briefcase,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { GolfSubNav } from "@/components/GolfSubNav";
import { TeeTimeBooking } from "@/components/TeeTimeBooking";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";
import { GOLF_COURSES } from "@/data/estate";

export const metadata: Metadata = {
  title: "Golf | Kloof Golf Estate — Centurion, Gauteng",
  description:
    "Explore two 18-hole championship courses, the PGA Golf Academy, Pro Shop, Membership rates, tee-time bookings and corporate golf days at Kloof Golf Estate.",
};

const GOLF_DIRECTORY = [
  {
    icon: Flag,
    title: "Championship Courses",
    desc: "Discover The Escarpment and The Valley — two distinct par-72 bentgrass layouts.",
    href: "/golf/courses",
    cta: "Explore Courses",
  },
  {
    icon: Target,
    title: "Driving Range & Academy",
    desc: "Covered cream-stone bays, radar launch studios and PGA-qualified coaching.",
    href: "/golf/facilities",
    cta: "View Facilities",
  },
  {
    icon: ShoppingBag,
    title: "The Pro Shop",
    desc: "Curated apparel, custom club fitting, rentals, regripping and gift vouchers.",
    href: "/golf/pro-shop",
    cta: "Visit Pro Shop",
  },
  {
    icon: ShieldAlert,
    title: "Golf & Etiquette",
    desc: "Pace of play standards, dress code guidelines, cart rules and course care.",
    href: "/golf/etiquette",
    cta: "Read Guidelines",
  },
  {
    icon: Award,
    title: "Membership & Fees",
    desc: "Residential, non-residential, prepaid golf options, carts and green fees.",
    href: "/golf/membership",
    cta: "View Rates",
  },
  {
    icon: Briefcase,
    title: "Book Your Golf Day",
    desc: "Tailored corporate tournaments, charity days and private clubhouse hospitality.",
    href: "/golf/golf-days",
    cta: "Plan an Event",
  },
];

export default function GolfPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Kloof Golf Club · Centurion"
          title="Championship Golf in the Heart of the Highveld"
          subtitle="Two sculpted 18-hole layouts, a PGA performance academy, refined club facilities and welcoming membership pathways."
          image="/images/golf-course.jpg"
          imageAlt="Championship fairway and lake at Kloof Golf Estate"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Golf" }]}
        />

        <GolfSubNav />

        {/* Overview & Directory Grid */}
        <section className="py-20 sm:py-24 bg-cream">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
            <Reveal direction="up" className="max-w-[740px] mx-auto text-center mb-16">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.3em] text-estate-green mb-3">
                36 Holes of Championship Play
              </p>
              <h2 className="font-editorial text-[34px] sm:text-[44px] text-highveld-blue leading-[1.15]">
                Every Aspect of the Game, Thoughtfully Crafted
              </h2>
              <p className="text-[15.5px] text-ink-muted leading-[1.82] mt-4 font-light">
                Whether you are an estate homeowner playing an early morning nine,
                a visiting four-ball chasing weekend birds, or a corporate host
                curating a full shotgun event, Kloof Golf Club pairs tranquil
                dolomite-ridge scenery with attentive service.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {GOLF_DIRECTORY.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} direction="up" delay={idx * 0.05}>
                    <Link
                      href={item.href}
                      className="group flex flex-col justify-between h-full p-8 bg-white border border-cream-border hover:border-estate-green transition-all duration-300 shadow-[0_14px_34px_-24px_rgba(26,58,82,0.28)]"
                    >
                      <div>
                        <div className="w-11 h-11 rounded-full bg-mist-blue-wash border border-mist-blue/40 flex items-center justify-center text-estate-green group-hover:bg-estate-green group-hover:text-cream transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-editorial text-[25px] text-highveld-blue mt-5 group-hover:text-estate-green transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-[14px] text-ink-muted leading-relaxed mt-2.5">
                          {item.desc}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-highveld-blue group-hover:text-estate-green mt-7">
                        {item.cta}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Two Courses Preview */}
        <section className="py-20 sm:py-24 bg-cream-dark border-t border-cream-border">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.3em] text-estate-green mb-2">
                  Our Layouts
                </p>
                <h2 className="font-editorial text-[32px] sm:text-[42px] text-highveld-blue leading-[1.15]">
                  Two Distinct Championship Courses
                </h2>
              </div>
              <Link
                href="/golf/courses"
                className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.2em] text-estate-green border-b border-estate-green pb-1 self-start md:self-auto"
              >
                Compare Both Courses <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {GOLF_COURSES.map((course, idx) => (
                <Reveal key={course.id} direction="up" delay={idx * 0.1}>
                  <Link
                    href="/golf/courses"
                    className="group block bg-cream border border-cream-border overflow-hidden hover:border-mist-blue transition-colors"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={course.image}
                        alt={course.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-8">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-mist-blue">
                        {course.subtitle}
                      </p>
                      <h3 className="font-editorial text-[30px] text-highveld-blue mt-1.5 group-hover:text-estate-green transition-colors">
                        {course.name}
                      </h3>
                      <p className="text-[14.5px] text-ink-muted leading-relaxed mt-3">
                        {course.description}
                      </p>
                      <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-cream-border text-center">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-estate-green font-semibold">
                            Par
                          </p>
                          <p className="font-editorial text-[22px] text-highveld-blue">
                            {course.par}
                          </p>
                        </div>
                        <div className="border-x border-cream-border">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-estate-green font-semibold">
                            Length
                          </p>
                          <p className="font-editorial text-[22px] text-highveld-blue">
                            {course.length}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-estate-green font-semibold">
                            Rating
                          </p>
                          <p className="font-editorial text-[22px] text-highveld-blue">
                            {course.rating}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Tee Time Booking */}
        <TeeTimeBooking />

        {/* Membership Banner CTA */}
        <section className="py-20 bg-cream border-t border-cream-border">
          <div className="max-w-[1040px] mx-auto px-6 text-center">
            <Reveal direction="up">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-estate-green">
                2027 Season Open
              </p>
              <h2 className="font-editorial text-[34px] sm:text-[42px] text-highveld-blue mt-3">
                Residential &amp; Non-Residential Membership
              </h2>
              <p className="text-[15.5px] text-ink-muted leading-[1.8] mt-4 max-w-[680px] mx-auto font-light">
                Explore full annual subscriptions, prepaid golf packages, senior
                options, cart hire, and green fee rates across The Escarpment
                and The Valley.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/golf/membership"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-estate-green text-cream text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-highveld-blue transition-colors"
                >
                  View Membership &amp; Fees <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/golf/golf-days"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-highveld-blue text-highveld-blue text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-highveld-blue hover:text-cream transition-colors"
                >
                  Corporate Golf Days
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
