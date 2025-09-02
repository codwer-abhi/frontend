"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  MessageSquare,
  Users,
  CreditCard,
  Eye,
  Lock,
  FileText,
  CheckCircle,
} from "lucide-react";
import GlassCard from "../../../components/GlassCard";

const terms = [
  {
    title: "Acceptance of Terms",
    content:
      "By accessing and using Shikshart, you accept and agree to be bound by the terms and provision of this agreement.",
    icon: <CheckCircle className="w-8 h-8" />,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "User Accounts",
    content:
      "You are responsible for maintaining the confidentiality of your account and password. You agree to accept responsibility for all activities that occur under your account.",
    icon: <Users className="w-8 h-8" />,
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    title: "Privacy & Data",
    content:
      "Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the service, to understand our practices.",
    icon: <Eye className="w-8 h-8" />,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Payment Terms",
    content:
      "All purchases are final and non-refundable unless otherwise stated. Prices are subject to change without notice.",
    icon: <CreditCard className="w-8 h-8" />,
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    title: "Intellectual Property",
    content:
      "All content on Shikshart, including text, graphics, logos, and software, is the property of Shikshart and is protected by copyright laws.",
    icon: <FileText className="w-8 h-8" />,
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    title: "Security",
    content:
      "We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.",
    icon: <Lock className="w-8 h-8" />,
    gradient: "from-red-500 to-pink-500",
  },
];

export default function TermsAndConditionsPage() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden px-5 pt-30">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="inline-block mb-6"
        >
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
            <MessageSquare className="w-10 h-10 text-white" />
          </div>
        </motion.div>

        <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 mb-6">
          Terms & Conditions
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
        >
          By using{" "}
          <span className="text-blue-600 font-semibold">Shikshart</span>, you
          agree to the following terms. If you don&apos;t agree, please
          don&apos;t use our platform.
        </motion.p>
      </motion.div>

      {/* Terms Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {terms.map((term, index) => (
          <motion.div
            key={term.title}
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
                className={`relative z-10 w-16 h-16 bg-gradient-to-br ${term.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                <div className="text-white">{term.icon}</div>
              </div>
              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  {term.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{term.content}</p>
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
        className="max-w-4xl mx-auto text-center"
      >
        <GlassCard>
          <div className="p-8 max-w-3xl mx-auto">
            <motion.h2
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 mb-8"
              style={{
                backgroundSize: "200% 200%",
              }}
            >
              Contact Us
            </motion.h2>

            <p className="text-gray-600 mb-6">
              If you have any questions about these Terms & Conditions, please
              contact us at:
            </p>

            <div className="space-y-2 text-gray-700">
              <p>
                <strong>Email:</strong> connect@shikshart.com
              </p>
              <p>
                <strong>Phone:</strong> +91 92506 96982 +91 97929 49822
              </p>
              <p>
                <strong>Address:</strong> B-2013, Indira Nagar Rd, opposite of
                PNB, B Block, Indira Nagar, Lucknow, Uttar Pradesh 226016
              </p>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
