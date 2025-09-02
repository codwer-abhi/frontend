"use client";

import { useEffect, useState } from "react";
import GlassCard from "@/components/GlassCard";
import { Users, BookOpen, UserCheck, School, AlertCircle } from "lucide-react";

interface CollegeDashboardAnalytics {
  active: number;
  graduated: number;
}

interface CollegeDashboardData {
  totalStudents: number;
  programs: number;
  applications: number;
  analytics: CollegeDashboardAnalytics;
}

export default function CollegeDashboard() {
  const [data, setData] = useState<CollegeDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/dashboard/summary", { credentials: "include" })
      .then((res) => res.json())
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load dashboard data.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center text-lg">Loading...</div>;
  if (error) return <div className="text-center text-red-500 flex flex-col items-center"><AlertCircle className="w-8 h-8 mb-2" />{error}</div>;
  if (!data) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard>
          <div className="flex flex-col items-center">
            <Users className="w-8 h-8 text-blue-500 mb-2" />
            <div className="text-lg font-semibold">Total Students</div>
            <div className="text-3xl font-bold">{data.totalStudents}</div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex flex-col items-center">
            <BookOpen className="w-8 h-8 text-green-500 mb-2" />
            <div className="text-lg font-semibold">Programs</div>
            <div className="text-3xl font-bold">{data.programs}</div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex flex-col items-center">
            <UserCheck className="w-8 h-8 text-purple-500 mb-2" />
            <div className="text-lg font-semibold">Applications</div>
            <div className="text-3xl font-bold">{data.applications}</div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex flex-col items-center">
            <School className="w-8 h-8 text-yellow-500 mb-2" />
            <div className="text-lg font-semibold">Active</div>
            <div className="text-3xl font-bold">{data.analytics.active}</div>
          </div>
        </GlassCard>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard>
          <div>
            <div className="text-xl font-bold mb-2">Analytics</div>
            <ul className="space-y-2">
              <li className="flex justify-between text-gray-700">
                <span>Active</span>
                <span className="text-sm text-gray-500">{data.analytics.active}</span>
              </li>
              <li className="flex justify-between text-gray-700">
                <span>Graduated</span>
                <span className="text-sm text-gray-500">{data.analytics.graduated}</span>
              </li>
            </ul>
          </div>
        </GlassCard>
      </div>
    </div>
  );
} 