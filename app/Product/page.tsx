"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Cpu, Play, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";

export default function ProductLanding() {
  const specs = [
    { label: "Dimensions", value: "775mm × 510mm × 1100mm" },
    { label: "Weight (Loaded)", value: "225 KG" },
    { label: "Power Source", value: "Lithium-ion battery" },
    { label: "Runtime", value: "4-6 hours continuous" },
    { label: "Coverage Area", value: "8-12 bathrooms/cycle" },
    { label: "Cleaning Speed", value: "30-40 min/bathroom" },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-24 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      {/* Product Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
            New Release — March 2026
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white leading-tight">
            Abluo <span className="text-primary">Mark 2</span> AI Restroom Cleaner
          </h1>
          <p className="text-lg text-grayText dark:text-mutedText leading-relaxed">
            Discover the Abluo autonomous bathroom cleaning robot. Designed for high-frequency, hospital-grade disinfection across airports, malls, and healthcare facilities.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/ROICalculator"
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 hover:scale-[1.02] shadow-lg shadow-primary/20 transition-all flex items-center gap-1.5"
            >
              Calculate Your Savings
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/Contact"
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-lightSectionBg dark:bg-darkCard hover:bg-navy/10 dark:hover:bg-white/10 text-navy dark:text-white border border-navy/10 dark:border-white/5 transition-all"
            >
              Request a Live Demo
            </Link>
          </div>
        </div>

        {/* Product Visual Mockup */}
        <div className="lg:col-span-5 rounded-3xl overflow-hidden shadow-2xl relative min-h-[400px] flex items-end">
          <img
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/0974c6dd9_Gemini_Generated_Image_kwoutykwoutykwou.png"
            alt="Abluo Mark 2 Industrial Clean Render"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
          <div className="relative z-10 p-8 text-white space-y-2 w-full">
            <span className="inline-block text-[10px] font-black tracking-wider uppercase bg-primary px-3 py-1 rounded-full font-mono">
              6 DOF Robot Arm
            </span>
            <h4 className="text-2xl font-black">Autonomous Restroom Robot</h4>
            <p className="text-xs text-blue-100 max-w-xs leading-relaxed">
              Industrial steaming, vacuuming, and disinfection systems.
            </p>
          </div>
        </div>
      </div>

      {/* Specifications Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-12 border-t border-navy/10 dark:border-white/5">
        <div className="lg:col-span-4 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3 py-1 rounded-full">
            Detailed Specs
          </span>
          <h2 className="text-3xl font-black text-navy dark:text-white tracking-tight">
            Technical Specifications
          </h2>
          <p className="text-xs text-grayText dark:text-mutedText leading-relaxed font-semibold">
            Every Abluo Mark 2 is engineered to perform critical sanitation tasks safely, reliably, and continuously.
          </p>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="p-5 rounded-2xl border border-navy/10 dark:border-white/5 bg-lightSectionBg/30 dark:bg-darkCard/50 flex justify-between items-center"
            >
              <span className="text-xs font-bold text-grayText dark:text-mutedText">{spec.label}</span>
              <span className="text-xs font-black text-navy dark:text-white">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Product Cleaning Zones */}
      <div className="space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3.5 py-1 rounded-full">
            End-To-End Sanitation
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-navy dark:text-white tracking-tight">
            Cleaning Zones & Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Toilet Bowls & Urinals",
              features: [
                "Streak-free hardwater scrub",
                "Chemical jet disinfectant mist",
                "Hospital-grade UV sterilization",
              ],
            },
            {
              title: "Sinks & Sinks Mirrors",
              features: [
                "Fingerprint & spot removal",
                "Faucet cleaning and buffing",
                "Water suction & air-dry",
              ],
            },
            {
              title: "Floors & Corners",
              features: [
                "Hot-temperature steam clean",
                "Vacuum extraction & wipe",
                "Dry-cycle blow-dry to avoid slips",
              ],
            },
          ].map((zone) => (
            <div
              key={zone.title}
              className="p-6 rounded-2xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-black text-sm text-navy dark:text-white">{zone.title}</h4>
              <ul className="space-y-2.5">
                {zone.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-xs font-semibold text-grayText dark:text-mutedText">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Product Model Comparison */}
      <div className="space-y-8 pt-12 border-t border-navy/10 dark:border-white/5">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3 py-1 rounded-full">
            Choose Your Tier
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-navy dark:text-white tracking-tight">
            Abluo Model Lineup
          </h2>
          <p className="text-sm text-grayText dark:text-mutedText max-w-xl mx-auto">
            From field-tested classic reliability to state-of-the-art AI-driven force control, choose the model that fits your operational scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mark 1 Card */}
          <div className="group rounded-3xl overflow-hidden border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-lg flex flex-col justify-between">
            <div>
              <div className="relative h-72 overflow-hidden">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/0f6bc6939_IMG_0960.jpg"
                  alt="Abluo Mark 1"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 text-xs font-bold uppercase tracking-wider bg-navy/90 text-white dark:bg-darkCard/90 px-3 py-1 rounded-full font-mono">
                  Standard Version
                </span>
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-black text-navy dark:text-white">Abluo Mark 1</h3>
                <p className="text-sm text-grayText dark:text-mutedText leading-relaxed">
                  The standard pilot restroom cleaner. Ideal for baseline automated facility cleaning schedules, standard floor scrubbing, and reliable steam-disinfection.
                </p>
                <ul className="space-y-2 text-xs font-semibold text-grayText dark:text-mutedText">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    Autonomous sanitizing cycles
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    High-temperature steam disinfectant
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    Basic obstacle avoidance sensors
                  </li>
                </ul>
              </div>
            </div>
            <div className="p-8 pt-0">
              <Link
                href="/AblueMarkI"
                className="w-full text-center py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-lightSectionBg dark:bg-darkCardSecondary hover:bg-navy/10 dark:hover:bg-white/10 text-navy dark:text-white border border-navy/10 dark:border-white/5 transition-all block"
              >
                View Mark 1 Details
              </Link>
            </div>
          </div>

          {/* Mark 2 Card */}
          <div className="group rounded-3xl overflow-hidden border border-primary/30 dark:border-primary/20 bg-white dark:bg-darkCard shadow-xl flex flex-col justify-between relative">
            <span className="absolute top-4 right-4 z-10 text-[10px] font-black uppercase tracking-wider bg-primary text-white px-3 py-1 rounded-full font-mono shadow-md">
              Flagship
            </span>
            <div>
              <div className="relative h-72 overflow-hidden">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/100211c8e_Gemini_Generated_Image_zbqnckzbqnckzbqn.png"
                  alt="Abluo Mark 2"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 text-xs font-bold uppercase tracking-wider bg-primary text-white px-3 py-1 rounded-full font-mono">
                  6 DOF AI Edition
                </span>
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-black text-navy dark:text-white flex items-center gap-2">
                  Abluo Mark 2
                  <span className="text-xs py-0.5 px-2 bg-primary/10 text-primary border border-primary/20 rounded font-mono font-bold uppercase">New</span>
                </h3>
                <p className="text-sm text-grayText dark:text-mutedText leading-relaxed">
                  Next-generation flagship. Features a 6 DOF robotic arm, high-precision force feedback controllers, 3D SLAM navigation, and autonomous replenishment docking.
                </p>
                <ul className="space-y-2 text-xs font-semibold text-grayText dark:text-mutedText">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    6 Degrees-of-Freedom robotic manipulator
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    True 3D SLAM navigation & LiDAR tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    Auto-replenishment & self-charging dock
                  </li>
                </ul>
              </div>
            </div>
            <div className="p-8 pt-0">
              <Link
                href="/AblueMarkII"
                className="w-full text-center py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/90 hover:scale-[1.02] shadow-lg shadow-primary/20 transition-all block"
              >
                Explore Mark 2 Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
