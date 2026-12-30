import React from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact | Kloof Golf Estate — Centurion, Gauteng",
  description:
    "Reach Kloof Golf Estate club reception, Pro Shop, membership office, corporate golf events and HOA administration in Centurion.",
};

const DEPARTMENTS = [
  { title: "Club Reception", phone: "+27 (0)12 000 0000", email: "reception@kloofgolfestate.co.za" },
  { title: "Pro Shop & Bookings", phone: "+27 (0)12 000 0010", email: "proshop@kloofgolfestate.co.za" },
  { title: "Membership Office", phone: "+27 (0)12 000 0020", email: "membership@kloofgolfestate.co.za" },
  { title: "Estate HOA & Sales", phone: "+27 (0)12 000 0030", email: "estate@kloofgolfestate.co.za" },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <PageHero
          eyebrow="Centurion · Gauteng"
          title="Contact Kloof Golf Estate"
          subtitle="Our concierge, Pro Shop and membership desks are ready to welcome your visit or enquiry."
          image="/images/community-dusk.jpg"
          imageAlt="Clubhouse terrace at Kloof Golf Estate"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />

        <section className="py-20 sm:py-24 bg-cream">
          <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal direction="left" className="lg:col-span-5 space-y-6">
              <div className="p-8 bg-highveld-blue text-cream">
                <h2 className="font-editorial text-[28px]">Visit Us</h2>
                <div className="w-10 h-[1.5px] bg-mist-blue my-4" />
                <ul className="space-y-4 text-[14px] text-cream/85">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-mist-blue-light shrink-0 mt-1" />
                    <span>
                      Kloof Valley Drive, Centurion
                      <br />
                      Gauteng, 0157, South Africa
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-mist-blue-light shrink-0" />
                    <span>Clubhouse Daily · 06:00 – 21:00</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                {DEPARTMENTS.map((dept) => (
                  <div
                    key={dept.title}
                    className="p-5 bg-white border border-cream-border"
                  >
                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-highveld-blue">
                      {dept.title}
                    </h3>
                    <div className="mt-2 space-y-1 text-[13.5px] text-ink-muted">
                      <p className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-estate-green" />
                        {dept.phone}
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-estate-green" />
                        {dept.email}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
