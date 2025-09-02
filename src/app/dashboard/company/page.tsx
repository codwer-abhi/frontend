"use client";

import { useEffect, useState } from "react";
import GlassCard from "@/components/GlassCard";
import { Briefcase, Users, FileCheck, Eye, AlertCircle } from "lucide-react";

interface CompanyDashboardAnalytics {
  hired: number;
  interviews: number;
}

interface CompanyDashboardProfile {
  name: string;
  industry: string;
}

interface CompanyDashboardData {
  internships: number;
  applicants: number;
  analytics: CompanyDashboardAnalytics;
  profile: CompanyDashboardProfile;
}

export default function CompanyDashboard() {
  const [data, setData] = useState<CompanyDashboardData | null>(null);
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
            <Briefcase className="w-8 h-8 text-blue-500 mb-2" />
            <div className="text-lg font-semibold">Internships</div>
            <div className="text-3xl font-bold">{data.internships}</div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex flex-col items-center">
            <Users className="w-8 h-8 text-green-500 mb-2" />
            <div className="text-lg font-semibold">Applicants</div>
            <div className="text-3xl font-bold">{data.applicants}</div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex flex-col items-center">
            <FileCheck className="w-8 h-8 text-yellow-500 mb-2" />
            <div className="text-lg font-semibold">Hired</div>
            <div className="text-3xl font-bold">{data.analytics.hired}</div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex flex-col items-center">
            <Eye className="w-8 h-8 text-purple-500 mb-2" />
            <div className="text-lg font-semibold">Interviews</div>
            <div className="text-3xl font-bold">{data.analytics.interviews}</div>
          </div>
        </GlassCard>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard>
          <div>
            <div className="text-xl font-bold mb-2">Profile</div>
            <ul className="space-y-2">
              <li className="flex justify-between text-gray-700">
                <span>Name</span>
                <span className="text-sm text-gray-500">{data.profile.name}</span>
              </li>
              <li className="flex justify-between text-gray-700">
                <span>Industry</span>
                <span className="text-sm text-gray-500">{data.profile.industry}</span>
              </li>
            </ul>
          </div>
        </GlassCard>
      </div>
    </div>
  );
} 