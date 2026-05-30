"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";
import { Menu, X, Sun, Moon, ChevronDown, Search, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavItem {
  name: string;
  href?: string;
  subItems?: { name: string; href: string }[];
}

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();

  // Close menus on path change
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    {
      name: "Product",
      subItems: [
        { name: "Abluo Robot", href: "/Product" },
        { name: "Mark 1", href: "/AblueMarkI" },
        { name: "Mark 2", href: "/AblueMarkII" },
        { name: "ROI Calculator", href: "/ROICalculator" },
        { name: "Technology", href: "/Technology" },
        { name: "Case Studies", href: "/CaseStudies" },
      ],
    },
    { name: "Roadmap", href: "/VisionRoadmap" },
    {
      name: "Investors",
      subItems: [
        { name: "Investment Overview", href: "/Investors" },
        { name: "Dataroom", href: "/InvestorDataroom" },
      ],
    },
    { name: "Partners", href: "/Partners" },
    {
      name: "About",
      subItems: [
        { name: "About Us", href: "/About" },
        { name: "News & Press", href: "/NewsPress" },
      ],
    },
  ];

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-40 transition-all duration-300 border-b border-navy/10 dark:border-white/5 bg-white/80 dark:bg-darkBg/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src={theme === "dark"
                ? "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/f0870349b_Hivebotics_White_TrBG.png"
                : "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/691290ba8bd9a0702ef397bb/582549df8_Hivebotics_Colored_TrBG.png"
              }
              alt="Hivebotics Logo"
              className="h-10 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative">
                {item.subItems ? (
                  <div>
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className="flex items-center gap-1 font-semibold text-sm py-2 text-navy/80 hover:text-primary dark:text-white/80 dark:hover:text-primary transition-colors"
                    >
                      {item.name}
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === item.name ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <>
                          <div className="fixed inset-0 z-0" onClick={() => setActiveDropdown(null)} />
                          <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 15 }}
                            className="absolute left-0 mt-2 w-52 rounded-xl p-2 border border-navy/10 dark:border-white/5 bg-white dark:bg-darkCard shadow-2xl z-10"
                          >
                            {item.subItems.map((sub) => (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                onClick={() => setActiveDropdown(null)}
                                className={`block w-full p-3 rounded-lg text-left text-xs font-semibold hover:bg-lightSectionBg dark:hover:bg-darkCardSecondary transition-colors ${pathname === sub.href ? "text-primary bg-lightSectionBg dark:bg-darkCardSecondary" : "text-navy dark:text-white"}`}
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href={item.href || "/"}
                    className={`font-semibold text-sm py-2 transition-colors ${pathname === item.href ? "text-primary" : "text-navy/80 hover:text-primary dark:text-white/80 dark:hover:text-primary"}`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Right Side */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-lg bg-lightSectionBg dark:bg-darkCard hover:bg-navy/10 dark:hover:bg-white/10 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-lightSectionBg dark:bg-darkCard hover:bg-navy/10 dark:hover:bg-white/10 transition-colors"
            >
              {theme === "dark" ? <Sun className="w-5 h-5 text-goldText" /> : <Moon className="w-5 h-5 text-navy" />}
            </button>

            <Link
              href="/Contact"
              className="px-5 py-2.5 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 hover:scale-[1.02] shadow-lg shadow-primary/20 transition-all"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-lightSectionBg dark:bg-darkCard"
            >
              {theme === "dark" ? <Sun className="w-5 h-5 text-goldText" /> : <Moon className="w-5 h-5 text-navy" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-lightSectionBg dark:bg-darkCard"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-navy/10 dark:border-white/5 bg-white dark:bg-darkBg overflow-hidden"
            >
              <div className="px-6 py-6 space-y-4">
                {navItems.map((item) => (
                  <div key={item.name} className="border-b border-navy/5 dark:border-white/5 pb-2">
                    {item.subItems ? (
                      <div>
                        <button
                          onClick={() => toggleDropdown(item.name)}
                          className="flex justify-between items-center w-full py-2 font-bold text-sm text-navy dark:text-white"
                        >
                          {item.name}
                          <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? "rotate-180" : ""}`} />
                        </button>
                        {activeDropdown === item.name && (
                          <div className="pl-4 mt-2 space-y-2 pb-2">
                            {item.subItems.map((sub) => (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                className={`block py-1.5 text-xs font-semibold ${pathname === sub.href ? "text-primary" : "text-navy/70 dark:text-white/70"}`}
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href || "/"}
                        className={`block py-2 font-bold text-sm ${pathname === item.href ? "text-primary" : "text-navy dark:text-white"}`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="pt-4 flex flex-col gap-4">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setSearchOpen(true);
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-navy/10 dark:border-white/5 font-semibold text-sm"
                  >
                    <Search className="w-5 h-5" /> Search
                  </button>
                  <Link
                    href="/Contact"
                    className="w-full text-center py-3 rounded-xl font-bold bg-primary text-white text-sm"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Global Cmd+K Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-2xl overflow-hidden border border-navy/10 dark:border-white/10 bg-white dark:bg-darkCard shadow-2xl p-6 relative"
            >
              <button
                onClick={() => setSearchOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-lg hover:bg-navy/10 dark:hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="font-bold text-lg mb-4 text-navy dark:text-white">Search Hivebotics Website</h3>
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-grayText" />
                <input
                  type="text"
                  placeholder="Type to search (e.g. ROI, Abluo, Roadmap)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-3.5 pl-12 pr-4 rounded-xl border border-navy/10 dark:border-white/10 bg-lightSectionBg dark:bg-darkBg text-sm font-semibold outline-none focus:border-primary transition-colors"
                  autoFocus
                />
              </div>

              {/* Mock search items */}
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {[
                  { name: "ROI Calculator", href: "/ROICalculator", desc: "Calculate your savings instantly" },
                  { name: "Abluo Mark 2 Specifications", href: "/AblueMarkII", desc: "View detailed robotic capabilities" },
                  { name: "Strategic Scale Roadmap", href: "/VisionRoadmap", desc: "Examine future milestone targets" },
                  { name: "Investor Dataroom", href: "/InvestorDataroom", desc: "Access secure funding briefs" },
                  { name: "Contact & Demo Booking", href: "/Contact", desc: "Get in touch with Singapore & HK offices" },
                ]
                  .filter((item) =>
                    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.desc.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setSearchOpen(false)}
                      className="block p-3 rounded-lg hover:bg-lightSectionBg dark:hover:bg-darkCardSecondary transition-colors"
                    >
                      <span className="block font-bold text-sm text-primary">{item.name}</span>
                      <span className="block text-xs text-grayText dark:text-mutedText">{item.desc}</span>
                    </Link>
                  ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
