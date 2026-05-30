"use client";

import React from "react";
import Link from "next/link";
import { Cpu, HardDrive, Compass, Server, CheckCircle2, ChevronRight } from "lucide-react";

export default function TechnologyPage() {
  const features = [
    {
      title: "HiveOS AI Perception Stack",
      desc: "Fuses inputs from 3D LiDAR, depth cameras, and tactile force controllers for gentle, highly precise scrubbing action.",
      icon: Cpu,
    },
    {
      title: "3D SLAM Indoor Navigation",
      desc: "Continuously maps environments and plans paths safely around people in highly volatile restroom facilities.",
      icon: Compass,
    },
    {
      title: "Zero-Shot Setup System",
      desc: "Allows the robot to understand fixtures and generate paths automatically. Redefines setup times from days to under 20 minutes.",
      icon: Server,
    },
    {
      title: "Compounding Data Moats",
      desc: "Fleet learning gathers edge cases from diverse facilities, compounding deployment reliability over time.",
      icon: HardDrive,
    },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-24 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
            Platform Autonomy
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white leading-tight">
            Autonomy Infrastructure for <span className="text-primary">Intelligent Facilities</span>
          </h1>
          <p className="text-lg text-grayText dark:text-mutedText leading-relaxed">
            Propelling commercial cleaning automation forward with HiveOS and plug-and-play setup systems.
          </p>
          <div className="flex pt-2">
            <Link
              href="/ZeroShotSetup"
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 hover:scale-[1.02] shadow-lg shadow-primary/20 transition-all flex items-center gap-1.5"
            >
              Explore Zero-Shot Setup
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Animated Stack Panel Mockup */}
        <div className="lg:col-span-5 rounded-3xl border border-navy/10 dark:border-white/5 bg-lightSectionBg/30 dark:bg-darkCard/50 p-8 shadow-2xl space-y-4">
          <h4 className="font-black text-base text-navy dark:text-white uppercase tracking-wider">
            Autonomous Setup Flow
          </h4>
          <div className="space-y-3">
            {[
              { step: "01", name: "Robot scans environment" },
              { step: "02", name: "AI labels fixture types" },
              { step: "03", name: "Operator approves path" },
              { step: "04", name: "Press deploy (under 20m)" },
            ].map((s) => (
              <div key={s.step} className="flex items-center gap-4 p-3 rounded-xl bg-white dark:bg-darkBg shadow-sm border border-navy/5 dark:border-white/5">
                <span className="text-xs font-black text-primary bg-primary/10 w-7 h-7 rounded-lg flex items-center justify-center">
                  {s.step}
                </span>
                <span className="text-xs font-bold text-navy dark:text-white">{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tech Cards Section */}
      <div className="space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-navy dark:text-white tracking-tight">
            How We Achieve Complete Autonomy
          </h2>
          <p className="text-grayText dark:text-mutedText max-w-lg mx-auto text-xs font-semibold">
            Hivebotics is building a scalable operating system that extends from restroom cleaning to adjacent building security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feat) => (
            <div
              key={feat.title}
              className="p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex gap-5 items-start"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <feat.icon className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h4 className="font-black text-sm text-navy dark:text-white">{feat.title}</h4>
                <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
