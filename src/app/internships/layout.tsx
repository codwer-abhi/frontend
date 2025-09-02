import type { Metadata } from "next";
import "../globals.css";
import Navbar from "@/components/Navbar";
import GlowingPatch from "@/components/GlowingPatch";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Internships | Shikshart",
  description: "Explore a wide range of internships across multiple domains. Find the perfect opportunity to boost your career with Shikshart.",
  keywords: [
    "internships", "Shikshart internships", "career opportunities", "student internships", "online internships", "tech internships"
  ]
};

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <div className="min-h-screen bg-gradient-to-br from-[#1b0c2f] to-[#301c53] relative overflow-hidden">
    <div className="min-h-screen relative overflow-hidden">
      <GlowingPatch />
      <main className="relative z-10">
        <Navbar />
        <div>{children}</div>
        <Footer />
      </main>
    </div>
  );
}
