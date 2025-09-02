import type { Metadata } from "next";
import "../globals.css";
import GlowingPatch from "@/components/GlowingPatch";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "CIT | Shikshart",
  description:
    "Check out our CIT (Career Internship Test) offerings and resources to help you prepare for your next big opportunity.",
  keywords: [
    "CIT",
    "Career Internship Test",
    "Shikshart CIT",
    "internship test",
    "career test",
    "student assessment",
  ],
};

export default function CITLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <div className="min-h-screen bg-gradient-to-br from-[#1b0c2f] to-[#301c53] relative overflow-hidden">
    <div className="min-h-screen relative overflow-hidden">
      <GlowingPatch />
      <main className="relative z-10">
        <div>{children}</div>
        <Footer />
      </main>
    </div>
  );
}
