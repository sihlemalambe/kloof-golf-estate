"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, NavItem } from "@/data/estate";
import { KloofCrest } from "./KloofCrest";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = (label: string, hasChildren: boolean) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMega(hasChildren ? label : null);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => {
      setActiveMega(null);
    }, 150);
  };

  const currentMegaItem: NavItem | undefined = NAV_ITEMS.find(
    (item) => item.label === activeMega && item.children
  );

  const solidHeader = scrolled || Boolean(activeMega) || mobileOpen;

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solidHeader
          ? "bg-cream/95 backdrop-blur-md shadow-[0_6px_30px_-14px_rgba(26,58,82,0.22)] border-b border-cream-border"
          : "bg-gradient-to-b from-highveld-blue-dark/65 via-highveld-blue-dark/25 to-transparent border-b border-transparent"
      }`}
      onMouseLeave={handleMouseLeave}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-[80px] lg:h-[90px]">
          <Link href="/" aria-label="Kloof Golf Estate Home" className="shrink-0">
            <KloofCrest variant={solidHeader ? "dark" : "light"} compact />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = activeMega === item.label;
              const isCurrent = isRouteActive(item.href);

              return (
                <div
                  key={item.label}
                  className="relative h-[90px] flex items-center"
                  onMouseEnter={() => handleMouseEnter(item.label, hasChildren)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                      solidHeader
                        ? isOpen || isCurrent
                          ? "text-estate-green"
                          : "text-highveld-blue hover:text-estate-green"
                        : isOpen || isCurrent
                        ? "text-mist-blue-light"
                        : "text-cream hover:text-mist-blue-light"
                    }`}
                  >
                    {item.label}
                    {hasChildren && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </Link>
                  {(isOpen || isCurrent) && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute bottom-0 left-0 right-0 h-[2px] ${
                        solidHeader ? "bg-estate-green" : "bg-mist-blue-light"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/golf#book-a-round"
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] border transition-all duration-300 ${
                solidHeader
                  ? "border-estate-green bg-estate-green text-cream hover:bg-highveld-blue hover:border-highveld-blue"
                  : "border-cream/75 text-cream hover:bg-cream hover:text-highveld-blue"
              }`}
            >
              Book a Round
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`lg:hidden p-2 transition-colors ${
                solidHeader ? "text-highveld-blue" : "text-cream"
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Mega-Menu Panel */}
      <AnimatePresence>
        {currentMegaItem && (
          <motion.div
            key={currentMegaItem.label}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
            }}
            className="hidden lg:block absolute top-full left-0 right-0 bg-cream border-b border-cream-border shadow-[0_24px_48px_-20px_rgba(26,58,82,0.2)]"
          >
            <div className="max-w-[1380px] mx-auto px-12 py-10 grid grid-cols-12 gap-10 items-center">
              <div className="col-span-3 border-r border-cream-border pr-8">
                <p className="text-[11px] uppercase tracking-[0.24em] text-mist-blue font-semibold mb-2">
                  Explore
                </p>
                <h3 className="font-editorial text-[30px] text-highveld-blue leading-tight">
                  {currentMegaItem.label}
                </h3>
                <div className="w-10 h-[1.5px] bg-estate-green mt-4 mb-4" />
                <p className="text-[13.5px] leading-relaxed text-ink-muted">
                  Discover timeless golf estate living nestled along Centurion’s serene Highveld kloof.
                </p>
              </div>

              <div
                className={`col-span-5 grid gap-x-6 gap-y-2 ${
                  (currentMegaItem.children?.length ?? 0) > 4
                    ? "grid-cols-2"
                    : "grid-cols-1"
                }`}
              >
                {currentMegaItem.children?.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    onClick={() => setActiveMega(null)}
                    className="group flex items-start justify-between p-2.5 -mx-2.5 rounded-sm hover:bg-estate-green-wash/80 transition-colors"
                  >
                    <div>
                      <p className="text-[13.5px] font-medium text-highveld-blue group-hover:text-estate-green transition-colors">
                        {child.label}
                      </p>
                      {child.description && (
                        <p className="text-[12px] text-ink-muted mt-0.5 leading-snug">
                          {child.description}
                        </p>
                      )}
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-mist-blue opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all mt-1 shrink-0" />
                  </Link>
                ))}
              </div>

              {currentMegaItem.featuredImage && (
                <div className="col-span-4">
                  <Link
                    href={currentMegaItem.featuredHref || "/"}
                    onClick={() => setActiveMega(null)}
                    className="group block relative aspect-[16/10] overflow-hidden bg-highveld-blue-dark"
                  >
                    <Image
                      src={currentMegaItem.featuredImage}
                      alt={currentMegaItem.featuredTitle || currentMegaItem.label}
                      fill
                      sizes="360px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-highveld-blue-dark/85 via-highveld-blue-dark/25 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-cream">
                      <p className="font-editorial text-[20px] leading-snug">
                        {currentMegaItem.featuredTitle}
                      </p>
                      <p className="text-[12px] text-mist-blue-light mt-1">
                        {currentMegaItem.featuredSubtitle}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-cream mt-3 border-b border-cream/60 pb-0.5">
                        {currentMegaItem.featuredCta}
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-cream border-t border-cream-border overflow-hidden max-h-[82vh] overflow-y-auto"
          >
            <div className="px-6 py-6 divide-y divide-cream-border">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const expanded = mobileExpanded === item.label;

                return (
                  <div key={item.label} className="py-3.5">
                    {hasChildren ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(expanded ? null : item.label)
                          }
                          className="w-full flex items-center justify-between text-[13px] font-medium uppercase tracking-[0.2em] text-highveld-blue"
                        >
                          {item.label}
                          <ChevronDown
                            className={`w-4 h-4 text-estate-green transition-transform ${
                              expanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {expanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden pl-3 mt-3 space-y-2.5 border-l border-mist-blue/50"
                            >
                              {item.children?.map((child) => (
                                <Link
                                  key={child.label}
                                  href={child.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block py-1 text-[13.5px] text-ink-muted hover:text-estate-green"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-[13px] font-medium uppercase tracking-[0.2em] text-highveld-blue hover:text-estate-green"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                );
              })}

              <div className="pt-5">
                <Link
                  href="/golf#book-a-round"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center py-3.5 bg-estate-green text-cream text-[12px] font-medium uppercase tracking-[0.22em]"
                >
                  Book a Round
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
