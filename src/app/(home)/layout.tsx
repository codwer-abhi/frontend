import type { Metadata } from "next";
import "../globals.css";
// Update the import path below to the correct relative path if needed, for example:
import Navbar from "../../components/Navbar";
import GlowingPatch from "@/components/GlowingPatch";
import Footer from "@/components/Footer";
import ShikshaAIPopup from "../../components/home/ShikshaAIPopup";

export const metadata: Metadata = {
  title: "Shikshart | Personalized Learning & Internships",
  description:
    "Empower your learning journey with Shikshart. Access personalized internships, track your progress, and gain real-world skills.",
  keywords: [
    "Shikshart",
    "learning platform",
    "internships",
    "personalized learning",
    "career growth",
    "student platform",
    "online education",
  ],
};

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <GlowingPatch />
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <Navbar />
        {children}
      </div>
      <Footer />
      <ShikshaAIPopup />
    </div>
  );
}
