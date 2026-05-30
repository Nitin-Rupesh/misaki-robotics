"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, Terminal, HardDrive, Compass, ChevronRight } from "lucide-react";

export default function Documentation() {
  const docs = [
    { title: "Abluo Robot Quickstart Guide", desc: "Unboxing, charging, and deploying your Abluo robot for the first time.", category: "Setup" },
    { title: "HiveOS API Reference & Webhooks", desc: "Integrate navigation telemetry and cleaning reports into building management systems.", category: "Development" },
    { title: "Zero-Shot Setup Instructions", desc: "How to perform guided visual training using our companion mobile application.", category: "Configuration" },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-20 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
          Knowledge Base
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">Documentation</h1>
        <p className="text-lg text-grayText dark:text-mutedText">
          Everything you need to successfully setup, operate, deploy, and integrate Abluo autonomous restroom cleaning robots.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-navy/10 dark:border-white/5">
        {docs.map((d) => (
          <div
            key={d.title}
            className="p-6 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex flex-col justify-between h-80 hover:border-primary/40 transition-all duration-300"
          >
            <div className="space-y-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full font-mono">
                {d.category}
              </span>
              <h3 className="text-base font-black text-navy dark:text-white leading-snug">{d.title}</h3>
              <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{d.desc}</p>
            </div>
            <div className="pt-4 border-t border-navy/10 dark:border-white/5">
              <button className="text-xs font-black text-primary uppercase tracking-wider flex items-center gap-1 hover:underline">
                Read Guide <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
