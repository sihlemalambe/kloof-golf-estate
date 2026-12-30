"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

const ENQUIRY_TYPES = [
  "Private Estate Viewing",
  "Golf Membership",
  "Tee Time / Golf Day",
  "Property Sales & Rentals",
];

export function CommunitySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(ENQUIRY_TYPES[0]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="community"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden bg-highveld-blue-dark"
    >
      {/* Parallax Twilight Background */}
      <motion.div
        style={{ y: imgY }}
        className="absolute inset-x-0 -top-12 -bottom-12 w-full"
      >
        <Image
          src="/images/community-dusk.jpg"
          alt="Twilight view across the lake and fairways from Kloof Golf Estate clubhouse veranda"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-highveld-blue-dark/88 via-highveld-blue-dark/72 to-estate-green-dark/82" />
      </motion.div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Copy */}
        <Reveal direction="left" className="lg:col-span-6 text-cream">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.3em] text-mist-blue-light mb-4">
            Membership &amp; Enquiries
          </p>
          <h2 className="font-editorial text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.12]">
            Join Our Community Today
          </h2>
          <div className="w-14 h-[1.5px] bg-mist-blue my-6" />
          <p className="text-[15.5px] leading-[1.85] text-cream/86 font-light max-w-[540px]">
            Whether you are exploring a family residence on the ridge, applying
            for club membership, or planning a memorable corporate golf day in
            Centurion, our estate concierge team would be delighted to welcome
            you.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 pt-7 border-t border-cream/20 max-w-[460px]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-mist-blue-light">
                Pro Shop &amp; Tee Times
              </p>
              <p className="font-editorial text-[20px] mt-1">
                Daily · 06:00 – 18:00
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-mist-blue-light">
                Estate Viewings
              </p>
              <p className="font-editorial text-[20px] mt-1">
                By Appointment
              </p>
            </div>
          </div>
        </Reveal>

        {/* Right Interactive Form Card */}
        <Reveal direction="right" delay={0.1} className="lg:col-span-6">
          <div className="bg-cream p-7 sm:p-10 shadow-[0_30px_70px_-24px_rgba(12,25,36,0.65)]">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="w-12 h-12 text-estate-green mx-auto mb-4" />
                <h3 className="font-editorial text-[28px] text-highveld-blue">
                  Thank You, {name}
                </h3>
                <p className="text-[14.5px] text-ink-muted leading-relaxed mt-3 max-w-[380px] mx-auto">
                  Your enquiry regarding{" "}
                  <span className="font-medium text-highveld-blue">
                    {interest}
                  </span>{" "}
                  has been received. This preview form is client-side only —
                  ready to connect to your email or CRM API.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                  }}
                  className="mt-7 inline-flex items-center gap-2 px-6 py-3 border border-estate-green text-estate-green text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-estate-green hover:text-cream transition-colors cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-estate-green">
                    Private Concierge
                  </p>
                  <h3 className="font-editorial text-[26px] text-highveld-blue mt-1">
                    Register Your Interest
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Thabo Mokoena"
                      className="w-full px-3.5 py-3 bg-white border border-cream-border text-[14px] text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-estate-green transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="082 000 0000"
                      className="w-full px-3.5 py-3 bg-white border border-cream-border text-[14px] text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-estate-green transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.co.za"
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[14px] text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-estate-green transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-interest"
                    className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5"
                  >
                    Enquiry Type
                  </label>
                  <select
                    id="enquiry-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[14px] text-ink focus:outline-none focus:border-estate-green transition-colors"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 bg-estate-green text-cream text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-highveld-blue transition-colors duration-300 cursor-pointer"
                >
                  Submit Enquiry
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
