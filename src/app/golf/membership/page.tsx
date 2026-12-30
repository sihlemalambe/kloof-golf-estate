import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { GolfSubNav } from "@/components/GolfSubNav";
import { MembershipPageClient } from "@/components/MembershipPageClient";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Golf Membership & Fees | Kloof Golf Estate",
  description:
    "Residential and Non-Residential golf membership packages, prepaid 2027 options, senior rates, cart fees, green fees and terms & conditions at Kloof Golf Estate.",
};

export default function MembershipPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <PageHero
          eyebrow="2027 Season · Rates & Privileges"
          title="Golf Membership & Fees"
          subtitle="Flexible residential and non-residential plans granting access to The Escarpment, The Valley and our welcoming clubhouse community."
          image="/images/community-dusk.jpg"
          imageAlt="Clubhouse terrace overlooking the lake at Kloof Golf Estate"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Golf", href: "/golf" },
            { label: "Membership" },
          ]}
        />
        <GolfSubNav />
        <MembershipPageClient />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
