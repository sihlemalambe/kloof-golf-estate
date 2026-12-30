"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, ArrowRight } from "lucide-react";

interface MembershipModalProps {
  open: boolean;
  onClose: () => void;
  defaultTier?: string;
}

const TIERS = [
  "Residential Membership (Full 7-Day)",
  "Residential 5-Day / Senior / Junior",
  "Non-Residential Full (7-Day)",
  "Non-Residential 5-Day",
  "Country Membership (>80 km)",
  "Other Sport / Padel / Social",
];

export function MembershipModal({
  open,
  onClose,
  defaultTier,
}: MembershipModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [tier, setTier] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedTier = tier || defaultTier || TIERS[0];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-highveld-blue-dark/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[540px] bg-cream text-ink p-7 sm:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close membership application"
              className="absolute top-5 right-5 p-2 text-ink-muted hover:text-highveld-blue cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-estate-green mx-auto mb-4" />
                <h3 className="font-editorial text-[30px] text-highveld-blue">
                  Welcome to Kloof
                </h3>
                <p className="text-[14.5px] text-ink-muted leading-relaxed mt-3">
                  Thank you, <span className="font-medium text-highveld-blue">{name}</span>.
                  Our membership desk has received your application interest for{" "}
                  <span className="font-medium text-highveld-blue">{selectedTier}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    onClose();
                  }}
                  className="mt-7 px-7 py-3 bg-estate-green text-cream text-[11px] font-semibold uppercase tracking-[0.2em] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-estate-green">
                    Club Application
                  </p>
                  <h3 className="font-editorial text-[30px] text-highveld-blue mt-1">
                    Join Kloof Golf Club
                  </h3>
                  <p className="text-[13.5px] text-ink-muted mt-1.5">
                    Complete your details and our membership office will share
                    the official 2027 onboarding pack.
                  </p>
                </div>

                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                    Preferred Membership
                  </label>
                  <select
                    value={selectedTier}
                    onChange={(e) => setTier(e.target.value)}
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
                  >
                    {TIERS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.co.za"
                      className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
                    />
                  </div>
                  <div>
                    <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="082 000 0000"
                      className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 bg-estate-green text-cream text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-highveld-blue transition-colors cursor-pointer mt-2"
                >
                  Submit Application
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
