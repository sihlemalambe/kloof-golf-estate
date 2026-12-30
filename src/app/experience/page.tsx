import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Experience & Lifestyle | Kloof Golf Estate",
  description:
    "Clubhouse dining, floodlit blue-surface padel courts, scenic 12 km nature trails and private event venues at Kloof Golf Estate.",
};

const EXPERIENCES = [
  {
    id: "dining",
    eyebrow: "Culinary & Social",
    title: "The Kloof Veranda & Terrace",
    desc: "Overlooking the mirror-calm main dam, our sandstone veranda welcomes morning coffees, relaxed family lunches and twilight sundowners paired with curated South African vintages.",
    meta: "Open Daily · 06:30 – 21:00",
    image: "/images/community-dusk.jpg",
    imageAlt: "Clubhouse dining veranda at twilight",
  },
  {
    id: "padel",
    eyebrow: "Racquet & Sport",
    title: "Blue-Surface Padel Club",
    desc: "Four floodlit glass-walled padel courts tucked between indigenous acacia trees and sandstone walkways — offering social mixers, league play and professional coaching.",
    meta: "4 Floodlit Courts · Bookings via Club Desk",
    image: "/images/lifestyle-padel.jpg",
    imageAlt: "Modern blue padel courts at Kloof Golf Estate",
  },
  {
    id: "trails",
    eyebrow: "Nature & Wellness",
    title: "Walking & Mountain-Biking Trails",
    desc: "A scenic 12 km internal trail network winds through quiet woodland, rocky kloof viewpoints and reed-lined dams ideal for morning runs, family walks and birdwatching.",
    meta: "12 km Reserve Loop · Resident & Member Access",
    image: "/images/golf-course.jpg",
    imageAlt: "Serene lake and fairway walking landscape",
  },
  {
    id: "functions",
    eyebrow: "Private Functions",
    title: "Weddings, Celebrations & Executive Retreats",
    desc: "Host intimate milestone celebrations, boardroom strategy sessions or twilight receptions overlooking the Centurion escarpment with bespoke menus and attentive coordination.",
    meta: "Up to 180 Guests · Custom Menus",
    image: "/images/golf-academy.jpg",
    imageAlt: "Architectural stone pavilion at golden hour",
  },
];

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Life Beyond the Fairways"
          title="Experience Kloof Estate"
          subtitle="Clubhouse dining, padel, serene nature trails and private event venues designed around calm, sport and connection."
          image="/images/lifestyle-padel.jpg"
          imageAlt="Lifestyle and padel courts at Kloof Golf Estate"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Experience" }]}
        />

        <section className="py-20 sm:py-24 bg-cream">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 space-y-24">
            {EXPERIENCES.map((exp, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={exp.id}
                  id={exp.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center scroll-mt-[120px]"
                >
                  <Reveal
                    direction={reversed ? "right" : "left"}
                    className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden shadow-[0_24px_54px_-24px_rgba(26,58,82,0.35)]">
                      <Image
                        src={exp.image}
                        alt={exp.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </Reveal>

                  <Reveal
                    direction={reversed ? "left" : "right"}
                    className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-estate-green">
                      {exp.eyebrow}
                    </p>
                    <h2 className="font-editorial text-[32px] sm:text-[40px] text-highveld-blue mt-2 leading-tight">
                      {exp.title}
                    </h2>
                    <div className="w-12 h-[1.5px] bg-mist-blue my-5" />
                    <p className="text-[15px] text-ink-muted leading-[1.85] font-light">
                      {exp.desc}
                    </p>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-highveld-blue mt-5">
                      {exp.meta}
                    </p>
                    <Link
                      href="/contact"
                      className="mt-7 inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.2em] text-estate-green border-b border-estate-green pb-1 hover:text-highveld-blue hover:border-highveld-blue transition-colors"
                    >
                      Enquire or Reserve <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
