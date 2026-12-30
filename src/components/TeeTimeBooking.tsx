"use client";

import React, { useState, useMemo } from "react";
import { CalendarDays, Users, Flag, CheckCircle2, ArrowRight } from "lucide-react";

const COURSES = [
  { id: "escarpment", name: "The Escarpment (18-Hole)" },
  { id: "valley", name: "The Valley (18-Hole)" },
];

const PLAYER_TYPES = [
  { id: "res-member", label: "Residential Member", rate18: 395, rate9: 240 },
  { id: "nonres-member", label: "Non-Residential Member", rate18: 440, rate9: 270 },
  { id: "guest", label: "Member's Guest (1× / mo)", rate18: 650, rate9: 390 },
  { id: "senior", label: "Senior Visitor (60+)", rate18: 640, rate9: 380 },
  { id: "visitor", label: "Standard Visitor", rate18: 850, rate9: 495 },
];

const TIME_SLOTS = ["06:40", "07:20", "08:00", "09:10", "11:20", "12:40", "14:30 (Twilight)"];

export function TeeTimeBooking() {
  const [course, setCourse] = useState(COURSES[0].id);
  const [holes, setHoles] = useState<9 | 18>(18);
  const [players, setPlayers] = useState(2);
  const [playerType, setPlayerType] = useState("visitor");
  const [carts, setCarts] = useState(1);
  const [date, setDate] = useState("2027-01-16");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [booked, setBooked] = useState(false);

  const estimate = useMemo(() => {
    const selected = PLAYER_TYPES.find((p) => p.id === playerType) || PLAYER_TYPES[4];
    const greenFee = holes === 18 ? selected.rate18 : selected.rate9;
    const isMember = playerType.includes("member");
    const cartUnit = holes === 18 ? (isMember ? 460 : 540) : isMember ? 295 : 350;
    return greenFee * players + cartUnit * carts;
  }, [holes, players, playerType, carts]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setBooked(true);
  };

  return (
    <section
      id="book-a-round"
      className="bg-highveld-blue text-cream py-20 sm:py-24 scroll-mt-[130px]"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-mist-blue-light">
            Online Reservations
          </p>
          <h2 className="font-editorial text-[34px] sm:text-[42px] leading-[1.15] mt-3">
            Book a Round of Golf
          </h2>
          <div className="w-12 h-[1.5px] bg-mist-blue my-5" />
          <p className="text-[14.5px] text-cream/82 leading-[1.82] font-light">
            Select your preferred championship layout, tee time and cart
            requirement for an instant 2027 indicative rate estimate. All
            bookings check in at the Pro Shop prior to tee-off.
          </p>

          <div className="mt-8 p-6 bg-cream/10 border border-mist-blue/30">
            <p className="text-[10.5px] uppercase tracking-[0.24em] text-mist-blue-light">
              Estimated Round Total (incl. VAT)
            </p>
            <p className="font-editorial text-[40px] text-cream leading-none mt-2">
              R{estimate.toLocaleString("en-ZA").replace(/,/g, " ")}
            </p>
            <p className="text-[12px] text-cream/70 mt-2">
              {players} player{players > 1 ? "s" : ""} · {holes} holes · {carts}{" "}
              shared cart{carts !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-cream text-ink p-7 sm:p-10 shadow-[0_28px_60px_-24px_rgba(10,24,34,0.55)]">
          {booked ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="w-12 h-12 text-estate-green mx-auto mb-4" />
              <h3 className="font-editorial text-[28px] text-highveld-blue">
                Tee Time Request Received
              </h3>
              <p className="text-[14.5px] text-ink-muted leading-relaxed mt-3 max-w-[420px] mx-auto">
                Thank you, <span className="font-medium text-highveld-blue">{fullName}</span>.
                Your request for{" "}
                <span className="font-medium text-highveld-blue">
                  {COURSES.find((c) => c.id === course)?.name}
                </span>{" "}
                on {date} at {timeSlot} ({players} players) is ready for Pro Shop
                confirmation.
              </p>
              <button
                type="button"
                onClick={() => setBooked(false)}
                className="mt-7 px-6 py-3 border border-estate-green text-estate-green text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-estate-green hover:text-cream transition-colors cursor-pointer"
              >
                Make Another Booking
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                    <Flag className="w-3.5 h-3.5 text-estate-green" /> Course
                  </label>
                  <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
                  >
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                    <Users className="w-3.5 h-3.5 text-estate-green" /> Rate Category
                  </label>
                  <select
                    value={playerType}
                    onChange={(e) => setPlayerType(e.target.value)}
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
                  >
                    {PLAYER_TYPES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                    <CalendarDays className="w-3.5 h-3.5 text-estate-green" /> Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                    Tee Time
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                    Holes
                  </label>
                  <div className="grid grid-cols-2 border border-cream-border bg-white">
                    {([9, 18] as const).map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setHoles(h)}
                        className={`py-3 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                          holes === h
                            ? "bg-estate-green text-cream"
                            : "text-highveld-blue hover:bg-mist-blue-wash"
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                    Players
                  </label>
                  <select
                    value={players}
                    onChange={(e) => setPlayers(Number(e.target.value))}
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n} Player{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                    Shared Carts
                  </label>
                  <select
                    value={carts}
                    onChange={(e) => setCarts(Number(e.target.value))}
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
                  >
                    {[0, 1, 2].map((c) => (
                      <option key={c} value={c}>
                        {c} Cart{c !== 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-highveld-blue mb-1.5">
                    Lead Player Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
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
                    className="w-full px-3.5 py-3 bg-white border border-cream-border text-[13.5px] focus:outline-none focus:border-estate-green"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 bg-estate-green text-cream text-[11.5px] font-semibold uppercase tracking-[0.22em] hover:bg-highveld-blue transition-colors cursor-pointer"
              >
                Request Tee Time · R{estimate.toLocaleString("en-ZA").replace(/,/g, " ")}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
