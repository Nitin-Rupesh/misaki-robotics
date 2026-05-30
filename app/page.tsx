"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Bot, Shield, CheckCircle, TrendingUp, Users } from "lucide-react";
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
          <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
          Series A Raise Open: $5.0M
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-navy dark:text-white leading-[1.05] max-w-4xl"
        >
          Enter a New Era of <span className="text-primary">AI Robotics</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-grayText dark:text-mutedText max-w-2xl mt-6 leading-relaxed"
        >
          Redefining facilities management with Abluo — the world's most advanced autonomous restroom cleaning robot, powered by HiveOS.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto"
        >
          <Link
            href="/Investors"
            className="px-8 py-4 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 hover:scale-[1.02] shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2"
          >
            View Investment Opportunity
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/Contact"
            className="px-8 py-4 rounded-xl font-bold text-sm bg-lightSectionBg dark:bg-darkCard hover:bg-navy/10 dark:hover:bg-white/10 text-navy dark:text-white border border-navy/10 dark:border-white/5 transition-all flex items-center justify-center"
          >
            Watch Demo & Contact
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
            { metric: "Multi-Continent", label: "Active Deployments" },
            { metric: "200+ Facility", label: "Commercial Pipeline" },
            { metric: "Series A Open", label: "$5.0M Funding Pool" },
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

      {/* Meet Abluo Mark 2 (Core Product Feature Grid) */}
      <section className="py-24 px-6 bg-lightSectionBg dark:bg-darkCardSecondary/20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono bg-primary/10 px-3.5 py-1 rounded-full">
              Next-Generation Robot
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-navy dark:text-white tracking-tight">
              Meet Abluo Mark 2
            </h2>
            <p className="text-grayText dark:text-mutedText max-w-xl mx-auto text-sm font-semibold">
              The premium, 6-DOF robotic arm restroom cleaner built for high-traffic public spaces.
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
                <h4 className="text-2xl font-black">Abluo Mark 2</h4>
                <p className="text-xs text-blue-100 max-w-xs leading-relaxed">
                  Engineered with 6 degrees of freedom force-sensitive controls for sterile, streak-free restroom disinfection.
                </p>
              </div>
            </div>

            {/* Core Features list */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  title: "60-70% Labor Reduction",
                  desc: "Combats cleaning staff shortages by automating scrubbing, vacuuming, and jetting.",
                },
                {
                  title: "Full 3D LiDAR & SLAM",
                  desc: "Continuous autonomous environment scanning and route planning around human movements.",
                },
                {
                  title: "Hot-Swappable Batteries",
                  desc: "Extended uptime of up to 4-6 hours with convenient quick-swap battery modules.",
                },
                {
                  title: "Guided Zero-Shot Setup",
                  desc: "Deployment setup in under 20 minutes with our AI-powered visual environment training.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="p-6 rounded-2xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-md space-y-2 hover:border-primary/40 transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Shield className="w-4 h-4" />
                  </div>
                  <h4 className="font-black text-sm text-navy dark:text-white pt-2">{feature.title}</h4>
                  <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-12">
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
      </section>
    </div>
  );
}
