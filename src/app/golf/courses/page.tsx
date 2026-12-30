import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { GolfSubNav } from "@/components/GolfSubNav";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";
import { GOLF_COURSES } from "@/data/estate";

export const metadata: Metadata = {
  title: "Courses | Kloof Golf Estate — Centurion, Gauteng",
  description:
    "Discover The Escarpment and The Valley championship 18-hole golf courses at Kloof Golf Estate.",
};

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Two Championship Layouts"
          title="Our Golf Courses"
          subtitle="Thirty-six holes framed by indigenous Highveld acacias, dolomite ridgelines and tranquil valley dams."
          image="/images/hero-estate.jpg"
          imageAlt="Aerial view of Kloof Golf Estate courses"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Golf", href: "/golf" },
            { label: "Courses" },
          ]}
        />
        <GolfSubNav />

        <section className="py-20 sm:py-24 bg-cream">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 space-y-24">
            {GOLF_COURSES.map((course, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={course.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                  <Reveal
                    direction={reversed ? "right" : "left"}
                    className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden shadow-[0_24px_54px_-24px_rgba(26,58,82,0.38)]">
                      <Image
                        src={course.image}
                        alt={course.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover"
                      />
                    </div>
                  </Reveal>

                  <Reveal
                    direction={reversed ? "left" : "right"}
                    className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-mist-blue">
                      0{idx + 1} · {course.subtitle}
                    </p>
                    <h2 className="font-editorial text-[34px] sm:text-[42px] text-highveld-blue mt-2 leading-tight">
                      {course.name}
                    </h2>
                    <div className="w-12 h-[1.5px] bg-estate-green my-5" />
                    <p className="text-[15px] text-ink-muted leading-[1.82] font-light">
                      {course.description}
                    </p>

                    <div className="grid grid-cols-4 gap-3 my-7 py-5 border-y border-cream-border text-center">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-estate-green font-semibold">
                          Par
                        </p>
                        <p className="font-editorial text-[22px] text-highveld-blue mt-1">
                          {course.par}
                        </p>
                      </div>
                      <div className="border-l border-cream-border">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-estate-green font-semibold">
                          Length
                        </p>
                        <p className="font-editorial text-[20px] text-highveld-blue mt-1">
                          {course.length}
                        </p>
                      </div>
                      <div className="border-l border-cream-border">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-estate-green font-semibold">
                          Rating
                        </p>
                        <p className="font-editorial text-[22px] text-highveld-blue mt-1">
                          {course.rating}
                        </p>
                      </div>
                      <div className="border-l border-cream-border">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-estate-green font-semibold">
                          Slope
                        </p>
                        <p className="font-editorial text-[22px] text-highveld-blue mt-1">
                          {course.slope}
                        </p>
                      </div>
                    </div>

                    <p className="text-[12.5px] bg-mist-blue-wash border-l-2 border-highveld-blue px-4 py-3 text-highveld-blue mb-6">
                      <span className="font-semibold uppercase tracking-[0.14em] text-[10.5px] block mb-0.5 text-estate-green">
                        Signature Hole
                      </span>
                      {course.signatureHole}
                    </p>

                    <ul className="space-y-2.5 mb-8">
                      {course.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[14px] text-ink-muted"
                        >
                          <Check className="w-4 h-4 text-estate-green shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/golf#book-a-round"
                      className="inline-flex items-center gap-2 px-7 py-3.5 bg-estate-green text-cream text-[11.5px] font-semibold uppercase tracking-[0.2em] hover:bg-highveld-blue transition-colors"
                    >
                      Book a Tee Time <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </section>

        {/* Course Maintenance & Green Fees Quick Strip */}
        <section className="py-16 bg-highveld-blue text-cream">
          <div className="max-w-[1240px] mx-auto px-6 sm:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-mist-blue-light">
                Course Condition &amp; Rates
              </p>
              <h3 className="font-editorial text-[28px] sm:text-[34px] mt-1">
                Compare Member &amp; Visitor Green Fees
              </h3>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/golf/membership"
                className="px-7 py-3.5 bg-cream text-highveld-blue text-[11.5px] font-semibold uppercase tracking-[0.2em] hover:bg-mist-blue-light transition-colors"
              >
                Green Fee Rates
              </Link>
              <Link
                href="/golf/etiquette"
                className="px-7 py-3.5 border border-cream/55 text-cream text-[11.5px] font-medium uppercase tracking-[0.2em] hover:bg-estate-green hover:border-estate-green transition-colors"
              >
                Course Etiquette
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
