"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <Link
      href="/contact"
      aria-label="Enquire with Kloof Golf Estate concierge"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 bg-estate-green hover:bg-highveld-blue text-cream pl-4 pr-4 py-3.5 rounded-full shadow-[0_14px_32px_-8px_rgba(22,49,40,0.55)] transition-all duration-300"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 group-hover:max-w-[160px] group-hover:pr-1">
        Enquire Now
      </span>
    </Link>
  );
}
