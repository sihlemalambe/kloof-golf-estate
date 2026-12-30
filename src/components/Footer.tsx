"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Flag,
  UtensilsCrossed,
  Activity,
  Trees,
  ShieldCheck,
  Users,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Check,
} from "lucide-react";
import { ESTATE_PILLARS } from "@/data/estate";
import { KloofCrest } from "./KloofCrest";
import { Reveal } from "./Reveal";

const ICON_MAP = {
  flag: Flag,
  utensils: UtensilsCrossed,
  activity: Activity,
  trees: Trees,
  shield: ShieldCheck,
  users: Users,
};

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <>
      {/* Estate Pillars Strip */}
      <section className="bg-mist-blue-wash border-t border-cream-border py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12">
          <Reveal direction="up" className="text-center mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-estate-green">
              Kloof Golf Estate
            </p>
            <h2 className="font-editorial text-[28px] sm:text-[34px] text-highveld-blue mt-2">
              Proud Home Of
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
            {ESTATE_PILLARS.map((pillar, idx) => {
              const Icon = ICON_MAP[pillar.icon];
              return (
                <Reveal
                  key={pillar.title}
                  direction="up"
                  delay={idx * 0.05}
                  className="text-center group"
                >
                  <div className="w-12 h-12 mx-auto rounded-full bg-cream border border-mist-blue/40 flex items-center justify-center text-estate-green group-hover:bg-estate-green group-hover:text-cream group-hover:border-estate-green transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-highveld-blue mt-4">
                    {pillar.title}
                  </h3>
                  <p className="text-[12px] text-ink-muted mt-1">{pillar.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Deep Highveld Blue Footer */}
      <footer id="contact" className="bg-highveld-blue-dark text-cream">
        <div className="max-w-[1340px] mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Link href="/" aria-label="Kloof Golf Estate Home">
                <KloofCrest variant="light" />
              </Link>
              <p className="text-[13.5px] leading-[1.8] text-cream/75 mt-5 max-w-[340px]">
                A premier residential golf sanctuary in Centurion, Gauteng —
                uniting two championship courses, contemporary Highveld
                architecture and enduring family community.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-mist-blue-light mb-5">
                Explore
              </h4>
              <ul className="space-y-3 text-[13.5px] text-cream/80">
                {[
                  { label: "Home", href: "/" },
                  { label: "About the Estate", href: "/about" },
                  { label: "Golf Overview", href: "/golf" },
                  { label: "Courses", href: "/golf/courses" },
                  { label: "Membership & Fees", href: "/golf/membership" },
                  { label: "Living & Precincts", href: "/living" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="hover:text-mist-blue-light transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div className="lg:col-span-3">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-mist-blue-light mb-5">
                Contact
              </h4>
              <ul className="space-y-4 text-[13.5px] text-cream/80">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-mist-blue shrink-0 mt-1" />
                  <span>
                    Kloof Valley Drive, Centurion
                    <br />
                    Gauteng, 0157, South Africa
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-mist-blue shrink-0" />
                  <a
                    href="tel:+27120000000"
                    className="hover:text-mist-blue-light transition-colors"
                  >
                    +27 (0)12 000 0000
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-mist-blue shrink-0" />
                  <a
                    href="mailto:reception@kloofgolfestate.co.za"
                    className="hover:text-mist-blue-light transition-colors"
                  >
                    reception@kloofgolfestate.co.za
                  </a>
                </li>
              </ul>
            </div>

            {/* Estate Journal / Newsletter */}
            <div className="lg:col-span-3">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-mist-blue-light mb-5">
                Estate Journal
              </h4>
              <p className="text-[13.5px] text-cream/75 leading-relaxed mb-4">
                Receive seasonal club updates, golf fixtures and new stand
                releases.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 text-[13px] text-mist-blue-light py-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Thank you — you’re subscribed.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 min-w-0 px-3.5 py-2.5 bg-cream/10 border border-cream/25 text-[13px] text-cream placeholder:text-cream/50 focus:outline-none focus:border-mist-blue"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to Estate Journal"
                    className="px-4 bg-estate-green hover:bg-mist-blue hover:text-highveld-blue-dark transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-14 pt-7 border-t border-cream/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-cream/60">
            <p>© 2026 Kloof Golf Estate. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/living#governance" className="hover:text-cream transition-colors">
                POPIA Notice
              </Link>
              <Link href="/golf/etiquette" className="hover:text-cream transition-colors">
                Golf Etiquette
              </Link>
              <Link href="/contact" className="hover:text-cream transition-colors">
                Directions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
