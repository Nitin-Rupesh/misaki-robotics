"use client";

import React, { useState } from "react";
import { Briefcase, CheckCircle2, ChevronRight } from "lucide-react";

export default function Careers() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const jobs = [
    { title: "Senior Robotics Navigation Engineer", dept: "Engineering", loc: "Singapore Hub" },
    { title: "Full-Stack Software Engineer (HiveOS Platform)", dept: "Software", loc: "Singapore Hub" },
    { title: "Technical Deployment Specialist", dept: "Operations", loc: "USA / EU Field" },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-20 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
          Join Us
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">Build the Future of Robotics</h1>
        <p className="text-lg text-grayText dark:text-mutedText">
          Solve one of the most challenging automation problems. Help us design and scale real-world commercial cleaning systems.
        </p>
      </div>

      {/* Jobs list */}
      <div className="space-y-6 pt-10 border-t border-navy/10 dark:border-white/5">
        <h2 className="text-2xl font-black text-navy dark:text-white tracking-tight">Open Opportunities</h2>
        <div className="space-y-3">
          {jobs.map((j) => (
            <div
              key={j.title}
              className="p-5 rounded-2xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard hover:bg-lightSectionBg dark:hover:bg-darkCardSecondary shadow-sm flex items-center justify-between transition-colors gap-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-bold text-xs text-navy dark:text-white">{j.title}</span>
                  <span className="block text-[10px] text-grayText mt-0.5">{j.dept} • {j.loc}</span>
                </div>
              </div>
              <button className="px-4 py-2 rounded-xl bg-primary text-white font-bold text-[10px] uppercase tracking-wider hover:bg-primary/95 transition-all flex items-center gap-1 flex-shrink-0">
                Apply Now <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
