import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Trees, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us | Kloof Golf Estate — Centurion, Gauteng",
  description:
    "Discover the story, conservation ethos and prime Centurion location of Kloof Golf Estate.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Our Story & Sanctuary"
          title="Rooted in the Centurion Kloof"
          subtitle="A low-density residential golf estate shaped by respect for natural Highveld ridges, enduring architecture and neighbourly calm."
          image="/images/hero-estate.jpg"
          imageAlt="Aerial view of Kloof Golf Estate in Centurion"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        />

        <section className="py-20 sm:py-24 bg-cream">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.28em] text-estate-green">
                Our Heritage
              </p>
              <h2 className="font-editorial text-[34px] sm:text-[42px] text-highveld-blue mt-2 leading-tight">
                A Private Valley Sanctuary Built for Generations
              </h2>
              <div className="w-12 h-[1.5px] bg-mist-blue my-5" />
              <p className="text-[15.5px] text-ink-muted leading-[1.85] font-light">
                Conceived around the natural contours of a sheltered dolomite
                kloof, Kloof Golf Estate balances championship golf and
                contemporary family homes with more than 220 hectares of open
                grassland, rocky escarpments and calm water features.
              </p>
              <p className="text-[15.5px] text-ink-muted leading-[1.85] font-light mt-4">
                Thoughtful architectural guidelines ensure cream stone, natural
                timber and muted slate-blue roofs sit quietly within the
                landscape — allowing sunrise mist, birdlife and golden Highveld
                evenings to remain the centrepiece of daily life.
              </p>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden shadow-[0_24px_54px_-24px_rgba(26,58,82,0.36)]">
                <Image
                  src="/images/community-dusk.jpg"
                  alt="Clubhouse veranda overlooking the lake at twilight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="conservation"
          className="py-20 sm:py-24 bg-cream-dark border-t border-cream-border scroll-mt-[100px]"
        >
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                icon: Trees,
                title: "Indigenous Conservation",
                desc: "Protected acacia groves, reed-lined dams and rehabilitated Highveld grasslands sustain rich local birdlife and natural stormwater filtration.",
              },
              {
                icon: ShieldCheck,
                title: "Stewardship & Governance",
                desc: "An engaged homeowners’ association protects architectural harmony, environmental integrity, dark-sky lighting and long-term property value.",
              },
              {
                icon: MapPin,
                title: "Connected Yet Secluded",
                desc: "Located 15 minutes from Gautrain Centurion Station, top private schools, Netcare Unitas, and direct N1 / R21 routes toward Pretoria, Midrand and OR Tambo.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  direction="up"
                  delay={idx * 0.08}
                  className="p-8 bg-white border border-cream-border"
                >
                  <div className="w-11 h-11 rounded-full bg-mist-blue-wash flex items-center justify-center text-estate-green mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-editorial text-[25px] text-highveld-blue">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-ink-muted leading-relaxed mt-3">
                    {item.desc}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="location" className="py-20 bg-highveld-blue text-cream scroll-mt-[100px]">
          <div className="max-w-[1240px] mx-auto px-6 sm:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-mist-blue-light">
                Centurion · Gauteng
              </p>
              <h2 className="font-editorial text-[32px] sm:text-[40px] mt-1">
                Experience the Estate in Person
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/living"
                className="px-7 py-3.5 bg-cream text-highveld-blue text-[11.5px] font-semibold uppercase tracking-[0.2em] hover:bg-mist-blue-light transition-colors"
              >
                Explore Living
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-cream/55 text-cream text-[11.5px] font-medium uppercase tracking-[0.2em] hover:bg-estate-green hover:border-estate-green transition-colors"
              >
                Book a Viewing <ArrowRight className="w-4 h-4" />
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
