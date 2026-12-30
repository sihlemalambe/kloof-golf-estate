import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Clock, Shirt, Sparkles, Car, PhoneOff, Users, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { GolfSubNav } from "@/components/GolfSubNav";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Golf & Etiquette | Kloof Golf Estate",
  description:
    "Dress code, pace of play, cart etiquette and course care guidelines at Kloof Golf Estate in Centurion.",
};

const GUIDELINES = [
  {
    icon: Clock,
    title: "Pace of Play",
    points: [
      "Target round time is 4 hours 15 minutes for 18 holes across both courses.",
      "Play ready golf safely when out of contention and keep pace with the group ahead.",
      "Allow faster groups through promptly if a full hole has opened in front.",
    ],
  },
  {
    icon: Shirt,
    title: "Dress Code",
    points: [
      "Collared golf shirts or approved mock-necks must be worn on both courses and the driving range.",
      "Tailored trousers or knee-length golf shorts only — no denim, gym wear or swimwear.",
      "Soft-spiked golf shoes required; neat smart-casual attire welcomes guests in the Clubhouse.",
    ],
  },
  {
    icon: Sparkles,
    title: "Course Care",
    points: [
      "Repair all pitch marks on our bentgrass greens immediately upon arriving on the surface.",
      "Fill fairway divots with the sand mixture provided on every golf cart.",
      "Rake bunkers smoothly after play and leave rakes neatly inside the bunker lip.",
    ],
  },
  {
    icon: Car,
    title: "Cart Etiquette",
    points: [
      "Observe the 90-degree rule and remain on cart paths around tees, greens and par-3 holes.",
      "Respect seasonal blue-stake wet-ground signage to protect turf health.",
      "Only licensed drivers aged 18 years or older may operate estate golf carts.",
    ],
  },
  {
    icon: PhoneOff,
    title: "Mobile Phones & Conduct",
    points: [
      "Devices must be kept on silent on the course, practice greens and inside dining areas.",
      "Voice calls are restricted to designated parking and terrace fringe zones.",
      "Maintain respectful quiet while fellow players address their shots.",
    ],
  },
  {
    icon: Users,
    title: "Check-In & Guests",
    points: [
      "All players must have a confirmed tee time and check in at the Pro Shop 15 minutes prior.",
      "Members are responsible for their guests’ adherence to club rules and etiquette.",
      "Maximum four players per tee time unless officially authorised for a competition.",
    ],
  },
];

export default function EtiquettePage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Spirit of the Game"
          title="Golf & Etiquette"
          subtitle="Respect for the course, fellow golfers and the natural kloof sanctuary preserves the timeless quality of every round."
          image="/images/golf-course.jpg"
          imageAlt="Manicured green and fairway at Kloof Golf Estate"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Golf", href: "/golf" },
            { label: "Golf & Etiquette" },
          ]}
        />
        <GolfSubNav />

        <section className="py-20 sm:py-24 bg-cream">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
            <Reveal direction="up" className="max-w-[700px] mx-auto text-center mb-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-estate-green">
                Standards &amp; Conduct
              </p>
              <h2 className="font-editorial text-[34px] sm:text-[42px] text-highveld-blue mt-2">
                Keeping Every Round Unhurried &amp; Memorable
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {GUIDELINES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal
                    key={item.title}
                    direction="up"
                    delay={idx * 0.05}
                    className="p-8 bg-white border border-cream-border"
                  >
                    <div className="w-11 h-11 rounded-full bg-estate-green-wash border border-estate-green/20 flex items-center justify-center text-estate-green mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-editorial text-[25px] text-highveld-blue mb-4">
                      {item.title}
                    </h3>
                    <ul className="space-y-3 text-[13.5px] text-ink-muted leading-relaxed">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-mist-blue mt-2 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-14 p-8 sm:p-10 bg-mist-blue-wash border border-cream-border flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-editorial text-[26px] text-highveld-blue">
                  Ready for Your Next Tee Time?
                </h3>
                <p className="text-[14px] text-ink-muted mt-1">
                  Reserve your round online and check in at the Pro Shop before play.
                </p>
              </div>
              <Link
                href="/golf#book-a-round"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-estate-green text-cream text-[11.5px] font-semibold uppercase tracking-[0.2em] hover:bg-highveld-blue transition-colors shrink-0"
              >
                Book a Round <ArrowRight className="w-4 h-4" />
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
