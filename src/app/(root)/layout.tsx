import type { Metadata } from "next";
import "../globals.css";
import Navbar from "@/components/Navbar";
import GlowingPatch from "@/components/GlowingPatch";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shikshart | Personalized Learning & Internships",
  description: "Empower your learning journey with Shikshart. Access personalized internships, track your progress, and gain real-world skills.",
  keywords: [
    "Shikshart", "learning platform", "internships", "personalized learning", "career growth", "student platform", "online education", "contact", "support", "feedback", "about Shikshart", "our mission", "education", "student empowerment"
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
      <main className="relative z-10 mx-auto w-full">
        <Navbar />
        <div>{children}</div>
        <Footer />
      </main>
    </div>
  );
}
