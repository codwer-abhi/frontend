"use client";

import { GraduationCap, Rocket, Building2, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import GlassCard from "../GlassCard";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function ShikshArtOS() {
  const cardData = [
    {
      title: "Student",
      desc: "Transform your career with gamified upskilling and hybrid training programs",
      icon: <GraduationCap className="text-blue-600 w-7 h-7" />,
      skills: [
        "Hybrid Internships",
        "Skill Certification",
        "Placement Support",
      ],
      gradient: "from-blue-500 to-purple-600",
      hover: "hover:from-blue-400 hover:to-purple-500",
    },
    {
      title: "College",
      desc: "Scale your business with our comprehensive startup support and mentorship programs",
      icon: <Rocket className="text-purple-600 w-7 h-7" />,
      skills: [
        "Featured modules",
        "Internship Opportunities",
        "Industry Exposure",
      ],
      gradient: "from-purple-500 to-indigo-600",
      hover: "hover:from-purple-400 hover:to-indigo-500",
    },
    {
      title: "Startup",
      desc: "Enhance students's skills with our internship opportunities and development solutions",
      icon: <Building2 className="text-indigo-600 w-7 h-7" />,
      skills: ["Corporate Training", "Skill Assessment", "Team Development"],
      gradient: "from-indigo-500 to-blue-600",
      hover: "hover:from-indigo-400 hover:to-blue-500",
    },
    {
      title: "Freelancer",
      desc: "Build your freelance career with specialized skills and client acquisition strategies",
      icon: <Briefcase className="text-green-600 w-7 h-7" />,
      skills: ["Skill Development", "Client Acquisition", "Portfolio Building"],
      gradient: "from-green-500 to-blue-600",
      hover: "hover:from-green-400 hover:to-blue-500",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
      <section id="shikshart-os" className="text-gray-800 py-20 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Start Your{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
              Journey
            </span>
            ?
          </h2>
          <p className="text-gray-600 text-lg mx-auto mb-12">
            From skill development to career success - choose your perfect path.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cardData.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
            >
              <GlassCard>
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-white/50 p-3 rounded-xl">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
                  <ul className="mt-4 text-sm text-gray-600 list-disc list-inside space-y-1">
                    {item.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                  <Link href="/registration" passHref legacyBehavior>
                    <button
                      className={`mt-6 w-full bg-gradient-to-r ${item.gradient} ${item.hover} text-white py-2 rounded-xl text-sm font-medium transition-all duration-300`}
                    >
                      Get Started →
                    </button>
                  </Link>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
