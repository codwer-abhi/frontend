"use client";
import { useEffect, useState } from 'react';
import GlassCard from '@/components/GlassCard';
import { Calendar, Bell, TrendingUp, ClipboardList, CheckCircle } from 'lucide-react';

export default function DashboardOverview() {
  const [data, setData] = useState<{
    quickStats?: {
      activeCourses?: number;
      completedCourses?: number;
    };
    recentActivity?: Array<{ text: string }>;
    notifications?: Array<{ text: string }>;
    deadlines?: Array<{ title: string; due: string }>;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch('/api/dashboard/summary', { credentials: 'include' })
      .then(res => res.json())
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load dashboard data.');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center text-lg mt-20">Loading...</div>;
  if (error) return <div className="text-center text-red-500 mt-20">{error}</div>;
  if (!data) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {/* Quick Stats */}
      <GlassCard className="col-span-1 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-8 h-8 text-blue-500" />
          <div>
            <div className="text-lg font-bold text-gray-800">Active Courses</div>
            <div className="text-3xl font-extrabold text-blue-600">{data.quickStats?.activeCourses ?? '-'}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <CheckCircle className="w-8 h-8 text-green-500" />
          <div>
            <div className="text-lg font-bold text-gray-800">Completed</div>
            <div className="text-3xl font-extrabold text-green-600">{data.quickStats?.completedCourses ?? '-'}</div>
          </div>
        </div>
      </GlassCard>
      {/* Recent Activity */}
      <GlassCard className="col-span-1 flex flex-col gap-4">
        <div className="flex items-center gap-3 mb-2">
          <ClipboardList className="w-8 h-8 text-purple-500" />
          <div className="text-lg font-bold text-gray-800">Recent Activity</div>
        </div>
        <ul className="space-y-2">
          {data.recentActivity?.length ? data.recentActivity.map((item, i: number) => (
            <li key={i} className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="w-5 h-5 text-green-400" /> {item.text}
            </li>
          )) : <li className="text-gray-500">No recent activity.</li>}
        </ul>
      </GlassCard>
      {/* Notifications & Calendar */}
      <div className="flex flex-col gap-8">
        <GlassCard className="flex-1 flex flex-col gap-4">
          <div className="flex items-center gap-3 mb-2">
            <Bell className="w-8 h-8 text-yellow-500" />
            <div className="text-lg font-bold text-gray-800">Notifications</div>
          </div>
          <ul className="space-y-2">
            {data.notifications?.length ? data.notifications.map((item, i: number) => (
              <li key={i} className="text-gray-700">{item.text}</li>
            )) : <li className="text-gray-500">No notifications.</li>}
          </ul>
        </GlassCard>
        <GlassCard className="flex-1 flex flex-col gap-4">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-8 h-8 text-pink-500" />
            <div className="text-lg font-bold text-gray-800">Upcoming Deadlines</div>
          </div>
          <ul className="space-y-2">
            {data.deadlines?.length ? data.deadlines.map((item, i: number) => (
              <li key={i} className="text-gray-700">{item.title} - <span className="font-semibold">{item.due}</span></li>
            )) : <li className="text-gray-500">No deadlines.</li>}
          </ul>
        </GlassCard>
      </div>
    </div>
  );
} 