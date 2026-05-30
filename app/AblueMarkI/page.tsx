"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Bot, ShieldAlert } from "lucide-react";

export default function AblueMarkI() {
  const specDetails = [
    { name: "Dimensions", value: "775mm × 510mm × 1100mm" },
    { name: "Weight (Loaded)", value: "225 KG" },
    { name: "Power Source", value: "Lithium-ion battery" },
    { name: "Runtime", value: "4-6 hours continuous" },
    { name: "Coverage Area", value: "8-12 bathrooms/cycle" },
    { name: "Cleaning Speed", value: "30-40 min/bathroom" },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-20 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
          Classic Autonomy
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">Abluo Mark 1</h1>
        <p className="text-lg text-grayText dark:text-mutedText">
          Hospital-grade disinfection. Zero human intervention. 24/7 continuous facility cleaning operations.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link
            href="/ROICalculator"
            className="px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/90 hover:scale-[1.02] shadow-lg shadow-primary/20 transition-all"
          >
            Calculate ROI
          </Link>
          <Link
            href="/Contact"
            className="px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-lightSectionBg dark:bg-darkCard hover:bg-navy/10 dark:hover:bg-white/10 text-navy dark:text-white border border-navy/10 dark:border-white/5 transition-all"
          >
            Request Brochure
          </Link>
        </div>
      </div>

      {/* Visual Photo Section */}
      <div className="rounded-3xl overflow-hidden shadow-2xl relative min-h-[400px] flex items-end">
        <img
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/0f6bc6939_IMG_0960.jpg"
          alt="Abluo Mark 1 Pilot"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none" />
        <div className="relative z-10 p-8 text-white space-y-1 w-full">
          <span className="text-[10px] font-black uppercase tracking-wider bg-primary px-3 py-1 rounded-full font-mono">
            Classic Pilot
          </span>
          <h4 className="text-xl font-black">Abluo Mark 1 Working in Facilities</h4>
          <p className="text-xs text-blue-100 max-w-md leading-relaxed">
            Delivering hospital-grade sterilization with high-temperature steam cleaning systems.
          </p>
        </div>
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-10 border-t border-navy/10 dark:border-white/5">
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-2xl font-black text-navy dark:text-white">Core Capabilities</h2>
          <p className="text-xs text-grayText dark:text-mutedText leading-relaxed font-semibold">
            Standardizing hygiene and sterilizing commercial restroom facilities with automated scheduling and tracking.
          </p>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {specDetails.map((s) => (
            <div
              key={s.name}
              className="p-5 rounded-2xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex justify-between items-center"
            >
              <span className="text-xs font-bold text-grayText dark:text-mutedText">{s.name}</span>
              <span className="text-xs font-black text-navy dark:text-white">{s.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Safety & Care */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-navy/10 dark:border-white/5">
        <div className="p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-lightSectionBg/20 dark:bg-darkCardSecondary/30 space-y-4">
          <h3 className="text-lg font-black text-navy dark:text-white">Cleaning Coverage Zones</h3>
          <ul className="grid grid-cols-2 gap-3 text-xs font-semibold text-grayText dark:text-mutedText">
            {["Toilet Bowls", "Urinals", "Sinks & Faucets", "Floors & Corners", "Mirrors", "Partitions"].map((z) => (
              <li key={z} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                {z}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-lightSectionBg/20 dark:bg-darkCardSecondary/30 space-y-4">
          <h3 className="text-lg font-black text-navy dark:text-white">Built-in Safety Sensors</h3>
          <ul className="grid grid-cols-2 gap-3 text-xs font-semibold text-grayText dark:text-mutedText">
            {["Real-time obstacle detection", "Emergency stop system", "Human presence sensors", "Auto-shutdown protocols"].map((s) => (
              <li key={s} className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-primary" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Real-World Pilot Deployments Gallery */}
      <div className="space-y-8 pt-10 border-t border-navy/10 dark:border-white/5">
        <div className="text-center md:text-left space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3 py-1 rounded-full">
            Field Proven
          </span>
          <h2 className="text-3xl font-black text-navy dark:text-white tracking-tight">
            Real-World Deployments Gallery
          </h2>
          <p className="text-sm text-grayText dark:text-mutedText max-w-2xl">
            Abluo Mark 1 has logged thousands of operational hours across major commercial facilities, transit hubs, and clinical environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/08d253528_IMG_0939.jpg",
              location: "Changi Airport pilot restroom",
              tag: "Transit Hubs",
              desc: "Navigating tight restroom corridors with precision 3D mapping and standardizing floor cleaning runs."
            },
            {
              url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/f2eafbcd5_IMG_0966.jpg",
              location: "Sengkang General Hospital clinic restroom",
              tag: "Healthcare Centres",
              desc: "Performing intensive UV disinfection cycles and high-temperature steam sanitizing on contact zones."
            },
            {
              url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/3bb46a14d_IMG_0976.jpg",
              location: "High-frequency commercial facility lobby",
              tag: "Office Plazas",
              desc: "Automated schedule execution during off-peak hours to achieve hospital-grade cleanliness with zero labor overhead."
            }
          ].map((item, idx) => (
            <div key={idx} className="group rounded-3xl overflow-hidden shadow-lg border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard hover:scale-[1.02] transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.url}
                  alt={item.location}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider bg-navy/85 text-white dark:bg-darkCard/80 px-2.5 py-1 rounded-full font-mono">
                  {item.tag}
                </span>
              </div>
              <div className="p-6 space-y-2">
                <h4 className="font-black text-sm text-navy dark:text-white group-hover:text-primary transition-colors">{item.location}</h4>
                <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
