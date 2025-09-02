'use client'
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
import { useState, useRef } from "react";

const domains = [
  {
    name: "Digital Marketing",
    path: "/internships/digital-marketing",
    icon: Megaphone,
    subtitle: "SEO, Social Media, Content & Ads",
    gradient: "from-pink-500 to-rose-500",
    bgGradient: "from-pink-50 to-rose-50",
    hoverGradient: "from-pink-100 to-rose-100",
  },
  {
    name: "Web Development",
    path: "/internships/web-development",
    icon: Code,
    subtitle: "Build modern websites & web apps",
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-50 to-cyan-50",
    hoverGradient: "from-blue-100 to-cyan-100",
  },
  {
    name: "App Development",
    icon: Smartphone,
    subtitle: "Create mobile apps for Android & iOS",
    gradient: "from-green-500 to-emerald-500",
    bgGradient: "from-green-50 to-emerald-50",
    hoverGradient: "from-green-100 to-emerald-100",
  },
  {
    name: "AI/ML",
    path: "/internships/ai-ml",
    icon: BrainCircuit,
    subtitle: "Machine learning, AI, and automation",
    gradient: "from-purple-500 to-violet-500",
    bgGradient: "from-purple-50 to-violet-50",
    hoverGradient: "from-purple-100 to-violet-100",
  },
  {
    name: "Data Analysis",
    path: "/internships/data-analysis",
    icon: PieChart,
    subtitle: "Transform raw data into actionable insights",
    gradient: "from-orange-500 to-amber-500",
    bgGradient: "from-orange-50 to-amber-50",
    hoverGradient: "from-orange-100 to-amber-100",
  },
  {
    name: "Data Science",
    path: "/internships/data-science",
    icon: BrainCog,
    subtitle: "Build predictive models and uncover patterns",
    gradient: "from-indigo-500 to-blue-500",
    bgGradient: "from-indigo-50 to-blue-50",
    hoverGradient: "from-indigo-100 to-blue-100",
  },
  {
    name: "Cyber Security",
    path: "/internships/cyber-security",
    icon: ShieldCheck,
    subtitle: "Secure systems and protect data",
    gradient: "from-red-500 to-pink-500",
    bgGradient: "from-red-50 to-pink-50",
    hoverGradient: "from-red-100 to-pink-100",
  },
  {
    name: "Blockchain",
    icon: Blocks,
    subtitle: "Decentralized apps & smart contracts",
    gradient: "from-yellow-500 to-orange-500",
    bgGradient: "from-yellow-200 to-orange-100",
    hoverGradient: "from-yellow-100 to-orange-100",
  },
  {
    name: "Cloud Computing",
    icon: Cloud,
    subtitle: "Deploy and scale in the cloud",
    gradient: "from-sky-500 to-blue-500",
    bgGradient: "from-sky-50 to-blue-50",
    hoverGradient: "from-sky-100 to-blue-100",
  },
  {
    name: "DevOps",
    path: "/internships/devops",
    icon: ServerCog,
    subtitle: "Automate, deploy, and monitor systems",
    gradient: "from-teal-500 to-cyan-500",
    bgGradient: "from-teal-50 to-cyan-50",
    hoverGradient: "from-teal-100 to-cyan-100",
  },
  {
    name: "UI/UX design",
    path: "/internships/designing",
    icon: ServerCog,
    subtitle: "Automate, deploy, and monitor systems",
    gradient: "from-teal-500 to-cyan-500",
    bgGradient: "from-teal-50 to-cyan-50",
    hoverGradient: "from-teal-100 to-cyan-100",
  },
  {
    name: "sales",
    path: "/internships/sales",
    icon: ServerCog,
    subtitle: "Automate, deploy, and monitor systems",
    gradient: "from-teal-500 to-cyan-500",
    bgGradient: "from-teal-50 to-cyan-50",
    hoverGradient: "from-teal-100 to-cyan-100",
  },
];

// GlassCard style for glassmorphism and 3D hover
const GlassCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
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
            <span className="text-gray-600 text-lg font-medium">Discover Your Future</span>
            <Sparkles className="w-8 h-8 text-yellow-300 ml-3 animate-pulse" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text bg-gradient-to-r from-white to-blue-100">
            Explore Internships
          </h1>
          
          <p className="text-xl text-gray-900 max-w-3xl mx-auto leading-relaxed">
            Launch your career with hands-on experience in cutting-edge technologies. 
            Choose from diverse domains and build skills that matter in today&apos;s digital world.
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
          {domains.map((domain, index) => {
            const Icon = domain.icon;
            return (
              <Link
                key={domain.name}
                href={domain.path ?? '#'}
                className="group block"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <GlassCard>
                <div
                  className={`
                    relative overflow-hidden rounded-2xl border border-gray-200/50 
                    bg-gradient-to-br ${domain.bgGradient} backdrop-blur-sm
                    hover:shadow-2xl hover:shadow-purple-500/10 
                    transform hover:scale-[1.02] hover:-translate-y-1
                    transition-all duration-500 ease-out
                    group-hover:bg-gradient-to-br ${domain.hoverGradient}
                  `}
                >
                  {/* Animated border gradient */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${domain.gradient} opacity-20 blur-sm`}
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
                        bg-gradient-to-br ${domain.gradient} 
                        group-hover:opacity-30 group-hover:scale-110 
                        transition-all duration-500 blur-xl
                      `}
                      ></div>
                      <div
                        className={`
                        relative w-16 h-16 rounded-2xl 
                        bg-gradient-to-br ${domain.gradient} 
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
                        {domain.name}
                      </h3>

                      <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                        {domain.subtitle}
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
                    bg-gradient-to-r ${domain.gradient} 
                    transform scale-x-0 group-hover:scale-x-100 
                    transition-transform duration-500 ease-out
                  `}
                  ></div>
                </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA Section */}
      <GlassCard className="py-16">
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
      </GlassCard>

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
