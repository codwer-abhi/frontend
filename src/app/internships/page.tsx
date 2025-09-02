"use client";
import Link from "next/link";
import {
  Megaphone,
  Code,
  Smartphone,
  BrainCircuit,
  // BarChart2,
  ShieldCheck,
  Blocks,
  Cloud,
  ServerCog,
  ArrowRight,
  PieChart,
  BrainCog,
  Sparkles,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

// Define proper types for the icon map
type IconComponent = React.ComponentType<{ className?: string }>;

const iconMap: Record<string, IconComponent> = {
  Megaphone,
  Code,
  Smartphone,
  BrainCircuit,
  ShieldCheck,
  Blocks,
  Cloud,
  ServerCog,
  ArrowRight,
  PieChart,
  BrainCog,
  Sparkles,
};

// Define the internship interface
interface Internship {
  _id: string;
  slug: string;
  name: string;
  subtitle: string;
  icon: string;
  bgGradient: string;
  hoverGradient: string;
  gradient: string;
}

const GlassCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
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

export default function InternshipsPage() {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInternships = async () => {
      setLoading(true);
      setError("");
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://shikshartgamifiedlms.onrender.com/api';
        const res = await fetch(`${API_BASE_URL}/internships`);
        const data = await res.json();
        if (!Array.isArray(data)) throw new Error("Invalid internships data");
        setInternships(data);
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : "Unknown error";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };
    fetchInternships();
  }, []);

  return (
    <div className="max-w-6xl mx-auto my-25 w-full">
      {/* Header Section */}
      {/* <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 py-20"> */}
      <div className="relative overflow-hidden pt-10">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-yellow-300 mr-3 animate-pulse" />
            <span className="text-gray-600 text-lg font-medium">
              Discover Your Future
            </span>
            <Sparkles className="w-8 h-8 text-yellow-300 ml-3 animate-pulse" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text bg-gradient-to-r from-white to-blue-100">
            Explore Internships
          </h1>

          <p className="text-xl text-gray-900 max-w-3xl mx-auto leading-relaxed">
            Launch your career with hands-on experience in cutting-edge
            technologies. Choose from diverse domains and build skills that
            matter in today&apos;s digital world.
          </p>

          {/* Scroll indicator */}
          <div className="mt-12 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <p>Loading internships...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : internships.length === 0 ? (
            <p className="text-gray-500">No internships found.</p>
          ) : (
            internships.map((internship, idx) => {
              const Icon = iconMap[internship.icon] || ServerCog;
              return (
                <Link
                  key={internship._id}
                  href={`/internships/${internship.slug}`}
                  className="group block"
                  style={{
                    animationDelay: `${idx * 100}ms`,
                  }}
                >
                  <GlassCard
                    key={internship._id || idx}
                    className="cursor-pointer group"
                  >
                    <div
                      className={`
                    relative overflow-hidden rounded-2xl border border-gray-200/50 
                    bg-gradient-to-br ${internship.bgGradient} backdrop-blur-sm
                    hover:shadow-2xl hover:shadow-purple-500/10 
                    transform hover:scale-[1.02] hover:-translate-y-1
                    transition-all duration-500 ease-out
                    group-hover:bg-gradient-to-br ${internship.hoverGradient}
                  `}
                    >
                      {/* Animated border gradient */}
                      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div
                          className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${internship.gradient} opacity-20 blur-sm`}
                        ></div>
                      </div>

                      {/* Shine effect */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>

                      <div className="relative p-8">
                        {/* Icon with animated background */}
                        <div className="relative mb-6">
                          <div
                            className={`
                        absolute inset-0 rounded-2xl opacity-20 
                        bg-gradient-to-br ${internship.gradient} 
                        group-hover:opacity-30 group-hover:scale-110 
                        transition-all duration-500 blur-xl
                      `}
                          ></div>
                          <div
                            className={`
                        relative w-16 h-16 rounded-2xl 
                        bg-gradient-to-br ${internship.gradient} 
                        flex items-center justify-center
                        group-hover:scale-110 group-hover:rotate-3
                        transition-all duration-500 shadow-lg
                      `}
                          >
                            <Icon className="w-8 h-8 text-white drop-shadow-sm" />
                          </div>
                        </div>

                        {/* Content */}
                        <div className="space-y-4">
                          <h3 className="text-2xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
                            {internship.name}
                          </h3>

                          <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                            {internship.subtitle}
                          </p>

                          {/* CTA with animated arrow */}
                          <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300">
                            <span className="mr-2">Learn More</span>
                            <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                          </div>
                        </div>
                      </div>

                      {/* Bottom accent line */}
                      <div
                        className={`
                    absolute bottom-0 left-0 right-0 h-1 
                    bg-gradient-to-r ${internship.gradient} 
                    transform scale-x-0 group-hover:scale-x-100 
                    transition-transform duration-500 ease-out
                  `}
                      ></div>
                    </div>
                  </GlassCard>
                </Link>
              );
            })
          )}
        </div>
      </div>

      {/* Bottom CTA Section */}
      {/* <GlassCard className="py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Join thousands of students who have kickstarted their careers with
            our internship programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300">
              Get Started Today
            </button>
            <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </GlassCard> */}

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

