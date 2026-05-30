"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2, ChevronRight } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "demo",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-20 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      {/* Hero */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest font-mono">
          Connect With Us
        </span>
        <h1 className="text-4xl md:text-6xl font-black text-navy dark:text-white">Get in Touch</h1>
        <p className="text-lg text-grayText dark:text-mutedText">
          Whether you want to schedule a live demo, explore investment rounds, partner globally, or join our robotics team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 border-t border-navy/10 dark:border-white/5">
        {/* Contact Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-navy dark:text-white">Global Offices</h2>
            <p className="text-xs text-grayText dark:text-mutedText leading-relaxed font-semibold">
              Reach out directly to our Singapore, Hong Kong, or USA facilities management advisors.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-bold text-xs text-navy dark:text-white">Singapore Headquarters</span>
                <span className="block text-xs text-grayText dark:text-mutedText mt-1">
                  10 Science Park Road, Singapore Science Park II, Singapore 117684
                </span>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-bold text-xs text-navy dark:text-white">General Inquiries</span>
                <span className="block text-xs text-primary mt-1 font-semibold hover:underline">
                  <a href="mailto:contact@hivebotics.tech">contact@hivebotics.tech</a>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7 p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-xl">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <span className="block text-[10px] font-black uppercase text-grayText dark:text-mutedText tracking-wider">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-navy/10 bg-white dark:bg-darkBg outline-none focus:border-primary text-sm font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="block text-[10px] font-black uppercase text-grayText dark:text-mutedText tracking-wider">
                    Email Address
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-navy/10 bg-white dark:bg-darkBg outline-none focus:border-primary text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-[10px] font-black uppercase text-grayText dark:text-mutedText tracking-wider">
                  Subject
                </span>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-navy/10 bg-white dark:bg-darkBg outline-none focus:border-primary text-sm font-bold text-navy dark:text-white"
                >
                  <option value="demo">Book a Live Restroom Demo</option>
                  <option value="partner">Become a Regional Partner</option>
                  <option value="investor">Investors Inquiry (Series A)</option>
                  <option value="careers">Careers Inquiry</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <span className="block text-[10px] font-black uppercase text-grayText dark:text-mutedText tracking-wider">
                  Message / Details
                </span>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your facility or query..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-navy/10 bg-white dark:bg-darkBg outline-none focus:border-primary text-sm font-semibold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-primary text-white font-bold text-xs uppercase tracking-wider hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-primary/20"
              >
                Submit Request
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-3 p-6 rounded-2xl bg-successText/10 border border-successText/20 text-xs text-successText font-semibold">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <span>Thank you! Your message has been successfully received. A Hivebotics representative will email you back within 12 hours.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
