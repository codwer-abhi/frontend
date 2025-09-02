"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Shield,
  Database,
  Settings,
  Server,
  Bot,
  Briefcase,
  TestTube,
  Eye,
  Share2,
} from "lucide-react";
import GlassCard from "@/components/GlassCard";

const privacyItems = [
  {
    icon: <Database className="w-6 h-6" />,
    title: "What We Collect",
    text: [
      "Name, email ID, phone number",
      "Educational background & preferences",
      "Device data (IP, location, browser)",
      "Resume, LinkedIn (for internships/jobs)",
      "Payment information (if any paid service used)",
      "Feedback & usage behavior on our site",
    ],
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: <Eye className="w-6 h-6" />,
    title: "Why We Collect It",
    text: [
      "Create personalized learning experiences",
      "Connect you to internship/job opportunities",
      "Improve our offerings through analytics",
      "Communicate relevant updates, content, or events",
      "Prevent fraud or misuse of services",
    ],
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: <Share2 className="w-6 h-6" />,
    title: "Who We Share It With",
    text: "We do not sell your data. We may share limited data with partnered educational institutions or companies (with consent), payment processors (Razorpay, Stripe, etc.), analytics platforms (like Google Analytics), and government/legal bodies when required by law.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "Your Control",
    text: [
      "Opt-out of marketing emails anytime",
      "Request access, correction, or deletion of your data",
      "Deactivate your account via support",
    ],
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: <Server className="w-6 h-6" />,
    title: "Data Storage",
    text: "Your data is stored on secure servers with strict access controls. In case of any breach, we&apos;ll notify you within 72 hours.",
    gradient: "from-red-500 to-pink-500",
  },
  {
    icon: <Bot className="w-6 h-6" />,
    title: "AI/Chatbot Usage",
    text: "We&apos;ll use AI tools for learning assistance. No sensitive info should be shared in chat.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: "Internship Data Policy",
    text: "Resume and applications are shared only with companies you apply to. No third-party access.",
    gradient: "from-teal-500 to-green-500",
  },
  {
    icon: <TestTube className="w-6 h-6" />,
    title: "Beta Feature Disclaimer",
    text: "Some features are experimental. Use at your own discretion.",
    gradient: "from-yellow-500 to-orange-500",
  },
];

export default function PrivacyPolicyPage() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden pt-10">
      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Header Section */}
        <div className="mb-20 p-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              animate={{
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl">
                <Shield className="w-10 h-10 text-white" />
              </div>
            </motion.div>
            <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 mb-6">
              Privacy Policy
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            >
              Welcome to{" "}
              <span className="text-blue-600 font-semibold">Shikshart</span>{" "}
              (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). Your privacy
              matters to us. This Privacy Policy outlines how we collect, use,
              and protect your data when you interact with our platform,
              products, and services.
            </motion.p>
          </motion.div>
        </div>

        {/* Privacy Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {privacyItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                z: 50,
              }}
              onHoverStart={() => setActiveCard(index)}
              onHoverEnd={() => setActiveCard(null)}
              className="group relative"
            >
              <GlassCard
                className={`relative h-full p-6 transition-all duration-500 hover:shadow-2xl overflow-hidden ${activeCard === index ? "shadow-blue-500/25 shadow-2xl" : ""}`}
              >
                {/* Icon */}
                <div
                  className={`relative z-10 w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <div className="text-white">{item.icon}</div>
                </div>
                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  {Array.isArray(item.text) ? (
                    <ul className="space-y-2">
                      {item.text.map((textItem, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + i * 0.1 }}
                          className="text-gray-600 flex items-start group-hover:text-gray-700 transition-colors duration-300"
                        >
                          <span className="text-blue-500 mr-3 mt-1.5">•</span>
                          <span className="text-sm leading-relaxed">
                            {textItem}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                      {item.text}
                    </p>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          style={{ y }}
          className="text-center"
        >
          <GlassCard className="p-8 max-w-2xl mx-auto">
            <motion.h2
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 mb-8"
              style={{
                backgroundSize: "200% 200%",
              }}
            >
              Contact Us
            </motion.h2>
            <p className="text-gray-600 mb-6">
              If you have any questions about our Privacy Policy, please contact
              us at:
            </p>
            <div className="space-y-2 text-gray-700">
              <p>
                <strong>Email:</strong> connect@shikshart.com
              </p>
              <p>
                <strong>Phone:</strong> +91 92506 96982 +91 97929 49822{" "}
              </p>
              <p>
                <strong>Address:</strong> B-2013, Indira Nagar Rd, opposite of
                PNB, B Block, Indira Nagar, Lucknow, Uttar Pradesh 226016
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
