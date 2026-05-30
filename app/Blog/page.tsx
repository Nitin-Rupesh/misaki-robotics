"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";

export default function Blog() {
  const posts = [
    {
      title: "Addressing the Facilities Management Labor Shortage with Automation",
      date: "March 20, 2026",
      desc: "An in-depth look at why commercial buildings struggle to hire restroom cleaning personnel and how robotics bridges the gap.",
    },
    {
      title: "How Active Force Feedback Improves Robotic Cleaning Uptime",
      date: "February 12, 2026",
      desc: "Technical details on how our tactile sensor controllers avoid damaging porcelain fixtures while scrubbing thoroughly.",
    },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-16 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
          Insights
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">Hivebotics Blog</h1>
        <p className="text-lg text-grayText dark:text-mutedText">
          Stay informed on advanced robotics, machine vision, facilities management news, and strategic automated deployment playbooks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-navy/10 dark:border-white/5">
        {posts.map((post) => (
          <div
            key={post.title}
            className="p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex flex-col justify-between h-80 hover:border-primary/40 transition-all duration-300"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[10px] font-bold text-grayText">
                <Calendar className="w-3.5 h-3.5" />
                <span>{post.date}</span>
              </div>
              <h3 className="text-xl font-black text-navy dark:text-white leading-snug">{post.title}</h3>
              <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{post.desc}</p>
            </div>
            <div className="pt-4 border-t border-navy/10 dark:border-white/5">
              <button className="text-xs font-black text-primary uppercase tracking-wider flex items-center gap-1 hover:underline">
                Read Article <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
