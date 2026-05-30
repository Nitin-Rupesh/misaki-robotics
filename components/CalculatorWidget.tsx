"use client";

import React, { useState, useMemo } from "react";
import { DollarSign, ShieldAlert, Award, Calculator, RefreshCw, CheckCircle } from "lucide-react";

interface CountryRecord {
  country: string;
  flag: string;
  salary: number;
  currency: string;
  usd: number;
  overhead: string;
  priceGrowth: string;
  shortage: string;
  severity: "high" | "moderate";
  reference: string;
}

const countryRecords: CountryRecord[] = [
  { country: "Switzerland", flag: "🇨🇭", salary: 5500, currency: "CHF", usd: 6200, overhead: "22%", priceGrowth: "3.2%", shortage: "25%", severity: "moderate", reference: "Swiss Federal Statistical Office (2024), ISSA Cleaning Industry Report" },
  { country: "Norway", flag: "🇳🇴", salary: 42000, currency: "NOK", usd: 3800, overhead: "20%", priceGrowth: "4.1%", shortage: "20%", severity: "moderate", reference: "Statistics Norway, Norwegian Labour Market Survey (2024)" },
  { country: "Sweden", flag: "🇸🇪", salary: 38000, currency: "SEK", usd: 3500, overhead: "21%", priceGrowth: "5.8%", shortage: "28%", severity: "high", reference: "Statistics Sweden, Swedish Public Employment Service (2024)" },
  { country: "Netherlands", flag: "🇳🇱", salary: 2600, currency: "EUR", usd: 2800, overhead: "23%", priceGrowth: "4.5%", shortage: "32%", severity: "high", reference: "CBS Statistics Netherlands, Dutch Labour Market Report (2024)" },
  { country: "United Kingdom", flag: "🇬🇧", salary: 2100, currency: "GBP", usd: 2650, overhead: "18%", priceGrowth: "6.7%", shortage: "30%", severity: "high", reference: "UK Office for National Statistics, British Cleaning Council (2024)" },
  { country: "Germany", flag: "🇩🇪", salary: 2400, currency: "EUR", usd: 2600, overhead: "19%", priceGrowth: "6.1%", shortage: "35%", severity: "high", reference: "Destatis Federal Statistical Office, German Cleaning Association (2024)" },
  { country: "France", flag: "🇫🇷", salary: 2300, currency: "EUR", usd: 2500, overhead: "24%", priceGrowth: "5.2%", shortage: "28%", severity: "high", reference: "INSEE Statistics France, French Cleaning Federation (2024)" },
  { country: "United States", flag: "🇺🇸", salary: 2800, currency: "USD", usd: 2800, overhead: "25%", priceGrowth: "3.4%", shortage: "40%", severity: "high", reference: "U.S. Bureau of Labor Statistics, ISSA North America (2024)" },
  { country: "Canada", flag: "🇨🇦", salary: 3200, currency: "CAD", usd: 2400, overhead: "20%", priceGrowth: "3.9%", shortage: "35%", severity: "high", reference: "Statistics Canada, Canadian Cleaning Association (2024)" },
  { country: "Hong Kong", flag: "🇭🇰", salary: 18000, currency: "HKD", usd: 2300, overhead: "15%", priceGrowth: "2.1%", shortage: "30%", severity: "high", reference: "Hong Kong Census and Statistics Department, HK Labour Market Report (2024)" },
  { country: "South Korea", flag: "🇰🇷", salary: 2400000, currency: "KRW", usd: 1800, overhead: "18%", priceGrowth: "3.5%", shortage: "38%", severity: "high", reference: "Statistics Korea (KOSTAT), Korean Cleaning Industry Association (2024)" },
  { country: "Singapore", flag: "🇸🇬", salary: 2200, currency: "SGD", usd: 1650, overhead: "17%", priceGrowth: "6.5%", shortage: "35%", severity: "high", reference: "Singapore Ministry of Manpower, Progressive Wage Model (2024)" },
  { country: "Japan", flag: "🇯🇵", salary: 220000, currency: "JPY", usd: 1500, overhead: "16%", priceGrowth: "2.8%", shortage: "45%", severity: "high", reference: "Japan Statistics Bureau, Japan Building Maintenance Association (2024)" },
];

const packages = [
  { id: "basic", name: "Basic", price: 2000, description: "Essential cleaning automation" },
  { id: "advanced", name: "Advanced", price: 2500, description: "Enhanced features & analytics" },
  { id: "comprehensive", name: "Comprehensive", price: 3000, description: "Full suite with priority support" },
];

export default function CalculatorWidget() {
  const [inputs, setInputs] = useState({
    toilets: 16,
    urinals: 8,
    sinks: 12,
    floorArea: 800,
  });

  const [selectedCountryName, setSelectedCountryName] = useState("United States");
  const [customSalary, setCustomSalary] = useState<number | null>(null);
  const [automationPercent, setAutomationPercent] = useState(50); // 0 to 90%
  const [selectedPackageId, setSelectedPackageId] = useState("advanced");
  const [calculatorView, setCalculatorView] = useState<"card" | "table">("card");

  const selectedCountry = useMemo(() => {
    return countryRecords.find((c) => c.country === selectedCountryName) || countryRecords[7];
  }, [selectedCountryName]);

  const monthlySalaryUSD = useMemo(() => {
    if (customSalary !== null) return customSalary;
    return selectedCountry.usd;
  }, [customSalary, selectedCountry]);

  const calculations = useMemo(() => {
    // 1. Daily Cleaning Hours (v)
    const cleaningTimeMinutes =
      inputs.toilets * 5 + inputs.urinals * 3 + inputs.sinks * 2 + inputs.floorArea * 0.15;
    const dailyHours = (cleaningTimeMinutes * 2) / 60;

    // 2. Monthly Cleaning Hours (w)
    const monthlyHours = dailyHours * 30;

    // 3. Hourly Wage (C)
    const hourlyWage = monthlySalaryUSD / 176;

    // 4. Monthly Labor Cost (N)
    const monthlyLaborCost = monthlyHours * hourlyWage;

    // 5. Annual Labor Cost (k)
    const annualLaborCost = monthlyLaborCost * 12;

    // 6. Direct Annual Labor Savings (G)
    const annualDirectSavings = annualLaborCost * (automationPercent / 100);

    // 7. Annual Secondary Savings (K)
    // Recruiting 8%, Overhead 5%, Downtime 12% = 25% total
    const trainingSavings = annualLaborCost * 0.08;
    const overheadSavings = annualLaborCost * 0.05;
    const downtimeSavings = annualLaborCost * 0.12;
    const totalSecondarySavings = trainingSavings + overheadSavings + downtimeSavings;

    // 8. Total Gross Annual Savings (I)
    const totalGrossSavings = annualDirectSavings + totalSecondarySavings;

    // 9. Annual Robot Subscription Cost (P)
    const pkg = packages.find((p) => p.id === selectedPackageId) || packages[1];
    const annualRobotCost = pkg.price * 12;

    // 10. Net Annual Savings (j)
    const netAnnualSavings = totalGrossSavings - annualRobotCost;

    // 11. ROI Percentage (q)
    const totalCostBase = annualLaborCost + totalSecondarySavings;
    const roiPercent = totalCostBase > 0 ? (netAnnualSavings / totalCostBase) * 100 : 0;

    // 12. Break-Even Period (months)
    const breakEvenMonths = totalGrossSavings > 0 ? (annualRobotCost / totalGrossSavings) * 12 : 0;

    return {
      dailyHours,
      monthlyHours,
      hourlyWage,
      annualLaborCost,
      annualDirectSavings,
      totalSecondarySavings,
      totalGrossSavings,
      annualRobotCost,
      netAnnualSavings,
      roiPercent,
      breakEvenMonths,
    };
  }, [inputs, monthlySalaryUSD, automationPercent, selectedPackageId]);

  const handleInputChange = (field: keyof typeof inputs, value: number) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const handleCountryChange = (name: string) => {
    setSelectedCountryName(name);
    setCustomSalary(null); // Reset custom salary when country changes
  };

  return (
    <div className="w-full rounded-3xl border border-navy/10 dark:border-white/10 bg-white dark:bg-darkCard overflow-hidden shadow-2xl transition-colors duration-300">
      {/* Top Banner */}
      <div className="bg-primary px-8 py-8 text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 uppercase tracking-widest font-mono">
            Interactive Widget
          </span>
          <h3 className="text-2xl font-black">ROI & Labor Savings Calculator</h3>
          <p className="text-sm text-blue-100 max-w-lg">
            See how much your facility saves by deploying Abluo Mark 2 autonomous restrooms cleaner.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setCalculatorView("card")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${calculatorView === "card" ? "bg-white text-primary" : "bg-white/10 hover:bg-white/20 text-white"}`}
          >
            Calculator Panel
          </button>
          <button
            onClick={() => setCalculatorView("table")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${calculatorView === "table" ? "bg-white text-primary" : "bg-white/10 hover:bg-white/20 text-white"}`}
          >
            Global Salary Matrix
          </button>
        </div>
      </div>

      {calculatorView === "card" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Inputs Section */}
          <div className="lg:col-span-7 p-8 space-y-8 border-r border-navy/10 dark:border-white/5">
            {/* Country Selector */}
            <div className="space-y-3">
              <label className="block text-xs font-black uppercase tracking-wider text-navy/80 dark:text-white/80">
                1. Select Target Country / Region
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {countryRecords.map((c) => (
                  <button
                    key={c.country}
                    onClick={() => handleCountryChange(c.country)}
                    className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${selectedCountryName === c.country ? "border-primary bg-primary/10 text-primary" : "border-navy/10 dark:border-white/5 hover:border-primary/50 text-navy dark:text-white"}`}
                  >
                    <span>{c.flag}</span>
                    <span className="truncate">{c.country}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Salary Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-black uppercase tracking-wider text-navy/80 dark:text-white/80">
                  2. Restroom Cleaner Monthly Salary (USD)
                </label>
                <span className="text-sm font-black text-primary">
                  ${monthlySalaryUSD.toLocaleString()} / mo
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={8000}
                step={100}
                value={monthlySalaryUSD}
                onChange={(e) => setCustomSalary(parseInt(e.target.value))}
                className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-navy/10 dark:bg-white/10 accent-primary"
              />
              <span className="block text-[10px] text-grayText dark:text-mutedText">
                * Based on {selectedCountry.reference}
              </span>
            </div>

            {/* Facility Fixture Count Inputs */}
            <div className="space-y-4">
              <label className="block text-xs font-black uppercase tracking-wider text-navy/80 dark:text-white/80">
                3. Facility Restroom Fixtures & Area
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-bold text-grayText dark:text-mutedText">
                    🚽 Toilet Bowls
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={inputs.toilets}
                    onChange={(e) => handleInputChange("toilets", Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full p-3 rounded-xl border border-navy/10 dark:border-white/10 bg-lightSectionBg dark:bg-darkBg outline-none focus:border-primary text-sm font-bold"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-bold text-grayText dark:text-mutedText">
                    🚿 Urinals
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={inputs.urinals}
                    onChange={(e) => handleInputChange("urinals", Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full p-3 rounded-xl border border-navy/10 dark:border-white/10 bg-lightSectionBg dark:bg-darkBg outline-none focus:border-primary text-sm font-bold"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-bold text-grayText dark:text-mutedText">
                    🪥 Sinks
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={inputs.sinks}
                    onChange={(e) => handleInputChange("sinks", Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full p-3 rounded-xl border border-navy/10 dark:border-white/10 bg-lightSectionBg dark:bg-darkBg outline-none focus:border-primary text-sm font-bold"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-bold text-grayText dark:text-mutedText">
                    🪣 Floors (sq ft)
                  </span>
                  <input
                    type="number"
                    min={0}
                    value={inputs.floorArea}
                    onChange={(e) => handleInputChange("floorArea", Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full p-3 rounded-xl border border-navy/10 dark:border-white/10 bg-lightSectionBg dark:bg-darkBg outline-none focus:border-primary text-sm font-bold"
                  />
                </div>
              </div>
            </div>

            {/* Automation Coverage Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-black uppercase tracking-wider text-navy/80 dark:text-white/80">
                  4. Robotic Cleaning Automation Coverage (%)
                </label>
                <span className="text-sm font-black text-primary">{automationPercent}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={90}
                step={5}
                value={automationPercent}
                onChange={(e) => setAutomationPercent(parseInt(e.target.value))}
                className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-navy/10 dark:bg-white/10 accent-primary"
              />
              <span className="block text-[10px] text-grayText dark:text-mutedText">
                * We recommend 50% - 70% automation; human staff supervises edge conditions.
              </span>
            </div>

            {/* Package Choice */}
            <div className="space-y-3">
              <label className="block text-xs font-black uppercase tracking-wider text-navy/80 dark:text-white/80">
                5. Select Service Subscription Package
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {packages.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedPackageId(pkg.id)}
                    className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between h-28 ${selectedPackageId === pkg.id ? "border-primary bg-primary/10" : "border-navy/10 dark:border-white/5 hover:border-primary/50 bg-white dark:bg-darkCard"}`}
                  >
                    <div>
                      <span className="block font-bold text-xs text-navy dark:text-white">{pkg.name}</span>
                      <span className="block text-[10px] text-grayText dark:text-mutedText line-clamp-1">{pkg.description}</span>
                    </div>
                    <span className="block font-black text-sm text-primary">
                      ${pkg.price.toLocaleString()} <span className="text-[10px] font-normal text-grayText">/mo</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Summary Dashboard */}
          <div className="lg:col-span-5 p-8 bg-lightSectionBg/50 dark:bg-darkCardSecondary/30 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <h4 className="text-xs font-black uppercase tracking-widest text-navy/80 dark:text-white/80">
                Projected Savings Dashboard
              </h4>

              {/* Annual Net Savings */}
              <div className="p-6 rounded-2xl bg-white dark:bg-darkCard border border-navy/10 dark:border-white/5 shadow-md flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold text-grayText dark:text-mutedText">
                    Net Annual Savings
                  </span>
                  <span className={`block text-3xl font-black tracking-tight ${calculations.netAnnualSavings >= 0 ? "text-successText" : "text-red-500"}`}>
                    ${Math.round(calculations.netAnnualSavings).toLocaleString()}
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-successText/10 text-successText flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
              </div>

              {/* Break-even period & Labor savings */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white dark:bg-darkCard border border-navy/10 dark:border-white/5 shadow-md">
                  <span className="block text-[10px] font-bold text-grayText dark:text-mutedText uppercase tracking-wider">
                    Break-Even Period
                  </span>
                  <span className="block text-xl font-black text-navy dark:text-white mt-1">
                    {calculations.breakEvenMonths > 0 ? `${calculations.breakEvenMonths.toFixed(1)} Months` : "Immediate"}
                  </span>
                </div>
                <div className="p-5 rounded-2xl bg-white dark:bg-darkCard border border-navy/10 dark:border-white/5 shadow-md">
                  <span className="block text-[10px] font-bold text-grayText dark:text-mutedText uppercase tracking-wider">
                    Gross Annual ROI
                  </span>
                  <span className="block text-xl font-black text-primary mt-1">
                    {calculations.roiPercent.toFixed(0)}%
                  </span>
                </div>
              </div>

              {/* Specifications Sub-Details */}
              <div className="p-5 rounded-2xl bg-white dark:bg-darkCard border border-navy/10 dark:border-white/5 shadow-md space-y-3">
                <h5 className="text-[11px] font-black uppercase text-navy dark:text-white">
                  Cleaning Cycle Hours
                </h5>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-grayText dark:text-mutedText">Daily Clean Hours:</span>
                  <span>{calculations.dailyHours.toFixed(1)} Hours</span>
                </div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-grayText dark:text-mutedText">Monthly Hours:</span>
                  <span>{calculations.monthlyHours.toFixed(0)} Hours</span>
                </div>
                <div className="flex justify-between text-xs font-semibold border-t border-navy/10 dark:border-white/5 pt-2">
                  <span className="text-grayText dark:text-mutedText">Total Cleaning Cost Base:</span>
                  <span>${Math.round(calculations.annualLaborCost).toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Direct CTA */}
            <div className="space-y-3">
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-primary/10 border border-primary/20 text-xs text-primary font-semibold">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>
                  By replacing manual cleaning, you solve employee shortages and ensure hospital-grade sanitation standards.
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Global Salary Matrix View */
        <div className="p-8 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-navy/10 dark:border-white/10 text-xs font-black uppercase text-grayText">
                <th className="py-4">Country</th>
                <th className="py-4">Monthly Cost</th>
                <th className="py-4">USD Equivalent</th>
                <th className="py-4">Overhead %</th>
                <th className="py-4">Shortage Rate</th>
                <th className="py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {countryRecords.map((c) => (
                <tr key={c.country} className="border-b border-navy/5 dark:border-white/5 hover:bg-navy/5 dark:hover:bg-white/5 text-xs font-semibold transition-colors">
                  <td className="py-4 flex items-center gap-3">
                    <span className="text-xl">{c.flag}</span>
                    <span className="font-bold">{c.country}</span>
                  </td>
                  <td className="py-4">
                    {c.salary.toLocaleString()} {c.currency}
                  </td>
                  <td className="py-4">${c.usd.toLocaleString()} USD</td>
                  <td className="py-4">{c.overhead}</td>
                  <td className="py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${c.severity === "high" ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300" : "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300"}`}>
                      {c.shortage} Shortage ({c.severity})
                    </span>
                  </td>
                  <td className="py-4">
                    <button
                      onClick={() => {
                        handleCountryChange(c.country);
                        setCalculatorView("card");
                      }}
                      className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-[10px] font-black uppercase tracking-wider hover:bg-primary hover:text-white transition-all"
                    >
                      Configure
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
