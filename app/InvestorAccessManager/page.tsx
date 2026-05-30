"use client";

import React, { useState } from "react";
import { UserCheck, Lock, CheckCircle2, ChevronRight } from "lucide-react";

export default function InvestorAccessManager() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 px-6 max-w-4xl mx-auto space-y-12 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
          <UserCheck className="w-6 h-6 animate-pulse" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-navy dark:text-white">Investor Access Manager</h1>
        <p className="text-sm text-grayText dark:text-mutedText leading-relaxed max-w-xl mx-auto font-semibold">
          Authorized venture fund analysts and seed round partners registry portal. Verify or request dataroom permissions.
        </p>
      </div>

      <div className="p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-xl max-w-md mx-auto space-y-6">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <span className="block text-[10px] font-black uppercase text-grayText tracking-wider">
                Enter Registration Email
              </span>
              <input
                type="email"
                placeholder="analyst@venturefund.com"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-navy/10 bg-lightSectionBg dark:bg-darkBg outline-none focus:border-primary text-sm font-semibold"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-primary text-white font-bold text-xs uppercase tracking-wider hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-primary/20"
            >
              Verify Credentials
              <ChevronRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-successText/10 border border-successText/20 text-xs text-successText font-semibold">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Registration verify request sent. Our investor relations officer will authorize your domain.</span>
          </div>
        )}
      </div>
    </div>
  );
}
