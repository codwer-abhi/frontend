"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Users,
  GraduationCap,
  FileText,
  Settings,
  ShieldCheck,
  LogOut,
  BookOpen,
  Award,
  User,
  Lightbulb,
} from "lucide-react";
import Image from "next/image";

const sidebarItems = [
  { icon: BarChart3, label: "Dashboard", path: "/admin/dashboard" },
  { icon: User, label: "Admins", path: "/admin/admins" },
  { icon: GraduationCap, label: "Internships", path: "/admin/internships" },
  { icon: BookOpen, label: "CIT Tests", path: "/admin/cit" },
  { icon: BookOpen, label: "Enquiries", path: "/admin/enquiries" },
  { icon: BookOpen, label: "Contact", path: "/admin/contact" },
  { icon: FileText, label: "Feedback", path: "/admin/feedback" },
  { icon: User, label: "Instructors", path: "/admin/instructors" },
  { icon: Users, label: "Users", path: "/admin/users" },
  { icon: Award, label: "Certificates", path: "/admin/certificates" },
  { icon: Settings, label: "Settings", path: "/admin/settings" },
  { icon: Lightbulb, label: "Insights", path: "/admin/insights" },
];

export default function CombinedAdminSidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  // Mobile sidebar toggle button
  return (
    <>
      <button
        className="fixed top-4 left-4 z-40 bg-blue-600 text-white p-2 rounded-full shadow-lg md:hidden"
        onClick={() => setIsMobileOpen(true)}
        aria-label="Open sidebar"
      >
        <svg
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="feather feather-menu"
        >
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>
      <motion.div
        animate={{ width: isExpanded ? 240 : 72 }}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        className={`relative min-h-screen md:flex flex-col z-20 transition-all duration-300 bg-white/10 hidden`}
        style={{ minWidth: isExpanded ? 240 : 72 }}
      >
        {/* Background and glass effect */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/dashboard-bg.png"
            alt="Sidebar Background"
            className="w-full h-full object-cover opacity-60"
            fill
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-blue-800/60 to-indigo-900/60 backdrop-blur-xl" />
        </div>
        <div className="absolute inset-0 z-10 backdrop-blur-2xl bg-white/10 border-r border-white/20" />

        {/* Header */}
        <div className="relative z-20 flex items-center justify-center h-20 border-b border-white/10 mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="text-xl font-bold text-white tracking-wide"
              >
                Admin Panel
              </motion.span>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="relative z-20 flex-1 p-2 space-y-2 flex flex-col">
          {sidebarItems.map((item, index) => {
            const isActive =
              pathname === item.path ||
              (item.path !== "/" && pathname.startsWith(item.path));
            return (
              <Link href={item.path} key={index} passHref legacyBehavior>
                <div
                  className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors text-gray-200 hover:bg-white/10 ${isActive ? "bg-white/20 text-white font-semibold" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.span
                          initial={{ opacity: 0, x: -20 }}
                          animate={{
                            opacity: 1,
                            x: 0,
                            transition: { delay: 0.1 },
                          }}
                          exit={{ opacity: 0 }}
                          className="font-medium text-sm"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </Link>
            );
          })}

          {/* Logout */}
          <Link href="/admin" passHref legacyBehavior>
            <div className="flex items-center p-3 rounded-lg cursor-pointer bottom-0 transition-colors text-red-400 hover:bg-red-100/10 mt-4">
              <LogOut className="w-5 h-5 flex-shrink-0" />
              <AnimatePresence>
                {isExpanded && (
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
                    exit={{ opacity: 0 }}
                    className="ml-4 font-medium"
                  >
                    Logout
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </Link>
        </nav>
      </motion.div>
      {/* Mobile sidebar overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex">
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="bg-white w-64 h-full shadow-2xl p-4 flex flex-col"
          >
            <button
              className="self-end mb-4 text-gray-700 hover:text-blue-600"
              onClick={() => setIsMobileOpen(false)}
              aria-label="Close sidebar"
            >
              <svg
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="feather feather-x"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            {/* Sidebar content for mobile (reuse sidebarItems) */}
            {sidebarItems.map((item, index) => {
              const isActive =
                pathname === item.path ||
                (item.path !== "/" && pathname.startsWith(item.path));
              return (
                <Link href={item.path} key={index} passHref legacyBehavior>
                  <div
                    className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors text-gray-700 hover:bg-blue-50 ${isActive ? "bg-blue-100 text-blue-700 font-semibold" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="font-medium text-sm">{item.label}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
            <Link href="/admin" passHref legacyBehavior>
              <div className="flex items-center p-3 rounded-lg cursor-pointer transition-colors text-red-500 hover:bg-red-100/40 mt-4">
                <LogOut className="w-5 h-5 flex-shrink-0" />
                <span className="ml-4 font-medium">Logout</span>
              </div>
            </Link>
          </motion.div>
          <div className="flex-1" onClick={() => setIsMobileOpen(false)} />
        </div>
      )}
    </>
  );
}
