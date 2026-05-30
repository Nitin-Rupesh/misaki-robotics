"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Bot, Shield, CheckCircle, Sparkles, Building, Plane, Hospital, School, ShoppingBag, Factory, ChevronRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import CalculatorWidget from "@/components/CalculatorWidget";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const environments = [
    {
      title: "Airports & Transportation Hubs",
      icon: Plane,
      photo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/08d253528_IMG_0939.jpg",
      desc: "Delivering continuous, high-frequency disinfection in transit hubs to meet stringent international sanitation guidelines.",
    },
    {
      title: "Hospitals & Healthcare Facilities",
      icon: Hospital,
      photo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/f2eafbcd5_IMG_0966.jpg",
      desc: "Ensuring hospital-grade, sterile contact surfaces and toilet bowls using advanced chemical jetting and UV-C sterilization.",
    },
    {
      title: "Commercial & Office Buildings",
      icon: Building,
      photo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/3bb46a14d_IMG_0976.jpg",
      desc: "Resolving chronic cleaning labor shortages and standardizing off-peak cleaning cycles with zero manual overhead.",
    },
    {
      title: "Shopping Malls & Public Venues",
      icon: ShoppingBag,
      photo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/eb37d72d9_Gemini_Generated_Image_capswxcapswxcaps.png",
      desc: "Navigating busy restroom facilities seamlessly alongside customers while maintaining flawless sanitation standards.",
    },
    {
      title: "Educational & School Campuses",
      icon: School,
      photo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/100211c8e_Gemini_Generated_Image_zbqnckzbqnckzbqn.png",
      desc: "Providing high-volume cleaning in large bathroom layouts with rapid cycle turnarounds and student presence safety protocols.",
    },
    {
      title: "Industrial & Mixed-Use Facilities",
      icon: Factory,
      photo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/aa540f125_Gemini_Generated_Image_m5gulwm5gulwm5gu.png",
      desc: "Heavy-duty cleaning chassis designed for heavy facilities, deep stains, and chemical-intensive sanitizing routines.",
    },
  ];

  const videos = [
    {
      title: "AI Toilet Cleaning Robot - Full Demo",
      id: "CJAWnxS1ZGA",
      desc: "Watch Abluo Mark 2 navigate, scrub, and sterilize an entire restroom facility end-to-end autonomously.",
    },
    {
      title: "Robot vs Human - Toilet Bowl Cleaning",
      id: "czN-DJeXj0Q",
      desc: "A side-by-side performance benchmark comparing automated force control scrubbing to manual labor.",
    },
    {
      title: "Robot - Sink Cleaning Demo",
      id: "HwibAW55_xo",
      desc: "Witness how our 6 DOF force-sensitive arm scrubs faucets and mirrors without scratching surfaces.",
    },
  ];

  return (
    <div className="w-full relative overflow-hidden bg-lightBg dark:bg-darkBg transition-colors duration-300">
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center justify-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black bg-primary/10 dark:bg-primary/20 text-primary border border-primary/20 uppercase tracking-widest font-mono mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-primary" />
          Series A Raise Open: $5.0M
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-navy dark:text-white leading-[1.05] max-w-5xl"
        >
          Enter a New Era of <span className="text-primary">AI Robotics</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-grayText dark:text-mutedText max-w-3xl mt-6 leading-relaxed"
        >
          AI-powered autonomous cleaning robot designed for high-traffic facilities — airports, hospitals, schools, and commercial buildings. Redefining facilities management with Abluo, powered by HiveOS.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mt-10 w-full sm:w-auto"
        >
          <Link
            href="/ROICalculator"
            className="px-8 py-4 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 hover:scale-[1.02] shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2"
          >
            Calculate Your Savings
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/Product"
            className="px-8 py-4 rounded-xl font-bold text-sm bg-lightSectionBg dark:bg-darkCard hover:bg-navy/10 dark:hover:bg-white/10 text-navy dark:text-white border border-navy/10 dark:border-white/5 transition-all flex items-center justify-center"
          >
            View Specifications
          </Link>
          <Link
            href="/Contact"
            className="px-8 py-4 rounded-xl font-bold text-sm bg-navy dark:bg-white text-white dark:text-navy hover:scale-[1.02] transition-all flex items-center justify-center"
          >
            Request a Demo
          </Link>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-5xl mt-20"
        >
          {[
            { metric: "60-70%", label: "Direct Labor Reduction" },
            { metric: "~40 Mins", label: "Restroom Cleaning Cycle" },
            { metric: "Series A Open", label: "$5.0M Funding TAM Opportunities" },
          ].map((item) => (
            <motion.div
              key={item.label}
              variants={itemVariants}
              className="p-6 rounded-2xl border border-navy/10 dark:border-white/5 bg-white/50 dark:bg-darkCard/50 backdrop-blur-sm shadow-md"
            >
              <span className="block text-3xl font-black tracking-tight text-primary">
                {item.metric}
              </span>
              <span className="block text-xs font-bold uppercase tracking-wider text-grayText dark:text-mutedText mt-2">
                {item.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Next-Generation Restroom Automation */}
      <section className="py-24 px-6 bg-lightSectionBg dark:bg-darkCardSecondary/20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3.5 py-1 rounded-full">
              Next-Generation Automation
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-navy dark:text-white tracking-tight">
              Next-Generation Restroom Automation
            </h2>
            <p className="text-grayText dark:text-mutedText max-w-2xl mx-auto text-sm md:text-base font-semibold leading-relaxed">
              Organizations can maintain reliable hygiene standards with greater operational visibility and control — powered by **HiveOS**, our proprietary advanced AI operating system.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Robot Image Visual Column */}
            <div className="lg:col-span-5 rounded-3xl overflow-hidden shadow-2xl relative min-h-[450px] flex items-end">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/eb37d72d9_Gemini_Generated_Image_capswxcapswxcaps.png"
                alt="Abluo Mark 2 Robot Render"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
              <div className="relative z-10 p-8 text-white space-y-2 w-full">
                <span className="inline-block text-[10px] font-black tracking-wider uppercase bg-primary px-3 py-1 rounded-full font-mono">
                  Autonomous 3D Lidar Stack
                </span>
                <h4 className="text-2xl font-black">Abluo Mark 2 Flagship</h4>
                <p className="text-xs text-blue-100 max-w-xs leading-relaxed">
                  Engineered with 6 degrees of freedom force-sensitive controls for sterile, streak-free restroom disinfection.
                </p>
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  title: "60-70% Labor Reduction",
                  desc: "Chronical facility labor shortages solved through reliable, automated scheduling and 24/7 cycles.",
                },
                {
                  title: "~40 Mins Cleaning Cycle",
                  desc: "High-efficiency, deep cleaning of all commercial restroom toilets, urinals, floors, and sinks.",
                },
                {
                  title: "Swappable Batteries (3-6 Hours)",
                  desc: "Extended operational runtimes of up to 6 hours. Zero-downtime hot swap modules completed in under 30 seconds.",
                },
                {
                  title: "6 DOF Industrial Arm",
                  desc: "Highly flexible force-sensitive robotic arm mimicking human hand dexterity to polish sinks and scrub bowls gently.",
                },
              ].map((highlight) => (
                <div
                  key={highlight.title}
                  className="p-6 rounded-2xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md space-y-2 hover:border-primary/40 transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <h4 className="font-black text-sm text-navy dark:text-white pt-2">{highlight.title}</h4>
                  <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{highlight.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Abluo Mark 2 in Action (Videos Section) */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3.5 py-1 rounded-full">
            Video Demonstrations
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-navy dark:text-white tracking-tight">
            Abluo Mark 2 in Action
          </h2>
          <p className="text-grayText dark:text-mutedText max-w-xl mx-auto text-sm font-semibold">
            See how Abluo performs intensive sanitizing runs in real facility environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videos.map((vid) => (
            <div key={vid.id} className="group rounded-3xl overflow-hidden border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-lg flex flex-col justify-between">
              <div className="relative aspect-video bg-black overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${vid.id}`}
                  title={vid.title}
                  className="w-full h-full border-0 absolute inset-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-6 space-y-2">
                <h4 className="font-black text-sm text-navy dark:text-white group-hover:text-primary transition-colors flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 fill-primary text-primary" />
                  {vid.title}
                </h4>
                <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{vid.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ideal Environments */}
      <section className="py-24 px-6 bg-lightSectionBg dark:bg-darkCardSecondary/20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3.5 py-1 rounded-full">
              Ideal Facilities
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-navy dark:text-white tracking-tight">
              Ideal Environments & Deployment Zones
            </h2>
            <p className="text-grayText dark:text-mutedText max-w-2xl mx-auto text-sm font-semibold">
              Abluo is custom-engineered for facilities requiring continuous, heavy-duty, high-frequency, and hospital-grade sanitization standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {environments.map((env, idx) => (
              <div key={idx} className="group rounded-3xl overflow-hidden shadow-lg border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard hover:scale-[1.02] transition-all duration-300">
                <div className="relative h-56 overflow-hidden bg-navy">
                  <img
                    src={env.photo}
                    alt={env.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider bg-navy/85 text-white dark:bg-darkCard/80 px-2.5 py-1 rounded-full font-mono flex items-center gap-1.5">
                    <env.icon className="w-3.5 h-3.5 text-primary" />
                    Deployment Target
                  </span>
                </div>
                <div className="p-6 space-y-2">
                  <h4 className="font-black text-sm text-navy dark:text-white group-hover:text-primary transition-colors">{env.title}</h4>
                  <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{env.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cleaning Zones & Capabilities */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3.5 py-1 rounded-full">
            Full Sanitation Coverage
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-navy dark:text-white tracking-tight">
            Cleaning Zones & Capabilities
          </h2>
          <p className="text-grayText dark:text-mutedText max-w-xl mx-auto text-sm font-semibold">
            Deploying professional streak-free scrubbing and hot-temperature steaming across all critical restroom surfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {[
            {
              title: "Toilet Bowls",
              desc: "Deep consistent scrubbing, stain scaling, and chemical jetting.",
            },
            {
              title: "Urinals",
              desc: "Pressurized chemical misting, scrubbing, and comprehensive target cleaning.",
            },
            {
              title: "Sinks & Faucets",
              desc: "Force-controlled faucet buffing, hardwater spot removal, and water suction.",
            },
            {
              title: "Floors & Corners",
              desc: "High-temperature steam extraction, vacuuming, and automated blow-dry slip safety.",
            },
            {
              title: "Mirrors & Partitions",
              desc: "Streak-free polishing, fingerprint washing, and surface buffing.",
            },
          ].map((zone, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md flex flex-col justify-between hover:border-primary/30 transition-all"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-black font-mono">
                  0{idx + 1}
                </div>
                <h4 className="font-black text-sm text-navy dark:text-white">{zone.title}</h4>
                <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{zone.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Core Features */}
      <section className="py-24 px-6 bg-lightSectionBg dark:bg-darkCardSecondary/20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3.5 py-1 rounded-full">
              Engineering Excellence
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-navy dark:text-white tracking-tight">
              Abluo Core Technologies
            </h2>
            <p className="text-grayText dark:text-mutedText max-w-xl mx-auto text-sm font-semibold">
              Proprietary robotic systems designed for non-stop autonomous operation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Class-Leading 3D SLAM",
                desc: "Indoor mapping using 3D LiDAR. Continuously analyzes commercial layouts to construct optimal paths and bypass human objects safely.",
              },
              {
                title: "Non-Stop Uptime Swap",
                desc: "Equipped with swappable high-capacity lithium-ion modules completed in under 30 seconds to maintain 24/7 continuous operations.",
              },
              {
                title: "Optional Docking Base",
                desc: "Enables fully autonomous refilling. Automatically recharge battery systems, empty grey wastewater tanks, and reload chemical solutions.",
              },
            ].map((feat, idx) => (
              <div key={idx} className="p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-lg space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <h4 className="font-black text-lg text-navy dark:text-white">{feat.title}</h4>
                <p className="text-xs text-grayText dark:text-mutedText leading-relaxed font-semibold">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications Table */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3.5 py-1 rounded-full">
            Compare Models
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-navy dark:text-white">
            Technical Specifications Comparison
          </h2>
          <p className="text-grayText dark:text-mutedText max-w-xl mx-auto text-sm font-semibold">
            See side-by-side performance benchmarks between Abluo Mark 1 (Classic) and Abluo Mark 2 (Flagship).
          </p>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-navy/10 dark:border-white/5 shadow-2xl">
          <table className="w-full text-left border-collapse bg-white dark:bg-darkCard text-xs md:text-sm">
            <thead>
              <tr className="border-b border-navy/10 dark:border-white/10 bg-lightSectionBg/50 dark:bg-darkCardSecondary/50 font-bold text-navy dark:text-white">
                <th className="p-5 font-black uppercase">Specification</th>
                <th className="p-5 font-black uppercase">Abluo Mark 1 (Classic)</th>
                <th className="p-5 font-black uppercase text-primary">Abluo Mark 2 (Flagship)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/10 dark:divide-white/5 text-grayText dark:text-mutedText">
              <tr>
                <td className="p-5 font-bold text-navy dark:text-white">Physical Dimensions</td>
                <td className="p-5 font-semibold">775mm × 510mm × 1100mm</td>
                <td className="p-5 font-semibold text-primary font-bold">775mm × 510mm × 1100mm</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-navy dark:text-white">Weight (Loaded)</td>
                <td className="p-5 font-semibold">225 KG</td>
                <td className="p-5 font-semibold text-primary font-bold">225 KG</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-navy dark:text-white">Robotic Manipulator</td>
                <td className="p-5 font-semibold">Basic linear clean head</td>
                <td className="p-5 font-semibold text-primary font-bold">6 DOF force-sensitive arm</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-navy dark:text-white">Navigation System</td>
                <td className="p-5 font-semibold">2D LiDAR avoidance</td>
                <td className="p-5 font-semibold text-primary font-bold">3D LiDAR & SLAM navigation</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-navy dark:text-white">Battery Uptime (Continuous)</td>
                <td className="p-5 font-semibold">4-6 hours</td>
                <td className="p-5 font-semibold text-primary font-bold">3 hours per swap module</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-navy dark:text-white">Coverage Area</td>
                <td className="p-5 font-semibold">8-12 bathrooms per cycle</td>
                <td className="p-5 font-semibold text-primary font-bold">8-12 bathrooms per cycle</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-navy dark:text-white">Average Cleaning Speed</td>
                <td className="p-5 font-semibold">30-40 min / restroom</td>
                <td className="p-5 font-semibold text-primary font-bold">30-40 min / restroom</td>
              </tr>
              <tr>
                <td className="p-5 font-bold text-navy dark:text-white">Built-In Safety</td>
                <td className="p-5 font-semibold">Obstacle detection, E-stop</td>
                <td className="p-5 font-semibold text-primary font-bold">LiDAR human proximity presence, auto-shutdown</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-24 px-6 bg-lightSectionBg dark:bg-darkCardSecondary/20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3.5 py-1 rounded-full">
              Financial Dashboard
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-navy dark:text-white">
              Calculate Your ROI
            </h2>
            <p className="text-grayText dark:text-mutedText max-w-xl mx-auto text-sm font-semibold">
              Input your facility dimensions and configure the automated system to get live savings reports.
            </p>
          </div>

          <CalculatorWidget />
        </div>
      </section>
    </div>
  );
}
