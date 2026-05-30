"use client";

import React from "react";
import CalculatorWidget from "@/components/CalculatorWidget";
import { Calculator } from "lucide-react";

export default function ROICalculatorPage() {
  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-12 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
          <Calculator className="w-6 h-6 animate-pulse" />
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">ROI Calculator</h1>
        <p className="text-lg text-grayText dark:text-mutedText leading-relaxed">
          Estimate direct operational labor savings, break-even period, and total annual gross ROI for your commercial restroom spaces worldwide.
        </p>
      </div>

      <CalculatorWidget />
    </div>
  );
}
