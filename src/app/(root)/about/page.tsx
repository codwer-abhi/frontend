"use client";

import { motion } from "framer-motion";
import GlassCard from "../../../components/GlassCard";

export default function AboutPage() {
  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center py-20 px-4">
      <div className="w-full max-w-4xl flex flex-col items-center">
        <GlassCard className="w-full p-10 mb-10">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl font-bold text-center mb-12 text-gray-800"
          >
            About Shikshart
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-gray-600 mb-6">
              Shikshart is dedicated to empowering students, startups,
              companies, and freelancers with hybrid internships, skill
              certifications, and career support. Our mission is to bridge the
              gap between education and industry, making upskilling accessible
              and effective for everyone.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
              <li>Hybrid Internships</li>
              <li>Skill Certification</li>
              <li>Placement Support</li>
              <li>Startup Mentorship</li>
              <li>Corporate Training</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <div className="flex-1 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl p-4 text-center">
                <span className="block text-2xl font-bold text-blue-700">
                  10,000+
                </span>
                <span className="text-gray-600">Students Upskilled</span>
              </div>
              <div className="flex-1 bg-gradient-to-r from-green-100 to-blue-100 rounded-xl p-4 text-center">
                <span className="block text-2xl font-bold text-green-700">
                  50+
                </span>
                <span className="text-gray-600">Companies & Startups</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40"
              >
                <h3 className="text-xl font-bold mb-4 text-gray-800">
                  Our Mission
                </h3>
                <p className="text-gray-600">
                  To democratize education and create opportunities for learners
                  worldwide through innovative technology and personalized
                  learning experiences.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40"
              >
                <h3 className="text-xl font-bold mb-4 text-gray-800">
                  Our Vision
                </h3>
                <p className="text-gray-600">
                  To become the leading platform that transforms how people
                  learn, grow, and succeed in their careers.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/40"
              >
                <h3 className="text-xl font-bold mb-4 text-gray-800">
                  Our Values
                </h3>
                <p className="text-gray-600">
                  Innovation, accessibility, quality, and community are the core
                  values that drive everything we do.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </GlassCard>
      </div>
    </div>
  );
}
