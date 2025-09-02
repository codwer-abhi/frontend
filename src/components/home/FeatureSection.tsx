"use client";

import { BookOpen, Users, Award, Clock } from "lucide-react";
import GlassCard from "../GlassCard";

const features = [
  {
    icon: <BookOpen className="w-8 h-8 text-blue-600" />,
    title: "One Platform, Many Paths",
    description: "Multiple domains, Curated micro-sprints, Real-world problems",
  },
  {
    icon: <Users className="w-8 h-8 text-purple-600" />,
    title: "Built for Bharat, Designed for Scale",
    description:
      "Vernacular + Hinglish friendly, Low-code, no-code integration, Freelance to founder ecosystem",
  },
  {
    icon: <BookOpen className="w-8 h-8 text-blue-600" />,
    title: "Personalized Learning",
    description:
      "AI-driven curriculum tailored to your learning style and pace.",
  },
  {
    icon: <Users className="w-8 h-8 text-purple-600" />,
    title: "Expert Mentorship",
    description: "Learn from industry professionals and certified instructors.",
  },
  {
    icon: <Award className="w-8 h-8 text-indigo-600" />,
    title: "Certification",
    description: "Earn recognized certificates to boost your career prospects.",
  },
  {
    icon: <Clock className="w-8 h-8 text-blue-600" />,
    title: "Flexible Schedule",
    description: "Learn at your own pace with 24/7 access to internships.",
  },
];

const FeatureSection = () => {
  return (
    <section className="text-gray-800 py-12 sm:py-16 md:py-20 px-2 sm:px-4 md:px-6 z-10 relative">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
          Why Choose{" "}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            Shikshart
          </span>
          ?
        </h2>
        <p className="text-gray-600 text-base sm:text-lg mx-auto mb-6 sm:mb-12">
          Our platform offers a personalized and learning experience designed to
          help you excel in your career.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {features.map((feature) => (
            <GlassCard key={feature.title}>
              <div className="p-5 sm:p-8 flex flex-col items-start">
                <div className="mb-3 sm:mb-4">{feature.icon}</div>
                <h3 className="text-base sm:text-xl font-bold text-gray-800 mb-1 sm:mb-2">
                  {feature.title}
                </h3>
                <div className="text-gray-600 mb-2 sm:mb-4 text-sm sm:text-base">{feature.description}</div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
