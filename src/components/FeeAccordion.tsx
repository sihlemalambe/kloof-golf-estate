"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FeeSection } from "@/data/golfFees";

interface FeeAccordionProps {
  sections: FeeSection[];
  defaultOpenFirst?: boolean;
  accent?: "green" | "blue";
}

export function FeeAccordion({
  sections,
  defaultOpenFirst = true,
  accent = "green",
}: FeeAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(
    defaultOpenFirst && sections[0] ? [sections[0].id] : []
  );

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const badgeClass =
    accent === "green"
      ? "bg-estate-green text-cream"
      : "bg-highveld-blue text-cream";

  return (
    <div className="space-y-3">
      {sections.map((section) => {
        const isOpen = openIds.includes(section.id);

        return (
          <div
            key={section.id}
            className="border border-cream-border bg-white overflow-hidden"
          >
            <button
              type="button"
              onClick={() => toggle(section.id)}
              aria-expanded={isOpen}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-cream/65 transition-colors cursor-pointer"
            >
              <div>
                <h4 className="font-editorial text-[22px] sm:text-[24px] text-highveld-blue leading-snug">
                  {section.title}
                </h4>
                {section.subtitle && (
                  <p className="text-[13px] text-ink-muted mt-1 max-w-[700px]">
                    {section.subtitle}
                  </p>
                )}
              </div>
              <span
                className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center transition-transform duration-300 ${badgeClass} ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-cream-border"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[540px]">
                      <thead>
                        <tr className="bg-mist-blue-wash border-b border-cream-border">
                          {section.columns.map((col) => (
                            <th
                              key={col.key}
                              className={`px-6 py-3.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-highveld-blue ${
                                col.align === "right" ? "text-right" : "text-left"
                              }`}
                            >
                              {col.label}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-cream-border/80">
                        {section.rows.map((row) => (
                          <tr
                            key={row.category}
                            className="hover:bg-estate-green-wash/45 transition-colors"
                          >
                            {section.columns.map((col, idx) => (
                              <td
                                key={col.key}
                                className={`px-6 py-4 text-[13.5px] ${
                                  col.align === "right"
                                    ? "text-right font-semibold text-estate-green whitespace-nowrap tabular-nums"
                                    : idx === 0
                                    ? "font-medium text-highveld-blue"
                                    : "text-ink-muted"
                                }`}
                              >
                                {row[col.key] ?? "—"}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {section.note && (
                    <p className="px-6 py-3.5 bg-cream/70 border-t border-cream-border text-[12px] text-ink-muted italic">
                      {section.note}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
