"use client";
import { useAuthStore } from "@/lib/authStore";
import {
  Bell,
  GraduationCap,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function AdminHeader() {
  const { user } = useAuthStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const displayName = user?.name || user?.email || "Admin";

  return (
    <div className="w-full relative z-10 flex items-center justify-between rounded-2xl backdrop-blur-lg bg-gray-100 text-zinc-700">
      {/* Header */}
      <header className="w-full px-6 py-4 sticky top-0 z-50">
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Shikshart</h1>
                <p className="text-sm">Admin Dashboard</p>
              </div>
            </div>
            {/* <div className="hidden md:block">
              <span className="text-2xl font-light text-gray-300">
                Welcome Back, {displayName}!
              </span>
            </div> */}
          </div>

          <div className="flex items-center space-x-6">
            {/* <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search courses, students..."
                className=" border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500 w-80"
              />
            </div> */}
            <button className="p-2 rounded-lg hover:bg-white transition-colors duration-200 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                3
              </span>
            </button>
            {/* Profile Dropdown */}
            <div className="relative">
              <div
                className="flex items-center space-x-2 cursor-pointer hover:bg-white rounded-lg p-2 transition-colors duration-200"
                onClick={() => setDropdownOpen((v) => !v)}
              >
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-white">
                    {displayName[0]?.toUpperCase() || "A"}
                  </span>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded shadow-lg py-2 z-50">
                  <Link
                    href="/admin/profile"
                    className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    <User className="w-4 h-4 mr-2" /> Profile
                  </Link>
                  <Link
                    href="/admin/settings"
                    className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    <Settings className="w-4 h-4 mr-2" /> Settings
                  </Link>
                  <Link
                    href="/admin"
                    className="flex items-center px-4 py-2 text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4 mr-2" /> Logout
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
