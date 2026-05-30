import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Hivebotics | Enter a New Era of AI Robotics",
    template: "%s | Hivebotics",
  },
  description:
    "Next-Generation Restroom Automation powered by HiveOS. Discover Abluo - AI-powered autonomous cleaning robot designed for commercial facilities.",
  keywords: [
    "Hivebotics",
    "Robotics",
    "Autonomous Cleaning",
    "Restroom Automation",
    "Abluo Robot",
    "Abluo Mark 2",
    "HiveOS",
    "AI Vision",
  ],
  authors: [{ name: "Hivebotics team" }],
  openGraph: {
    title: "Hivebotics - AI-Powered Bathroom Cleaning Automation",
    description:
      "AI-powered autonomous restroom cleaning robot designed for commercial real estate, airports, and hospitals.",
    url: "https://hivebotics.tech",
    siteName: "Hivebotics",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hivebotics | Enter a New Era of AI Robotics",
    description:
      "Solve cleaning labor shortages and maintain perfect hygiene with Abluo.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="font-sans min-h-screen bg-lightBg dark:bg-darkBg text-navy dark:text-white antialiased"
      >
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
