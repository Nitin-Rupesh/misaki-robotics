"use client";

import React from "react";
import Link from "next/link";
import { Globe, Play, Newspaper, ArrowRight } from "lucide-react";

export default function NewsPress() {
  const articles = [
    {
      title: "Hivebotics Raises $5.0M Series A to Combat Commercial Cleaning Labor Crisis",
      source: "Global Robotics Daily",
      date: "March 2026",
      desc: "Venture firms back Hivebotics' hybrid RaaS deployment model as airports and hospitals face extreme facilities staffing constraints.",
    },
    {
      title: "Pilot Deployments of Abluo Mark 2 Demonstrate 65% Bathroom Labor Cost Savings",
      source: "CleanTech Magazine",
      date: "January 2026",
      desc: "Hospital-grade steaming, active force feedback, and zero-shot setups reduce RESTROOM maintenance overhead significantly.",
    },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-16 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
          Media Hub
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">News & Press</h1>
        <p className="text-lg text-grayText dark:text-mutedText">
          Follow Hivebotics' latest press announcements, robotics breakthroughs, funding updates, and live commercial pilots features.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-navy/10 dark:border-white/5">
        {articles.map((art) => (
          <div
            key={art.title}
            className="p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex flex-col justify-between h-80 hover:border-primary/40 transition-all duration-300"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] font-bold text-grayText">
                <span>{art.source}</span>
                <span>{art.date}</span>
              </div>
              <h3 className="text-xl font-black text-navy dark:text-white leading-snug">{art.title}</h3>
              <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{art.desc}</p>
            </div>
            <div className="pt-4 border-t border-navy/10 dark:border-white/5 flex justify-between items-center">
              <Link href="/PressKit" className="text-xs font-black text-primary uppercase tracking-wider flex items-center gap-1 hover:underline">
                View Brand Assets <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
