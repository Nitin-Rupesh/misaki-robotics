"use client";

import React, { useState } from "react";
import { Handshake, Award, Compass, HeartHandshake, CheckCircle2, ChevronRight } from "lucide-react";

export default function PartnersPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !org) return;
    setSubmitted(true);
  };

  const programs = [
    {
      title: "Regional Distributors",
      desc: "Distributors handle physical warehousing, on-site setup, regular AMC servicing, and direct customer relations with regional real estate networks.",
      icon: Handshake,
    },
    {
      title: "Technology Alliances",
      desc: "Integrate HiveOS core API and navigation modules into smart building automation hubs, building safety detectors, and maintenance ticketing grids.",
      icon: Compass,
    },
    {
      title: "Strategic Advisors",
      desc: "Partnering with venture investment firms and commercial facilities developers in USA, EU, HK, and Singapore to drive broad robotics pipelines.",
      icon: HeartHandshake,
    },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-24 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
          Ecosystem
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">Partner Ecosystem</h1>
        <p className="text-lg text-grayText dark:text-mutedText">
          Scale commercial restroom sanitization together. Partner with Hivebotics to bring true automation globally.
        </p>
      </div>

      {/* Program Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-navy/10 dark:border-white/5">
        {programs.map((p) => (
          <div
            key={p.title}
            className="p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex flex-col justify-between h-96 hover:border-primary/40 transition-all duration-300"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <p.icon className="w-5 h-5" />
              </div>
              <h4 className="font-black text-base text-navy dark:text-white">{p.title}</h4>
              <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{p.desc}</p>
            </div>
            <div className="border-t border-navy/10 dark:border-white/5 pt-4">
              <span className="block text-[10px] font-black uppercase tracking-wider text-primary">
                Program Benefits Enclosed
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Apply form */}
      <div className="p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-lightSectionBg/30 dark:bg-darkCardSecondary/20 max-w-lg mx-auto space-y-6">
        <div className="text-center space-y-1">
          <h3 className="font-black text-xl text-navy dark:text-white">Become a Partner</h3>
          <p className="text-xs text-grayText">Request brochure and get in touch with our partnerships channel.</p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="block text-[10px] font-black uppercase text-grayText tracking-wider">
                  Organization Name
                </span>
                <input
                  type="text"
                  placeholder="Facility group..."
                  value={org}
                  required
                  onChange={(e) => setOrg(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-navy/10 bg-white dark:bg-darkBg outline-none focus:border-primary text-sm font-semibold"
                />
              </div>
              <div className="space-y-1.5">
                <span className="block text-[10px] font-black uppercase text-grayText tracking-wider">
                  Business Email
                </span>
                <input
                  type="email"
                  placeholder="name@org.com"
                  value={email}
                  required
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-navy/10 bg-white dark:bg-darkBg outline-none focus:border-primary text-sm font-semibold"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-primary text-white font-bold text-xs uppercase tracking-wider hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-primary/20"
            >
              Submit Inquiry
              <ChevronRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-successText/10 border border-successText/20 text-xs text-successText font-semibold">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Thank you! Your strategic partner inquiry has been received. Our team will follow up shortly.</span>
          </div>
        )}
      </div>
    </div>
  );
}
