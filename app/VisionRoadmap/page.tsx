"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ShieldAlert } from "lucide-react";

export default function VisionRoadmap() {
  const milestones = [
    {
      phase: "Phase 1: Hard-Environment Autonomy",
      period: "2023 - 2025 (Completed)",
      items: [
        "Core restroom cleaning algorithms perfected",
        "Successful airport & hospital pilot programs",
        "CE/UL compliance readiness",
      ],
      active: false,
    },
    {
      phase: "Phase 2: Commercial Scale & Distribution",
      period: "2026 - 2027 (Active)",
      items: [
        "~450 robots deployed globally",
        "~$40M cumulative projected revenue",
        "Expansion of US/EU distributor channels",
      ],
      active: true,
    },
    {
      phase: "Phase 3: Platform Operating System",
      period: "2028 - 2030 (Future)",
      items: [
        "5,000+ robots deployed globally",
        "SaaS operational operating system",
        "Extend logic into building security and access control",
      ],
      active: false,
    },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-20 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
          Strategic Focus
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">Vision & Strategic Roadmap</h1>
        <p className="text-lg text-grayText dark:text-mutedText">
          Scaling from automated bathroom sanitization to a unified facilities management platform for commercial real estate.
        </p>
      </div>

      {/* Timeline Milestones */}
      <div className="space-y-8 pt-10 border-t border-navy/10 dark:border-white/5">
        <h2 className="text-2xl font-black text-navy dark:text-white tracking-tight">Timeline & Scale Plan</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {milestones.map((m) => (
            <div
              key={m.phase}
              className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between h-96 ${m.active ? "border-primary bg-primary/5 shadow-lg shadow-primary/5" : "border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md"}`}
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full font-mono ${m.active ? "bg-primary text-white" : "bg-navy/10 dark:bg-white/10 text-navy dark:text-white"}`}>
                    {m.active ? "Active" : "Timeline"}
                  </span>
                  <span className="text-[10px] font-bold text-grayText">{m.period}</span>
                </div>
                <h4 className="text-base font-black text-navy dark:text-white">{m.phase}</h4>
                <ul className="space-y-3">
                  {m.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs font-semibold text-grayText dark:text-mutedText">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risks & Mitigation section */}
      <div className="space-y-8 pt-10 border-t border-navy/10 dark:border-white/5">
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-navy dark:text-white tracking-tight">Comprehensive Risk Assessment</h2>
          <p className="text-xs text-grayText dark:text-mutedText leading-relaxed font-semibold">
            How Hivebotics actively mitigates typical hardware, operational, and financial deployment risks:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: "Supply Chain & Manufacturing",
              desc: "Mitigated by using commodity electronics and components wherever possible. We order in batches of 30-50 units to lock in pricing and maintain multiple global supplier relationships.",
            },
            {
              title: "On-site Integration Complexity",
              desc: "Solved via our **Zero-Shot Setup** software, reducing setup times from days to under 20 minutes. Distributors undergo rigorous GTM playbooks to scale on-site support.",
            },
            {
              title: "High CAPEX Financial Burden",
              desc: "Our **Hybrid RaaS** model shifts robot hardware upfront purchase to customers/lease partners, keeping Hivebotics asset-light and SaaS software fee-driven.",
            },
            {
              title: "Rigorous Regulatory Standards",
              desc: "Earning certifications (CE, UL, ISO) early in airports and hospital piloting validates and secures compliance, eliminating barrier blockages.",
            },
          ].map((risk) => (
            <div
              key={risk.title}
              className="p-6 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex gap-4 items-start"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-black text-sm text-navy dark:text-white">{risk.title}</h4>
                <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{risk.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
