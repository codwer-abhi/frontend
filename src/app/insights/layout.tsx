import type { Metadata } from "next";
import "../globals.css";
import Navbar from "@/components/Navbar";
import GlowingPatch from "@/components/GlowingPatch";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Insights | Shikshart - Latest Articles and Blog Posts",
  description:
    "Dive into the latest articles, tutorials, and thoughts on technology, education, career development, and more from Shikshart. Stay informed and inspired.",
  keywords: [
    "Shikshart insights",
    "blog",
    "articles",
    "tutorials",
    "technology blog",
    "education blog",
    "career advice",
    "industry news",
    "knowledge hub",
  ],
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
