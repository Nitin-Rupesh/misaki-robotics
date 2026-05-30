"use client";

import React, { useState } from "react";
import { Folder, Lock, FileText, ChevronRight, Eye, CheckCircle2 } from "lucide-react";

export default function InvestorDataroom() {
  const [accessApproved, setAccessApproved] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAccessRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setAccessApproved(true);
    }, 1200);
  };

  const folders = [
    { name: "Financial Projections (FY26 - FY30)", size: "4.2 MB", type: "PDF" },
    { name: "Series A Investment Deck", size: "18.5 MB", type: "Keynote" },
    { name: "Hivebotics IP & Patent Filings Drafts", size: "8.9 MB", type: "ZIP" },
    { name: "Airport & Hospital Pilots SLA Reports", size: "2.1 MB", type: "PDF" },
    { name: "Corporate Legal Frameworks", size: "1.4 MB", type: "PDF" },
  ];

  return (
    <div className="pt-28 pb-20 px-6 max-w-4xl mx-auto space-y-12 bg-lightBg dark:bg-darkBg transition-colors duration-300">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6 animate-pulse" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-navy dark:text-white">Secure Investor Dataroom</h1>
        <p className="text-sm text-grayText dark:text-mutedText leading-relaxed max-w-xl mx-auto font-semibold">
          Access confidential slides, legal audits, corporate financials, and IP filings drafts. All materials are proprietary and strictly confidential.
        </p>
      </div>

      {!accessApproved ? (
        /* Access Request Form */
        <div className="p-8 rounded-3xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-xl max-w-md mx-auto space-y-6">
          <h3 className="font-black text-base text-center text-navy dark:text-white">Request Access</h3>
          <form onSubmit={handleAccessRequest} className="space-y-4">
            <div className="space-y-1.5">
              <span className="block text-[10px] font-black uppercase text-grayText dark:text-mutedText tracking-wider">
                Enter Registered Email
              </span>
              <input
                type="email"
                placeholder="investor@firm.com"
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-navy/10 dark:border-white/10 bg-lightSectionBg dark:bg-darkBg outline-none focus:border-primary text-sm font-semibold"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-primary text-white font-bold text-xs uppercase tracking-wider hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-primary/20"
            >
              {loading ? "Verifying..." : "Access Dataroom"}
              <ChevronRight className="w-4 h-4" />
            </button>
          </form>
          <span className="block text-[10px] text-center text-grayText">
            * Immediate access for verification demo.
          </span>
        </div>
      ) : (
        /* Data room folders grid */
        <div className="space-y-6">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-successText/10 border border-successText/20 text-xs text-successText font-semibold">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Dataroom access authorized under NDA. Download or distribution of materials is tracked.</span>
          </div>

          <div className="space-y-3">
            {folders.map((f) => (
              <div
                key={f.name}
                className="p-5 rounded-2xl border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard hover:bg-lightSectionBg dark:hover:bg-darkCardSecondary shadow-sm flex items-center justify-between transition-colors gap-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                    <Folder className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-bold text-xs text-navy dark:text-white leading-snug">{f.name}</span>
                    <span className="block text-[10px] text-grayText mt-0.5">{f.size} • {f.type}</span>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-xl bg-primary text-white font-bold text-[10px] uppercase tracking-wider hover:bg-primary/95 transition-all flex items-center gap-1.5 flex-shrink-0">
                  <Eye className="w-3.5 h-3.5" /> View
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
