"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Cpu, BatteryCharging, Power, ShieldAlert, Award } from "lucide-react";

export default function AblueMarkII() {
  const specDetails = [
    { name: "Robotic Arm System", value: "6 DOF (Degrees of Freedom) Arm" },
    { name: "Navigation Technology", value: "3D SLAM & 3D LiDAR" },
    { name: "Power System", value: "Hot-Swappable Battery Modules" },
    { name: "Uptime Capabilities", value: "24/7 Continuous Cleaning cycles" },
    { name: "Labor Overhead Savings", value: "60-70% reduction in labor cost" },
    { name: "Docking Base (Optional)", value: "Auto-recharge, refill & replenish" },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-20 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
          Product of the Year
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">Abluo Mark 2</h1>
        <p className="text-lg text-grayText dark:text-mutedText">
          Next-Generation Restroom Automation powered by **HiveOS** - our proprietary advanced AI operating system.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link
            href="/ROICalculator"
            className="px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-primary text-white hover:bg-primary/90 hover:scale-[1.02] shadow-lg shadow-primary/20 transition-all"
          >
            Calculate Savings
          </Link>
          <Link
            href="/Contact"
            className="px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-lightSectionBg dark:bg-darkCard hover:bg-navy/10 dark:hover:bg-white/10 text-navy dark:text-white border border-navy/10 dark:border-white/5 transition-all"
          >
            Book Demo Run
          </Link>
        </div>
      </div>

      {/* Visual Photo Section */}
      <div className="rounded-3xl overflow-hidden shadow-2xl relative min-h-[400px] flex items-end">
        <img
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/100211c8e_Gemini_Generated_Image_zbqnckzbqnckzbqn.png"
          alt="Abluo Mark 2 Next-Gen Render"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none" />
        <div className="relative z-10 p-8 text-white space-y-1 w-full">
          <span className="text-[10px] font-black uppercase tracking-wider bg-primary px-3 py-1 rounded-full font-mono">
            Next-Gen Flagship
          </span>
          <h4 className="text-xl font-black">Abluo Mark 2 Flagship Robot</h4>
          <p className="text-xs text-blue-100 max-w-md leading-relaxed">
            Engineered with deep learning, true 3D SLAM navigation, and real-time active force feedback controllers.
          </p>
        </div>
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-10 border-t border-navy/10 dark:border-white/5">
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-2xl font-black text-navy dark:text-white">Proprietary AI Features</h2>
          <p className="text-xs text-grayText dark:text-mutedText leading-relaxed font-semibold">
            Equipped with 3D depth cameras and active force feedback controllers, Abluo Mark 2 handles restroom disinfection cleanly and gently.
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

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-navy/10 dark:border-white/5">
        {[
          {
            title: "True 3D SLAM",
            desc: "Continuous environmental analysis with high-accuracy LiDAR mapping to work seamlessly around people.",
            icon: Cpu,
          },
          {
            title: "Zero-Downtime Swap",
            desc: "Batteries can be hot-swapped in under 30 seconds for non-stop facility cleaning operations.",
            icon: BatteryCharging,
          },
          {
            title: "Automatic Replenish",
            desc: "Returns to docking station autonomously to recharge, flush waste water, and reload chemical mist solutions.",
            icon: Power,
          },
        ].map((feat) => (
          <div
            key={feat.title}
            className="p-6 rounded-3xl border border-navy/10 dark:border-white/5 bg-lightSectionBg/20 dark:bg-darkCardSecondary/30 space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <feat.icon className="w-5 h-5" />
            </div>
            <h4 className="font-black text-sm text-navy dark:text-white">{feat.title}</h4>
            <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>

      {/* Design & Engineering Gallery */}
      <div className="space-y-8 pt-10 border-t border-navy/10 dark:border-white/5">
        <div className="text-center md:text-left space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3 py-1 rounded-full">
            Technical Precision
          </span>
          <h2 className="text-3xl font-black text-navy dark:text-white tracking-tight">
            Design & Engineering Gallery
          </h2>
          <p className="text-sm text-grayText dark:text-mutedText max-w-2xl">
            Peek under the hood of our next-generation restroom automation system designed for heavy commercial use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/eb37d72d9_Gemini_Generated_Image_capswxcapswxcaps.png",
              title: "6 DOF Precision Manipulator",
              tag: "Robotics",
              desc: "Equipped with active force-feedback and automated quick-change tools to clean faucets, bowls, and flat surfaces."
            },
            {
              url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/0974c6dd9_Gemini_Generated_Image_kwoutykwoutykwou.png",
              title: "Active Restroom Disinfection",
              tag: "Sanitation",
              desc: "Deploying high-frequency UV-C sterilization arrays and pressurized steam nozzles to eliminate 99.99% of pathogens."
            },
            {
              url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/aa540f125_Gemini_Generated_Image_m5gulwm5gulwm5gu.png",
              title: "Autonomous Navigation Chassis",
              tag: "HiveOS",
              desc: "Powered by 3D LiDAR sensors and real-time environment mapping to navigate safely alongside commercial patrons."
            }
          ].map((item, idx) => (
            <div key={idx} className="group rounded-3xl overflow-hidden shadow-lg border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard hover:scale-[1.02] transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider bg-navy/85 text-white dark:bg-darkCard/80 px-2.5 py-1 rounded-full font-mono">
                  {item.tag}
                </span>
              </div>
              <div className="p-6 space-y-2">
                <h4 className="font-black text-sm text-navy dark:text-white group-hover:text-primary transition-colors">{item.title}</h4>
                <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
