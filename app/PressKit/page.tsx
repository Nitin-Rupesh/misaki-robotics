"use client";

import React from "react";
import { Download, FileText, Image, Globe, ChevronRight } from "lucide-react";

export default function PressKit() {
  const assets = [
    { name: "Hivebotics Corporate Branding Pack", type: "SVGs / PNGs", size: "12.4 MB" },
    { name: "Abluo Mark 2 High-Res Renders", type: "JPGs", size: "45.1 MB" },
    { name: "Executive Team Headshots & Bios", type: "PDF / DOCX", size: "5.8 MB" },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-20 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
          Brand Assets
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">Press Kit & Media Assets</h1>
        <p className="text-lg text-grayText dark:text-mutedText">
          Download vector logos, official product renders, corporate brochures, executive biographies, and brand guidelines.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-navy/10 dark:border-white/5">
        {assets.map((as) => (
          <div
            key={as.name}
            className="p-6 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex flex-col justify-between h-80 hover:border-primary/40 transition-all duration-300"
          >
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <Image className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-navy dark:text-white leading-snug">{as.name}</h3>
              <span className="block text-[10px] text-grayText font-bold font-mono">{as.type} • {as.size}</span>
            </div>
            <div className="pt-4 border-t border-navy/10 dark:border-white/5">
              <button className="w-full py-3 rounded-xl bg-primary text-white font-bold text-xs uppercase tracking-wider hover:bg-primary/95 transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-primary/15">
                <Download className="w-4 h-4" /> Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
