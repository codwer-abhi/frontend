/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState, useRef } from "react";
import {
  Code,
  Users,
  Clock,
  Wrench,
  Target,
  Gift,
  Award,
  Calendar,
  MapPin,
  Star,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
};

const GlassCard = ({ children, className = "" }: GlassCardProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: { clientX: number; clientY: number }) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    setMousePosition({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div
      ref={cardRef}
      className={`relative backdrop-blur-lg bg-white/20 border border-white/30 rounded-2xl shadow-xl overflow-hidden transition-all duration-300 ease-out hover:shadow-2xl ${className}`}
      style={{
        transform: `perspective(1000px) rotateX(${mousePosition.x}deg) rotateY(${mousePosition.y}deg)`,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
    >
      {/* Sliding shine effect */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent transform transition-transform duration-700 ${
          isHovered ? "translate-x-full" : "-translate-x-full"
        }`}
        style={{ width: "100px" }}
      />

      {/* Floating elements for depth */}
      <div className="absolute top-3 right-3 w-16 h-16 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-xl" />
      <div className="absolute bottom-3 left-3 w-12 h-12 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-full blur-xl" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

// Main internship detail page component
type InternshipPageProps = {
  title: string;
  description: string;
  priceRange: string;
  duration: string;
  targetAudience: string[];
  curriculum: { topic: string; week: string; details: string }[];
  outcomes: string[];
  stacks: string[];
  tools: string[];
  requirements: string[];
  perks: string[];
  path: string;
};

const InternshipPage = ({
  title,
  description,
  priceRange,
  duration,
  targetAudience,
  curriculum,
  outcomes,
  stacks,
  tools,
  requirements,
  perks,
  path,
}: InternshipPageProps) => {
  const router = useRouter();

  return (
    <div
      className="min-h-screen xl:pt-25 lg:pt-25 md:pt-10"
      style={{
        background:
          "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)",
      }}
    >
      {/* Header */}
      <div className="py-5 pt-20 lg:pt-0">
        <div className="max-w-7xl mx-auto">
          <div className="px-6 relative max-w-7xl inset-0 rounded-3xl border-none mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 z-10">
            {/* Left Side - Glass Card Content */}
            <div className="flex flex-col items-start justify-between gap-5">
              <div className="w-full text-center sm:text-left">
                <h1 className="text-2xl sm:text-4xl font-bold text-slate-800 mb-2">
                  {title}
                </h1>
                <p className="text-slate-600 text-lg">{description}</p>
              </div>
              <div className="w-full text-center sm:text-left">
                <div className="text-2xl font-bold text-emerald-600">
                  {priceRange}
                </div>
                <div className="text-slate-600">Investment Range</div>
              </div>
            </div>

            {/* Right Side - Enhanced Glass Image Container */}
            <div className="w-100 lg:w-1/2 flex justify-center lg:justify-end">
              <div className="relative">
                {/* Main Glass Container */}
                <div className="relative bg-white/10 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl border border-white/20 animate-float">
                  {/* Inner Glass Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-3xl"></div>

                  {/* Image */}
                  <div className="relative">
                    <Image
                      src={path}
                      alt="Learning Animation"
                      width={400}
                      height={400}
                      className="rounded-2xl shadow-lg"
                      priority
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
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Quick Info Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <GlassCard className="p-6 text-center">
            <Clock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-800 mb-1">Duration</h3>
            <p className="text-slate-600">{duration}</p>
          </GlassCard>

          <GlassCard className="p-6 text-center">
            <Users className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-800 mb-1">Batch Size</h3>
            <p className="text-slate-600">15-20 Students</p>
          </GlassCard>

          <GlassCard className="p-6 text-center">
            <MapPin className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-800 mb-1">Mode</h3>
            <p className="text-slate-600">Online + Offline</p>
          </GlassCard>

          <GlassCard className="p-6 text-center">
            <Star className="w-8 h-8 text-orange-600 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-800 mb-1">Rating</h3>
            <p className="text-slate-600">4.8/5 ⭐</p>
          </GlassCard>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - 2/3 width */}
          <div className="lg:col-span-2 space-y-8">
            {/* Target Audience */}
            <GlassCard className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-slate-800">
                  Who&apos;s This For?
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {targetAudience.map(
                  (
                    item:
                      | string
                      | number
                      | bigint
                      | boolean
                      | React.ReactElement<
                          unknown,
                          string | React.JSXElementConstructor<any>
                        >
                      | Iterable<React.ReactNode>
                      | React.ReactPortal
                      | Promise<
                          | string
                          | number
                          | bigint
                          | boolean
                          | React.ReactPortal
                          | React.ReactElement<
                              unknown,
                              string | React.JSXElementConstructor<any>
                            >
                          | Iterable<React.ReactNode>
                          | null
                          | undefined
                        >
                      | null
                      | undefined,
                    index: React.Key | null | undefined,
                  ) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-white/10 rounded-lg"
                    >
                      <div className="w-3 h-3 bg-blue-500 rounded-full" />
                      <span className="text-slate-700">{item}</span>
                    </div>
                  ),
                )}
              </div>
            </GlassCard>

            {/* Curriculum */}
            <GlassCard className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-bold text-slate-800">
                  Curriculum
                </h2>
              </div>
              <div className="space-y-4">
                {curriculum.map(
                  (
                    item: {
                      topic:
                        | string
                        | number
                        | bigint
                        | boolean
                        | React.ReactElement<
                            unknown,
                            string | React.JSXElementConstructor<any>
                          >
                        | Iterable<React.ReactNode>
                        | React.ReactPortal
                        | Promise<
                            | string
                            | number
                            | bigint
                            | boolean
                            | React.ReactPortal
                            | React.ReactElement<
                                unknown,
                                string | React.JSXElementConstructor<any>
                              >
                            | Iterable<React.ReactNode>
                            | null
                            | undefined
                          >
                        | null
                        | undefined;
                      week:
                        | string
                        | number
                        | bigint
                        | boolean
                        | React.ReactElement<
                            unknown,
                            string | React.JSXElementConstructor<any>
                          >
                        | Iterable<React.ReactNode>
                        | React.ReactPortal
                        | Promise<
                            | string
                            | number
                            | bigint
                            | boolean
                            | React.ReactPortal
                            | React.ReactElement<
                                unknown,
                                string | React.JSXElementConstructor<any>
                              >
                            | Iterable<React.ReactNode>
                            | null
                            | undefined
                          >
                        | null
                        | undefined;
                      details:
                        | string
                        | number
                        | bigint
                        | boolean
                        | React.ReactElement<
                            unknown,
                            string | React.JSXElementConstructor<any>
                          >
                        | Iterable<React.ReactNode>
                        | React.ReactPortal
                        | Promise<
                            | string
                            | number
                            | bigint
                            | boolean
                            | React.ReactPortal
                            | React.ReactElement<
                                unknown,
                                string | React.JSXElementConstructor<any>
                              >
                            | Iterable<React.ReactNode>
                            | null
                            | undefined
                          >
                        | null
                        | undefined;
                    },
                    index: React.Key | null | undefined,
                  ) => (
                    <div
                      key={index}
                      className="p-4 bg-white/10 rounded-lg border-l-4 border-purple-500"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-slate-800">
                          {item.topic}
                        </h3>
                        <span className="text-sm text-purple-600 font-medium">
                          {item.week}
                        </span>
                      </div>
                      <p className="text-slate-600">{item.details}</p>
                    </div>
                  ),
                )}
              </div>
            </GlassCard>

            {/* Learning Outcomes */}
            <GlassCard className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-6 h-6 text-red-600" />
                <h2 className="text-2xl font-bold text-slate-800">
                  What You&apos;ll Build
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {outcomes.map(
                  (
                    outcome:
                      | string
                      | number
                      | bigint
                      | boolean
                      | React.ReactElement<
                          unknown,
                          string | React.JSXElementConstructor<any>
                        >
                      | Iterable<React.ReactNode>
                      | React.ReactPortal
                      | Promise<
                          | string
                          | number
                          | bigint
                          | boolean
                          | React.ReactPortal
                          | React.ReactElement<
                              unknown,
                              string | React.JSXElementConstructor<any>
                            >
                          | Iterable<React.ReactNode>
                          | null
                          | undefined
                        >
                      | null
                      | undefined,
                    index: React.Key | null | undefined,
                  ) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-3 bg-white/10 rounded-lg"
                    >
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2" />
                      <span className="text-slate-700">{outcome}</span>
                    </div>
                  ),
                )}
              </div>
            </GlassCard>
          </div>

          {/* Right Column - 1/3 width */}
          <div className="space-y-8">
            {/* Tech Stack */}
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Code className="w-6 h-6 text-purple-600" />
                <h3 className="text-xl font-bold text-slate-800">Tech Stack</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {stacks.map(
                  (
                    stack:
                      | string
                      | number
                      | bigint
                      | boolean
                      | React.ReactElement<
                          unknown,
                          string | React.JSXElementConstructor<any>
                        >
                      | Iterable<React.ReactNode>
                      | React.ReactPortal
                      | Promise<
                          | string
                          | number
                          | bigint
                          | boolean
                          | React.ReactPortal
                          | React.ReactElement<
                              unknown,
                              string | React.JSXElementConstructor<any>
                            >
                          | Iterable<React.ReactNode>
                          | null
                          | undefined
                        >
                      | null
                      | undefined,
                    index: React.Key | null | undefined,
                  ) => (
                    <span
                      key={index}
                      className="px-3 py-2 bg-purple-100/50 text-purple-800 rounded-lg text-sm font-medium"
                    >
                      {stack}
                    </span>
                  ),
                )}
              </div>
            </GlassCard>

            {/* Tools */}
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Wrench className="w-6 h-6 text-orange-600" />
                <h3 className="text-xl font-bold text-slate-800">
                  Tools & Platforms
                </h3>
              </div>
              <div className="space-y-2">
                {tools.map(
                  (
                    tool:
                      | string
                      | number
                      | bigint
                      | boolean
                      | React.ReactElement<
                          unknown,
                          string | React.JSXElementConstructor<any>
                        >
                      | Iterable<React.ReactNode>
                      | React.ReactPortal
                      | Promise<
                          | string
                          | number
                          | bigint
                          | boolean
                          | React.ReactPortal
                          | React.ReactElement<
                              unknown,
                              string | React.JSXElementConstructor<any>
                            >
                          | Iterable<React.ReactNode>
                          | null
                          | undefined
                        >
                      | null
                      | undefined,
                    index: React.Key | null | undefined,
                  ) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 bg-white/10 rounded-lg"
                    >
                      <div className="w-2 h-2 bg-orange-500 rounded-full" />
                      <span className="text-slate-700">{tool}</span>
                    </div>
                  ),
                )}
              </div>
            </GlassCard>

            {/* Requirements */}
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-6 h-6 text-green-600" />
                <h3 className="text-xl font-bold text-slate-800">
                  Requirements
                </h3>
              </div>
              <div className="space-y-2">
                {requirements.map(
                  (
                    req:
                      | string
                      | number
                      | bigint
                      | boolean
                      | React.ReactElement<
                          unknown,
                          string | React.JSXElementConstructor<any>
                        >
                      | Iterable<React.ReactNode>
                      | React.ReactPortal
                      | Promise<
                          | string
                          | number
                          | bigint
                          | boolean
                          | React.ReactPortal
                          | React.ReactElement<
                              unknown,
                              string | React.JSXElementConstructor<any>
                            >
                          | Iterable<React.ReactNode>
                          | null
                          | undefined
                        >
                      | null
                      | undefined,
                    index: React.Key | null | undefined,
                  ) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 bg-white/10 rounded-lg"
                    >
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-slate-700">{req}</span>
                    </div>
                  ),
                )}
              </div>
            </GlassCard>

            {/* Perks */}
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Gift className="w-6 h-6 text-indigo-600" />
                <h3 className="text-xl font-bold text-slate-800">
                  Perks & Benefits
                </h3>
              </div>
              <div className="space-y-2">
                {perks.map(
                  (
                    perk:
                      | string
                      | number
                      | bigint
                      | boolean
                      | React.ReactElement<
                          unknown,
                          string | React.JSXElementConstructor<any>
                        >
                      | Iterable<React.ReactNode>
                      | React.ReactPortal
                      | Promise<
                          | string
                          | number
                          | bigint
                          | boolean
                          | React.ReactPortal
                          | React.ReactElement<
                              unknown,
                              string | React.JSXElementConstructor<any>
                            >
                          | Iterable<React.ReactNode>
                          | null
                          | undefined
                        >
                      | null
                      | undefined,
                    index: React.Key | null | undefined,
                  ) => (
                    <div
                      key={index}
                      className="flex items-start gap-2 p-2 bg-white/10 rounded-lg"
                    >
                      <Gift className="w-4 h-4 text-indigo-500 mt-0.5" />
                      <span className="text-slate-700 text-sm">{perk}</span>
                    </div>
                  ),
                )}
              </div>
            </GlassCard>

            {/* CTA */}
            <GlassCard className="p-6">
              <button
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover:from-blue-700 hover:to-purple-700 text-lg"
                onClick={() => router.push('/internships/apply')}
              >
                Apply Now
              </button>
              <p className="text-center text-slate-600 text-sm mt-3">
                Limited seats available
              </p>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternshipPage;
