import { useAuthStore } from '@/lib/authStore';
import { Search, Bell } from 'lucide-react';

export default function DashboardHeader() {
  const { user } = useAuthStore();
  return (
    <div className="relative z-10 flex items-center justify-between px-8 py-4 mb-8 rounded-2xl bg-white/20 backdrop-blur-lg shadow-lg border border-white/20">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900/90 dark:text-white/90">
          Welcome Back, <span className="text-blue-600 dark:text-blue-400">{user?.name?.split(' ')[0] || 'User'}!</span>
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 rounded-xl bg-white/60 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-inner border border-white/30 placeholder-gray-500"
          />
          <Search className="absolute left-2 top-2.5 w-5 h-5 text-gray-400" />
        </div>
        <button className="relative p-2 rounded-full bg-white/40 hover:bg-blue-100/60 transition">
          <Bell className="w-6 h-6 text-blue-500" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-md border-2 border-white">
          <span className="text-lg font-bold text-white">
            {user?.name ? user.name[0].toUpperCase() : 'U'}
          </span>
        </div>
      </div>
    </div>
  );
} 