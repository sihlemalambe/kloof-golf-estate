"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumbs,
}: PageHeroProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <section
      ref={ref}
      className="relative min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] w-full flex items-end overflow-hidden bg-highveld-blue-dark pt-28"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-x-0 -top-8 -bottom-10 w-full"
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-highveld-blue-dark/90 via-estate-green-dark/45 to-highveld-blue-dark/65" />
      </motion.div>

      <div className="relative z-10 max-w-[1340px] w-full mx-auto px-6 sm:px-10 lg:px-12 pb-14 sm:pb-16">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-mist-blue-light/90 mb-5"
          >
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-70" />}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-cream transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-cream">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11.5px] font-medium uppercase tracking-[0.3em] text-mist-blue-light mb-3"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-[36px] sm:text-[48px] lg:text-[58px] text-cream leading-[1.08] max-w-[880px]"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="text-[15px] sm:text-[16.5px] text-cream/86 leading-relaxed mt-4 max-w-[680px] font-light"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
