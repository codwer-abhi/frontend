"use client";

import Link from "next/link";
import TextAnimation from "../TextAnimation";
import Image from "next/image";
import { ChevronDown, Sparkles, Play } from "lucide-react";
import { FaUserFriends, FaMedal, FaBookOpen } from "react-icons/fa";

const HeroSection = () => {
  const lines = [
    "Empower Your Learning Journey with Shikshart.",
    "Your Personalized Learning Hub Starts Here.",
    "Fuel Your Career Growth with Smarter Learning.",
    "One Platform. Infinite Learning Possibilities.",
  ];

  const mainWords = ["Shikshart", "Personalized", "Growth", "Infinite"];

  const scrollToContent = () => {
    const shikshartOS = document.getElementById("shikshart-os");
    if (shikshartOS) {
      shikshartOS.scrollIntoView({ behavior: "smooth" });
    } else {
      // Fallback: scroll down by one viewport height
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 lg:pt-28 sm:px-6 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-indigo-400/15 to-cyan-400/15 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>

        {/* Floating Particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-blue-400/60 rounded-full animate-float"></div>
        <div
          className="absolute top-40 right-32 w-1 h-1 bg-purple-400/60 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-32 left-40 w-1.5 h-1.5 bg-indigo-400/60 rounded-full animate-float"
          style={{ animationDelay: "3s" }}
        ></div>
        <div
          className="absolute bottom-20 right-20 w-2 h-2 bg-cyan-400/60 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* <div className="relative max-w-7xl inset-0 bg-white/10 sm:bg-transparent backdrop-blur-xl sm:backdrop-blur-none rounded-3xl border border-white/20 sm:border-none shadow-2xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 z-10"> */}
      <div className="relative max-w-7xl inset-0 rounded-3xl border-none mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 z-10">
        {/* Left Side - Glass Card Content */}
        <div className="w-full lg:w-1/2">
          <div className="relative">
            {/* Glass Card Background */}
            <div className="absolute"></div>

            {/* Subtle Inner Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>

            {/* Content */}
            <div className="relative p-10 lg:p-2">
              {/* Sparkle Accent */}
              <div className="flex items-center mb-6">
                <Sparkles className="w-6 h-6 text-blue-400 mr-3 animate-pulse" />
                <span className="text-blue-400/80 font-medium text-sm tracking-wide uppercase">
                  Welcome to the Future of Learning
                </span>
              </div>

              <TextAnimation lines={lines} mainWords={mainWords} />

              <p className="mt-8 text-lg text-gray-600/90 leading-relaxed font-light">
                Access personalized internships, track your progress, and gain
                real-world skills – all in one smart, interactive platform.
              </p>

              {/* Glass Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link href="/auth">
                  <button className="group relative overflow-hidden bg-gradient-to-r from-blue-500/90 to-purple-600/90 backdrop-blur-sm text-white px-8 py-4 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-lg border border-white/20">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center justify-center">
                      <Play className="w-4 h-4 mr-2" />
                      Get Started
                    </div>
                  </button>
                </Link>
                <Link href="/internships">
                  <button className="group relative overflow-hidden bg-white/10 backdrop-blur-xl border border-white/30 hover:bg-white/20 text-gray-700 px-8 py-4 rounded-full font-medium transition-all duration-300 shadow-lg">
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative">Explore internships</span>
                  </button>
                </Link>
              </div>

              {/* Stats Pills */}
              <div className="mt-10 flex flex-wrap gap-4">
                <div className="bg-white/10 backdrop-blur-sm flex gap-2 border border-white/20 rounded-full px-4 py-2">
                  <FaUserFriends className="h-5 w-5 text-blue-600" />
                  <span className="text-sm text-gray-600">10K+ Students</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm flex gap-2 border border-white/20 rounded-full px-4 py-2">
                  <FaBookOpen className="h-5 w-5 text-indigo-600" />
                  <span className="text-sm text-gray-600">
                    15+ Internship Domains
                  </span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm flex gap-2 border border-white/20 rounded-full px-4 py-2">
                  <FaMedal className="h-5 w-5 text-purple-600" />
                  <span className="text-sm text-gray-600">
                    95% Success Rate
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Enhanced Glass Image Container */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <div className="relative">
            {/* Main Glass Container */}
            <div className="relative bg-white/10 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl border border-white/20 animate-float">
              {/* Inner Glass Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl"></div>

              {/* Image */}
              <div className="relative">
                <Image
                  src="/assets/gif/home.gif"
                  alt="Learning Animation"
                  width={400}
                  height={400}
                  className="rounded-2xl shadow-lg"
                  priority
                  style={{ width: "100%", height: "auto" }}
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent rounded-2xl"></div>
              </div>
            </div>

            {/* Floating Glass Elements */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-white/15 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg animate-float flex items-center justify-center">
              <div className="w-4 h-4 bg-blue-400/70 rounded-full animate-pulse"></div>
            </div>

            <div
              className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/15 backdrop-blur-sm rounded-2xl border border-white/30 shadow-lg animate-float flex items-center justify-center"
              style={{ animationDelay: "1s" }}
            >
              <div className="w-6 h-6 bg-purple-400/70 rounded-full animate-pulse"></div>
            </div>

            <div
              className="absolute top-1/2 -right-10 w-8 h-8 bg-white/15 backdrop-blur-sm rounded-xl border border-white/30 shadow-lg animate-float flex items-center justify-center"
              style={{ animationDelay: "2s" }}
            >
              <div className="w-2 h-2 bg-indigo-400/70 rounded-full animate-pulse"></div>
            </div>

            {/* Subtle Glow Effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/5 to-purple-400/5 rounded-3xl blur-2xl scale-110 -z-10"></div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-50 w-full hidden md:flex justify-center pointer-events-none sm:bottom-8">
        <button
          onClick={scrollToContent}
          className="group flex flex-col items-center text-gray-600/80 hover:text-blue-600 transition-all duration-300 pointer-events-auto"
        >
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-3 shadow-lg group-hover:bg-white/20 transition-all duration-300">
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </div>
          <span className="text-xs mt-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
            Scroll to explore
          </span>
        </button>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float:nth-child(2) {
          animation-delay: 2s;
        }

        .animate-float:nth-child(3) {
          animation-delay: 4s;
        }
        @media (max-width: 640px) {
          .fixed.bottom-4 {
            bottom: 1rem;
          }
          .fixed.sm\\:bottom-8 {
            bottom: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
