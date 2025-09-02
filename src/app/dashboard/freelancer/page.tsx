"use client";

import { useEffect, useState } from "react";
import GlassCard from "@/components/GlassCard";
import { Briefcase, DollarSign, Star, UserCheck, AlertCircle } from "lucide-react";

interface FreelancerDashboardData {
  projects: number;
  earnings: number;
  reviews: number;
  opportunities: number;
}

export default function FreelancerDashboard() {
  const [data, setData] = useState<FreelancerDashboardData | null>(null);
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
            <div className="text-lg font-semibold">Projects</div>
            <div className="text-3xl font-bold">{data.projects}</div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex flex-col items-center">
            <DollarSign className="w-8 h-8 text-green-500 mb-2" />
            <div className="text-lg font-semibold">Earnings</div>
            <div className="text-3xl font-bold">${data.earnings}</div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex flex-col items-center">
            <Star className="w-8 h-8 text-yellow-500 mb-2" />
            <div className="text-lg font-semibold">Reviews</div>
            <div className="text-3xl font-bold">{data.reviews}</div>
          </div>
        </GlassCard>
        <GlassCard>
          <div className="flex flex-col items-center">
            <UserCheck className="w-8 h-8 text-purple-500 mb-2" />
            <div className="text-lg font-semibold">Opportunities</div>
            <div className="text-3xl font-bold">{data.opportunities}</div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
} 