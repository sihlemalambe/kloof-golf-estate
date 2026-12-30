"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GOLF_SUBNAV } from "@/data/estate";

export function GolfSubNav() {
  const pathname = usePathname();

  return (
    <div className="sticky top-[80px] lg:top-[90px] z-30 bg-cream/95 backdrop-blur-md border-b border-cream-border">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-10 lg:px-12">
        <nav
          aria-label="Golf sections"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-3"
        >
          {GOLF_SUBNAV.map((item) => {
            const isHashLink = item.href.includes("#");
            const active = !isHashLink && pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`shrink-0 px-3.5 sm:px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 border ${
                  active
                    ? "bg-estate-green text-cream border-estate-green"
                    : "bg-transparent text-highveld-blue border-transparent hover:border-mist-blue/60 hover:bg-mist-blue-wash"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
