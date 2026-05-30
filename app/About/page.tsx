"use client";

import React from "react";
import Link from "next/link";
import { Users, Target, Eye, ShieldCheck, ChevronRight } from "lucide-react";

export default function AboutPage() {
  const leadership = [
    { name: "Suresh P.", role: "CEO & Co-founder", org: "Robotics & Operations" },
    { name: "Alvin H.", role: "CTO & Co-founder", org: "Autonomous Navigation" },
    { name: "Mark G.", role: "Director of Software", org: "HiveOS & Cloud Control" },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-24 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
            About Us
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white leading-tight">
            Building the Future of <span className="text-primary">Facilities Management</span>
          </h1>
          <p className="text-lg text-grayText dark:text-mutedText leading-relaxed">
            We are on a mission to redefine how the world manages commercial spaces through intelligent automation that empowers workers and elevates standards.
          </p>
          <div className="flex pt-2 gap-4">
            <Link
              href="/Investors"
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 hover:scale-[1.02] shadow-lg shadow-primary/20 transition-all flex items-center gap-1.5"
            >
              Investment Opportunities
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Brand Mission Visual */}
        <div className="lg:col-span-5 rounded-3xl border border-navy/10 dark:border-white/5 bg-lightSectionBg/30 dark:bg-darkCard/50 p-8 shadow-2xl space-y-6">
          <div className="space-y-2 flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-black text-sm text-navy dark:text-white">Our Mission</h4>
              <p className="text-xs text-grayText dark:text-mutedText leading-relaxed mt-1">
                To eliminate hazardous, repetitive work through intelligent robotics while creating new opportunities for human workers to thrive in supervisory and management roles.
              </p>
            </div>
          </div>

          <div className="space-y-2 flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-black text-sm text-navy dark:text-white">Our Vision</h4>
              <p className="text-xs text-grayText dark:text-mutedText leading-relaxed mt-1">
                A world where every commercial facility operates at peak efficiency with hospital-grade cleanliness, powered by AI that works alongside humans, not instead of them.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Team Grid */}
      <div className="space-y-12 pt-12 border-t border-navy/10 dark:border-white/5">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-navy dark:text-white tracking-tight">Our Leadership Team</h2>
          <p className="text-grayText dark:text-mutedText max-w-xl mx-auto text-xs font-semibold">
            Decades of combined experience in autonomous robotics development and enterprise operations:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadership.map((l) => (
            <div
              key={l.name}
              className="p-6 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex gap-4 items-center"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="block font-black text-sm text-navy dark:text-white">{l.name}</span>
                <span className="block text-[11px] font-bold text-primary">{l.role}</span>
                <span className="block text-[10px] text-grayText mt-0.5">{l.org}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
