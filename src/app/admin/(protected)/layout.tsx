"use client";
import AdminHeader from "@/components/AdminHeader";
import CombinedAdminSidebar from "@/components/AdminSidebar";
import { useAuthStore } from "@/lib/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isAuthenticated, loading, checkAuth } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    checkAuth(); // Hydrate on mount
  }, [checkAuth]);

  useEffect(() => {
    if (!loading && (!isAuthenticated || user?.role !== "admin")) {
      router.push("/admin");
    }
  }, [isAuthenticated, user, loading, router]);

  if (loading) return null; // or a spinner

  if (!isAuthenticated || user?.role !== "admin") {
    return null;
  }

  return (
    <div className="flex min-h-screen">
      <CombinedAdminSidebar />
      <main className="flex-1 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <AdminHeader />
        {children}
      </main>
    </div>
  );
}
