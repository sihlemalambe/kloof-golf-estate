"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

export function GolfDayForm() {
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [players, setPlayers] = useState("72");
  const [pkg, setPkg] = useState("Executive Corporate Day");
  const [preferredDate, setPreferredDate] = useState("2027-03-18");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-cream-border p-10 text-center">
        <CheckCircle2 className="w-12 h-12 text-estate-green mx-auto mb-4" />
        <h3 className="font-editorial text-[30px] text-highveld-blue">
          Proposal Request Received
        </h3>
        <p className="text-[14.5px] text-ink-muted leading-relaxed mt-3 max-w-[440px] mx-auto">
          Thank you, <span className="font-medium text-highveld-blue">{contactName}</span>.
          Our Golf Events Coordinator will prepare a tailored{" "}
          <span className="font-medium text-highveld-blue">{pkg}</span> quote for{" "}
          {players} players on {preferredDate}.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 px-6 py-3 border border-estate-green text-estate-green text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-estate-green hover:text-cream transition-colors cursor-pointer"
        >
          Request Another Date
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
          Events Coordinator
        </p>
        <h3 className="font-editorial text-[28px] text-highveld-blue mt-1">
          Enquire About Your Golf Day
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
            Company / Organisation
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className="w-full px-3.5 py-3 bg-cream/40 border border-cream-border text-[14px] focus:outline-none focus:border-estate-green"
          />
        </div>
        <div>
          <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
            Contact Name *
          </label>
          <input
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Full name"
            className="w-full px-3.5 py-3 bg-cream/40 border border-cream-border text-[14px] focus:outline-none focus:border-estate-green"
          />
        </div>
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
            placeholder="events@company.co.za"
            className="w-full px-3.5 py-3 bg-cream/40 border border-cream-border text-[14px] focus:outline-none focus:border-estate-green"
          />
        </div>
        <div>
          <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
            Preferred Date
          </label>
          <input
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full px-3.5 py-3 bg-cream/40 border border-cream-border text-[14px] focus:outline-none focus:border-estate-green"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
            Package
          </label>
          <select
            value={pkg}
            onChange={(e) => setPkg(e.target.value)}
            className="w-full px-3.5 py-3 bg-cream/40 border border-cream-border text-[14px] focus:outline-none focus:border-estate-green"
          >
            <option>Classic Two-Tee Start</option>
            <option>Executive Corporate Day</option>
            <option>Premier Shotgun Showcase</option>
          </select>
        </div>
        <div>
          <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
            Estimated Players
          </label>
          <input
            type="number"
            min={16}
            max={144}
            value={players}
            onChange={(e) => setPlayers(e.target.value)}
            className="w-full px-3.5 py-3 bg-cream/40 border border-cream-border text-[14px] focus:outline-none focus:border-estate-green"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 py-4 bg-estate-green text-cream text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-highveld-blue transition-colors cursor-pointer"
      >
        Request Golf Day Proposal <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
