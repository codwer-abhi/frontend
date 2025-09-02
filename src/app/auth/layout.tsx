'use client';

import Navbar from '@/components/Navbar';
import { useAuthStore } from '@/lib/authStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated && user) {
      router.push(`/dashboard/${user.role}`);
    }
  }, [isAuthenticated, user, router]);

  if (isAuthenticated && user) {
    return null; // or a loading spinner
  }

  return (
    <>
    <Navbar />
    <div className="min-h-screen w-full flex items-center justify-center">
      {children}
    </div>
    </>
  );
} 