import Link from "next/link";
import {
  ServerCog,
  ArrowRight,
  Cloud,
  BrainCog,
  PieChart,
  Sparkles,
  Megaphone,
  Code,
  Smartphone,
  BrainCircuit,
  ShieldCheck,
  Blocks,
} from "lucide-react";
import React, { useRef, useEffect } from "react";
import GlassCard from "@/components/GlassCard";

// Import the iconMap from the internships page or redefine here
const iconMap = {
  Megaphone: Megaphone,
  Code: Code,
  Smartphone: Smartphone,
  BrainCircuit: BrainCircuit,
  ShieldCheck: ShieldCheck,
  Blocks: Blocks,
  Cloud: Cloud,
  ServerCog: ServerCog,
  ArrowRight: ArrowRight,
  PieChart: PieChart,
  BrainCog: BrainCog,
  Sparkles: Sparkles,
};

// Internship type
interface Internship {
  _id: string;
  slug: string;
  name: string;
  subtitle: string;
  icon: string;
}

// Static internship data
const internships: Internship[] = [
  {
    _id: "1",
    slug: "web-development-internship",
    name: "Web Development Intern",
    subtitle:
      "Build modern web applications using React, Next.js, and Node.js.",
    icon: "Code",
  },
  {
    _id: "2",
    slug: "ai-machine-learning-internship",
    name: "AI/ML Intern",
    subtitle: "Work on machine learning models and AI-driven solutions.",
    icon: "BrainCog",
  },
  {
    _id: "3",
    slug: "cloud-computing-internship",
    name: "Cloud Computing Intern",
    subtitle: "Learn to deploy and manage scalable cloud infrastructure.",
    icon: "Cloud",
  },
  {
    _id: "4",
    slug: "cyber-security-internship",
    name: "Cyber Security Intern",
    subtitle: "Protect systems and networks from cyber threats.",
    icon: "ShieldCheck",
  },
  {
    _id: "5",
    slug: "digital-marketing-internship",
    name: "Digital Marketing Intern",
    subtitle: "Drive growth with digital campaigns and analytics.",
    icon: "Megaphone",
  },
  {
    _id: "6",
    slug: "data-analysis-internship",
    name: "Data Analysis Intern",
    subtitle: "Analyze and visualize data to drive business insights.",
    icon: "PieChart",
  },
];

const InternshipPreview: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    if (!isMobile) return;
    const slider = sliderRef.current;
    if (!slider) return;
    const scrollAmount = 280; // px to scroll each time (card width + gap)
    const interval = setInterval(() => {
      if (!slider) return;
      // If at end, scroll back to start
      if (slider.scrollLeft + slider.offsetWidth >= slider.scrollWidth - 5) {
        slider.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        slider.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-2 sm:px-6 py-12 sm:py-20 text-gray-800">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-center">
        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
          Internship{" "}
        </span>
        Opportunities
      </h2>
      <p className="text-gray-600 max-w-4xl text-base text-center sm:text-lg mx-auto mb-6 sm:mb-12">
        Our platform connects you with diverse internship opportunities,
        providing hands-on experience and practical skills to help you launch
        and advance your career.
      </p>
      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto px-0 sm:px-4 lg:px-8 py-6 sm:py-10">
        <div
          ref={sliderRef}
          className="
            flex gap-3 sm:gap-4 overflow-x-auto pb-4 -mx-2 sm:-mx-4 px-2 sm:px-4 hide-scrollbar scroll-snap-x scroll-snap-mandatory
            md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0 md:mx-0 md:px-0
          "
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {internships.map((internship, idx) => {
            const Icon =
              iconMap[internship.icon as keyof typeof iconMap] || ServerCog;
            return (
              <div
                key={internship._id}
                className="min-w-[220px] sm:min-w-[270px] max-w-[270px] flex-shrink-0 scroll-snap-align-start md:min-w-0 md:max-w-none"
              >
                <Link
                  href={`/internships/${internship.slug}`}
                  className="group block"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <GlassCard
                    key={internship._id || idx}
                    className="cursor-pointer group p-3 sm:p-4"
                  >
                    {/* No animated border gradient since no gradient property */}
                    {/* Shine effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                    <div className="relative pb-4">
                      {/* Icon with animated background */}
                      <div className="relative mb-4 h-[90px] sm:h-[120px] flex items-center justify-center">
                        <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-blue-500 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                          <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white drop-shadow-sm" />
                        </div>
                      </div>
                      {/* Content */}
                      <div className="space-y-1 sm:space-y-2">
                        <h3 className="text-base sm:text-lg font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
                          {internship.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                          {internship.subtitle}
                        </p>
                        {/* CTA with animated arrow */}
                        <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700 transition-colors duration-300 text-xs sm:text-base">
                          <span className="mr-2">Learn More</span>
                          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
      <div className="text-center mt-6 sm:mt-10">
        <Link href="/internships">
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-300 shadow-lg text-sm sm:text-base">
            View All Internships
          </button>
        </Link>
      </div>
    </section>
  );
};

export default InternshipPreview;
