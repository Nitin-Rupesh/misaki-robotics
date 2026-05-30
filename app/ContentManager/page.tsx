"use client";

import React, { useState } from "react";
import { Settings, Lock, FileText, CheckCircle2, ChevronRight } from "lucide-react";

export default function ContentManager() {
  const [isLogged, setIsLogged] = useState(false);
  const [pass, setPass] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass === "admin") {
      setIsLogged(true);
    } else {
      alert("Invalid admin code (Hint: use 'admin')");
    }
  };

  return (
    <div className="pt-28 pb-20 px-6 max-w-4xl mx-auto space-y-12 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
          <Settings className="w-6 h-6 animate-spin" style={{ animationDuration: "10s" }} />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-navy dark:text-white">Content Manager (CMS)</h1>
        <p className="text-sm text-grayText dark:text-mutedText leading-relaxed max-w-xl mx-auto font-semibold">
          Authorized administrators panel to update news updates, blog releases, job postings, and technical document libraries.
        </p>
      </div>

      {!isLogged ? (
        <div className="p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-xl max-w-md mx-auto space-y-4">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <span className="block text-[10px] font-black uppercase text-grayText dark:text-mutedText tracking-wider">
                Enter Admin Access Code
              </span>
              <input
                type="password"
                placeholder="••••"
                value={pass}
                required
                onChange={(e) => setPass(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-navy/10 bg-lightSectionBg dark:bg-darkBg outline-none focus:border-primary text-sm font-semibold text-center"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-primary text-white font-bold text-xs uppercase tracking-wider hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5"
            >
              Verify Code
              <ChevronRight className="w-4 h-4" />
            </button>
          </form>
          <span className="block text-[10px] text-center text-grayText">
            * Authorized credentials check (Hint: enter "admin" to view).
          </span>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-successText/10 border border-successText/20 text-xs text-successText font-semibold">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Admin session established. Changes live-sync with production edge servers.</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {["Blog Posts Library", "Press Updates Grid", "Documentation Hub Docs", "Careers Vacancies"].map((item) => (
              <div key={item} className="p-6 rounded-2xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-sm flex justify-between items-center">
                <div>
                  <span className="block font-bold text-xs text-navy dark:text-white">{item}</span>
                  <span className="block text-[10px] text-grayText mt-0.5">Active Syncing</span>
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-[10px] font-black uppercase tracking-wider">
                  Manage
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
