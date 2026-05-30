import React from "react";
import Link from "next/link";
import { Mail, Linkedin, Twitter, Bot } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const columns = [
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/About" },
        { name: "News & Press", href: "/NewsPress" },
        { name: "Careers", href: "/Careers" },
        { name: "Contact", href: "/Contact" },
      ],
    },
    {
      title: "Product",
      links: [
        { name: "Abluo Robot", href: "/Product" },
        { name: "Technology", href: "/Technology" },
        { name: "Case Studies", href: "/CaseStudies" },
        { name: "Roadmap", href: "/VisionRoadmap" },
      ],
    },
    {
      title: "Investors & Partners",
      links: [
        { name: "Investment Overview", href: "/Investors" },
        { name: "Investor Dataroom", href: "/InvestorDataroom" },
        { name: "Partners", href: "/Partners" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Documentation", href: "/Documentation" },
        { name: "Blog", href: "/Blog" },
        { name: "Content Manager", href: "/ContentManager" },
        { name: "Investor Access", href: "/InvestorAccessManager" },
      ],
    },
  ];

  return (
    <footer className="border-t border-navy/10 dark:border-white/5 bg-lightSectionBg dark:bg-darkBg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-6 mb-12">
          {/* Brand Info Column */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/f0870349b_Hivebotics_White_TrBG.png"
                alt="Hivebotics Logo"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-grayText dark:text-mutedText leading-relaxed">
              Redefining commercial facilities maintenance with fully autonomous bathroom disinfection systems powered by proprietary HiveOS.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-navy/5 hover:bg-primary/10 dark:bg-white/5 dark:hover:bg-primary/10 text-navy/70 hover:text-primary dark:text-white/70 dark:hover:text-primary transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-navy/5 hover:bg-primary/10 dark:bg-white/5 dark:hover:bg-primary/10 text-navy/70 hover:text-primary dark:text-white/70 dark:hover:text-primary transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@hivebotics.tech"
                className="p-2 rounded-lg bg-navy/5 hover:bg-primary/10 dark:bg-white/5 dark:hover:bg-primary/10 text-navy/70 hover:text-primary dark:text-white/70 dark:hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {columns.map((col) => (
            <div key={col.title} className="space-y-3.5">
              <h4 className="font-bold text-xs uppercase tracking-widest text-navy dark:text-white">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-xs font-semibold text-grayText hover:text-primary dark:text-mutedText dark:hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-navy/10 dark:border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-grayText dark:text-mutedText">
            © {currentYear} Hivebotics. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/PrivacyPolicy"
              className="text-[11px] text-grayText hover:text-primary dark:text-mutedText dark:hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/TermsOfService"
              className="text-[11px] text-grayText hover:text-primary dark:text-mutedText dark:hover:text-primary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
