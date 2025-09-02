"use client";

import Sidebar from "@/components/Sidebar";
import { useAuthStore } from "@/lib/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import DashboardHeader from "@/components/DashboardHeader";
import Image from "next/image";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/registration");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="relative flex h-screen">
      {/* Background image and gradient overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-blue-200 to-indigo-100 opacity-90" />
        <Image
          src="/assets/images/dashboard-bg.png"
          alt="Dashboard Background"
          className="w-full h-full object-cover opacity-80"
          fill
        />
      </div>
      <Sidebar />
      <main className="flex-1 overflow-auto relative z-10">
        <div className="p-6">
          <DashboardHeader />
          {children}
        </div>
      </main>
    </div>
  );
}
