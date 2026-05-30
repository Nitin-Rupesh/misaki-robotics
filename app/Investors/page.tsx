"use client";

import React from "react";
import Link from "next/link";
import { TrendingUp, PieChart, Users, ArrowUpRight, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function InvestorsPage() {
  const highlightCards = [
    { label: "Current Raise", value: "$5.0M Series A" },
    { label: "Target Market (TAM)", value: "$1.97T Global FM" },
    { label: "Unit Economics Breakeven", value: "Q4 2025 Target" },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-24 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
            Series A Raise
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white leading-tight">
            Automating a Massive, <span className="text-primary">Labor-Constrained</span> Industry
          </h1>
          <p className="text-lg text-grayText dark:text-mutedText leading-relaxed">
            Hivebotics is building autonomous restroom cleaning systems to address a severe global cleaning staffing crisis.
          </p>
          <div className="flex pt-2">
            <Link
              href="/InvestorDataroom"
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 hover:scale-[1.02] shadow-lg shadow-primary/20 transition-all flex items-center gap-1.5"
            >
              Access Investor Dataroom
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Dynamic raising panel */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          {highlightCards.map((card) => (
            <div
              key={card.label}
              className="p-6 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex justify-between items-center"
            >
              <div className="space-y-1">
                <span className="block text-[10px] font-bold text-grayText dark:text-mutedText uppercase tracking-wider">
                  {card.label}
                </span>
                <span className="block text-xl font-black text-navy dark:text-white">{card.value}</span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Market Sizing TAM/SAM/SOM */}
      <div className="space-y-12 pt-12 border-t border-navy/10 dark:border-white/5">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-navy dark:text-white tracking-tight">Market Size & Segmentation</h2>
          <p className="text-grayText dark:text-mutedText max-w-xl mx-auto text-xs font-semibold">
            Capitalizing on a massive, automatable global facilities management footprint:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "TAM: Global Facility Services",
              value: "$1.97T",
              desc: "Massive worldwide footprint of commercial real estate and facilities management operational spend.",
            },
            {
              title: "SAM: Automatable Applications",
              value: "$425B+",
              desc: "SPM automatable applications (scrubbing, inspection, security access, maintenance).",
            },
            {
              title: "SOM: Initial Cleaning SOM",
              value: "$120B",
              desc: "Immediate starting point addressing commercial building restrooms and hospitals.",
            },
          ].map((m) => (
            <div
              key={m.title}
              className="p-6 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <PieChart className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-grayText dark:text-mutedText">{m.title}</span>
                <span className="block text-3xl font-black text-primary mt-1">{m.value}</span>
              </div>
              <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Hybrid RaaS pricing */}
      <div className="space-y-8 pt-12 border-t border-navy/10 dark:border-white/5">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-navy dark:text-white tracking-tight">Software Subscription Packages</h2>
          <p className="text-xs text-grayText dark:text-mutedText leading-relaxed font-semibold">
            Scalable tiered models for facilities regardless of hardware leasing options:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Package 1: Basic",
              price: "$2,000 / mo",
              features: ["Abluo Robot hardware included", "Manual/staff-assisted docking", "Best-effort uptime (no SLA)"],
            },
            {
              name: "Package 2: Advanced",
              price: "$2,500 / mo",
              features: ["Abluo Robot + docking station", "Fully automated self-charging", "95-97% uptime guarantee", "HiveOS tracking dashboard"],
            },
            {
              name: "Package 3: Comprehensive",
              price: "$3,000 / mo",
              features: ["Robot + docking + redundancy backup", "Zero-touch autonomous mapping", "98-99% on-site uptime SLA", "Enterprise IoT systems sync"],
            },
          ].map((pkg) => (
            <div
              key={pkg.name}
              className="p-6 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex flex-col justify-between h-96 hover:border-primary/40 transition-all duration-300"
            >
              <div className="space-y-4">
                <h4 className="font-black text-base text-navy dark:text-white">{pkg.name}</h4>
                <ul className="space-y-2">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs font-semibold text-grayText dark:text-mutedText">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-navy/10 dark:border-white/5 pt-4">
                <span className="block text-2xl font-black text-primary">{pkg.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
