"use client";
import { useAuthStore } from '@/lib/authStore';
import GlassCard from '@/components/GlassCard';
import { User, Mail, Phone, BadgeCheck } from 'lucide-react';
import Image from 'next/image';

export default function ProfilePage() {
  const { user } = useAuthStore();

  if (!user) return <div className="text-center text-lg mt-20">Loading...</div>;

  return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <GlassCard className="max-w-lg w-full p-8 flex flex-col items-center gap-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg border-4 border-white mb-2">
          {user.profileImage ? (
            <Image src={user.profileImage} alt="Profile" className="w-full h-full object-cover rounded-full" width={96} height={96} />
          ) : (
            <span className="text-4xl font-bold text-white">{user.name ? user.name[0].toUpperCase() : 'U'}</span>
          )}
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1 flex items-center justify-center gap-2">
            <User className="w-6 h-6 text-blue-500" /> {user.name}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 flex items-center justify-center gap-2">
            <Mail className="w-5 h-5 text-purple-500" /> {user.email}
          </p>
          <p className="text-gray-600 dark:text-gray-300 flex items-center justify-center gap-2 mt-1">
            <Phone className="w-5 h-5 text-green-500" /> {user.phone || 'N/A'}
          </p>
          <p className="text-gray-600 dark:text-gray-300 flex items-center justify-center gap-2 mt-1">
            <BadgeCheck className="w-5 h-5 text-indigo-500" /> {user.role}
          </p>
        </div>
        {/* Future: Add edit button and form here */}
      </GlassCard>
    </div>
  );
} 