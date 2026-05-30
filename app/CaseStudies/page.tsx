"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, FileText, ChevronRight, TrendingUp, Sparkles, ShieldCheck } from "lucide-react";

export default function CaseStudiesPage() {
  const deployments = [
    {
      title: "Airport Transit Restrooms",
      vertical: "Airports & Transport Hubs",
      location: "Active Pilots",
      challenge: "Managing 24/7 heavy passenger volumes under chronic staffing shortages.",
      solution: "3 Abluo Mark 2 units with automatic docking and hot-swappable batteries.",
      laborReduction: "65% labor savings",
      uptime: "98.8% SLA compliance",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/08d253528_IMG_0939.jpg",
    },
    {
      title: "Tier 1 Hospital Facility",
      vertical: "Healthcare & Clinics",
      location: "Clinical Pilot",
      challenge: "Extremely tight biohazard compliance and zero human exposure requirements.",
      solution: "Abluo Mark 2 deploying high-temperature steam and automated sanitization mist.",
      laborReduction: "0% biohazard contact",
      uptime: "99.9% sterile disinfection",
      image: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/f2eafbcd5_IMG_0966.jpg",
    },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-20 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
          Proven Deployments
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">Real-World Case Studies</h1>
        <p className="text-lg text-grayText dark:text-mutedText">
          See how commercial facilities, international transport hubs, and hospitals leverage autonomous cleaning to save costs and standardize hygiene.
        </p>
      </div>

      {/* Deployments list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {deployments.map((d) => (
          <div
            key={d.title}
            className="rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex flex-col justify-between hover:border-primary/40 transition-all duration-300 overflow-hidden"
          >
            {/* Visual Photo Banner */}
            <div className="h-56 w-full overflow-hidden relative">
              <img
                src={d.image}
                alt={d.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            <div className="p-8 space-y-8 flex-grow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full font-mono">
                    {d.vertical}
                  </span>
                  <span className="text-[10px] font-bold text-grayText dark:text-mutedText">{d.location}</span>
                </div>
                <h3 className="text-2xl font-black text-navy dark:text-white leading-snug">{d.title}</h3>
                <div className="space-y-3">
                  <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">
                    <strong>Challenge:</strong> {d.challenge}
                  </p>
                  <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">
                    <strong>Solution:</strong> {d.solution}
                  </p>
                </div>
              </div>

              {/* Metrics Sub-Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-navy/10 dark:border-white/5 pt-6">
                <div className="p-4 rounded-xl bg-lightSectionBg/50 dark:bg-darkCardSecondary/50 space-y-1">
                  <span className="block text-[10px] font-bold text-grayText dark:text-mutedText uppercase tracking-wider">
                    Cost Impact
                  </span>
                  <span className="block text-sm font-black text-successText">{d.laborReduction}</span>
                </div>
                <div className="p-4 rounded-xl bg-lightSectionBg/50 dark:bg-darkCardSecondary/50 space-y-1">
                  <span className="block text-[10px] font-bold text-grayText dark:text-mutedText uppercase tracking-wider">
                    Reliability
                  </span>
                  <span className="block text-sm font-black text-primary">{d.uptime}</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/Contact"
                  className="w-full text-center py-3 rounded-xl border border-navy/10 dark:border-white/5 hover:border-primary/50 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  Request Deployment Specs
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
