"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("General & Club Reception");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="bg-white border border-cream-border p-10 text-center">
        <CheckCircle2 className="w-12 h-12 text-estate-green mx-auto mb-4" />
        <h3 className="font-editorial text-[28px] text-highveld-blue">
          Message Sent
        </h3>
        <p className="text-[14.5px] text-ink-muted leading-relaxed mt-3 max-w-[380px] mx-auto">
          Thank you, <span className="font-medium text-highveld-blue">{name}</span>.
          Our {department} team will respond shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
          className="mt-7 px-6 py-3 border border-estate-green text-estate-green text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-estate-green hover:text-cream transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-cream-border p-7 sm:p-10 space-y-5"
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-estate-green">
          Get in Touch
        </p>
        <h2 className="font-editorial text-[30px] text-highveld-blue mt-1">
          Send Us an Enquiry
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            className="w-full px-3.5 py-3 bg-cream/40 border border-cream-border text-[14px] focus:outline-none focus:border-estate-green"
          />
        </div>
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
            className="w-full px-3.5 py-3 bg-cream/40 border border-cream-border text-[14px] focus:outline-none focus:border-estate-green"
          />
        </div>
      </div>

      <div>
        <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
          Department
        </label>
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="w-full px-3.5 py-3 bg-cream/40 border border-cream-border text-[14px] focus:outline-none focus:border-estate-green"
        >
          <option>General &amp; Club Reception</option>
          <option>Pro Shop &amp; Tee Times</option>
          <option>Membership Office</option>
          <option>Corporate Golf Days &amp; Functions</option>
          <option>Property &amp; HOA Enquiries</option>
        </select>
      </div>

      <div>
        <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
          Message
        </label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How may we assist you?"
          className="w-full px-3.5 py-3 bg-cream/40 border border-cream-border text-[14px] focus:outline-none focus:border-estate-green resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 py-4 bg-estate-green text-cream text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-highveld-blue transition-colors cursor-pointer"
      >
        Send Message <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
