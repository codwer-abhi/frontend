'use client';

import { useState } from 'react';
import { useAuthStore } from '@/lib/authStore';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  FileText, 
  Book, 
  LogOut,
  Heart,
  LucideIcon,
  User,
  Settings,
  User as UserIcon
} from 'lucide-react';
import Image from 'next/image';

interface SidebarItem {
  name: string;
  subItems: string[];
  path?: string;
}

interface NavLinkProps {
  item: SidebarItem;
  isExpanded: boolean;
  role: string;
}

const icons: Record<string, LucideIcon> = {
  Dashboard: LayoutDashboard,
  Tasks: FileText,
  Library: Book,
  Applicants: Users,
  PostJob: Briefcase,
  Projects: Briefcase,
  Clients: Users,
  Courses: Book,
  Students: Users,
  Saved: Heart,
  Profile: User,
  Settings: Settings,
};

const sidebarItems: Record<string, SidebarItem[]> = {
  student: [
    { name: 'Dashboard', subItems: ['Activity', 'Statistic', 'Performance Cases'], path: '' },
    { name: 'Tasks', subItems: [], path: 'tasks' },
    { name: 'Library', subItems: [], path: 'library' },
    { name: 'Saved', subItems: [], path: 'saved' },
  ],
  company: [
    { name: 'Dashboard', subItems: [], path: '' }, 
    { name: 'Applicants', subItems: [], path: 'applicants' }, 
    { name: 'PostJob', subItems: [], path: 'post-job' }
  ],
  freelancer: [
    { name: 'Dashboard', subItems: [], path: '' }, 
    { name: 'Projects', subItems: [], path: 'projects' }, 
    { name: 'Clients', subItems: [], path: 'clients' }
  ],
  college: [
    { name: 'Dashboard', subItems: [], path: '' }, 
    { name: 'Courses', subItems: [], path: 'courses' }, 
    { name: 'Students', subItems: [], path: 'students' }
  ],
};

const NavLink = ({ item, isExpanded, role }: NavLinkProps) => {
  const Icon = icons[item.name];
  const href = item.path === '' ? `/dashboard/${role}` : `/dashboard/${role}/${item.path}`;
  
  return (
    <Link href={href} passHref>
      <div className="flex items-center p-3 rounded-lg cursor-pointer transition-colors text-gray-200 hover:bg-white/10">
        {Icon && <Icon className="w-6 h-6 flex-shrink-0" />}
        <AnimatePresence>
          {isExpanded && (
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
              exit={{ opacity: 0 }}
              className="ml-4 font-medium"
            >
              {item.name}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </Link>
  );
};

export default function Sidebar() {
  const { user, logout } = useAuthStore();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const role = user?.role || 'student';
  const userItems = sidebarItems[role] || sidebarItems.student;

  const handleLogout = () => {
    logout();
  };

  // Mobile sidebar toggle button
  return (
    <>
      <button
        className="fixed top-4 left-4 z-40 bg-blue-600 text-white p-2 rounded-full shadow-lg md:hidden"
        onClick={() => setIsMobileOpen(true)}
        aria-label="Open sidebar"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-menu"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
      <motion.div
        animate={{ width: isExpanded ? 260 : 80 }}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        className={`relative h-screen flex flex-col z-20 transition-all duration-300 hidden md:flex`}
        style={{ minWidth: isExpanded ? 260 : 80 }}
      >
        {/* Background image and overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/dashboard-bg.png"
            alt="Sidebar Background"
            className="w-full h-full object-cover opacity-60"
            layout="fill"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-blue-800/60 to-indigo-900/60 backdrop-blur-xl" />
        </div>
        {/* Glassmorphism effect */}
        <div className="absolute inset-0 z-10 backdrop-blur-2xl bg-white/10 border-r border-white/20" />

        {/* Header/Logo */}
        <div className="relative z-20 flex items-center justify-center h-20 border-b border-white/10 mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="text-xl font-bold text-white tracking-wide"
              >
                Shikshart LMS
              </motion.span>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="relative z-20 flex-1 p-2 space-y-2">
          {userItems.map((item) => (
            <NavLink
              key={item.name}
              item={item}
              isExpanded={isExpanded}
              role={role}
            />
          ))}
          {/* Profile Link */}
          <Link href="/dashboard/profile" passHref>
            <div className="flex items-center p-3 rounded-lg cursor-pointer transition-colors text-gray-200 hover:bg-white/10 mt-4">
              <UserIcon className="w-6 h-6 flex-shrink-0" />
              <AnimatePresence>
                {isExpanded && (
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
                    exit={{ opacity: 0 }}
                    className="ml-4 font-medium"
                  >
                    Profile
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </Link>
        </nav>

        {/* Profile Section */}
        <div className="relative z-20 p-2 border-t border-white/10 mt-auto">
          <div className="flex items-center p-3 rounded-lg cursor-pointer transition-colors text-gray-200 hover:bg-white/10">
            <User className="w-6 h-6 flex-shrink-0" />
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
                  exit={{ opacity: 0 }}
                  className="ml-4 flex-1"
                >
                  <div className="font-medium text-sm">{user?.name}</div>
                  <div className="text-xs text-gray-400 capitalize">{user?.role}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button onClick={handleLogout} className="flex items-center p-3 rounded-lg w-full text-red-400 hover:bg-red-100/10 mt-2">
            <LogOut className="w-6 h-6 flex-shrink-0" />
            <AnimatePresence>
              {isExpanded && (
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
                  exit={{ opacity: 0 }}
                  className="font-medium ml-4"
                >
                  Logout
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.div>
      {/* Mobile sidebar overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex">
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="bg-white w-64 h-full shadow-2xl p-4 flex flex-col"
          >
            <button
              className="self-end mb-4 text-gray-700 hover:text-blue-600"
              onClick={() => setIsMobileOpen(false)}
              aria-label="Close sidebar"
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-x"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            {/* Sidebar content for mobile (reuse userItems, NavLink, etc.) */}
            {userItems.map((item) => (
              <NavLink
                key={item.name}
                item={item}
                isExpanded={true}
                role={role}
              />
            ))}
            <Link href="/dashboard/profile" passHref>
              <div className="flex items-center p-3 rounded-lg cursor-pointer transition-colors text-gray-700 hover:bg-blue-50 mt-4">
                <UserIcon className="w-6 h-6 flex-shrink-0" />
                <span className="ml-4 font-medium">Profile</span>
              </div>
            </Link>
            <button onClick={handleLogout} className="flex items-center p-3 rounded-lg w-full text-red-500 hover:bg-red-100/40 mt-2">
              <LogOut className="w-6 h-6 flex-shrink-0" />
              <span className="ml-4 font-medium">Logout</span>
            </button>
          </motion.div>
          <div className="flex-1" onClick={() => setIsMobileOpen(false)} />
        </div>
      )}
    </>
  );
}
