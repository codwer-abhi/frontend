"use client";
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect, useCallback } from "react";
import {
  Users,
  BookOpen,
  GraduationCap,
  Mail,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Settings,
  Bell,
  Search,
  ChevronDown,
  Activity,
  UserCheck,
  FileText,
  Award,
  Video,
  CheckCircle,
  Star,
  MessageSquare,
  BarChart3,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import Link from "next/link";
import { apiService } from "@/lib/api";

const statCardsConfig: Array<{
  title: string;
  valueKey: keyof Stats;
  changeKey: keyof GrowthRates;
  icon: React.ElementType;
  trend: string;
  subtitle: string;
  link: string;
  isCurrency?: boolean;
}> = [
  {
    title: "Total Students",
    valueKey: "totalStudents",
    changeKey: "students",
    icon: Users,
    trend: "up",
    subtitle: "Active learners this month",
    link: "/admin/dashboard/users",
  },
  {
    title: "Active Courses",
    valueKey: "activeCourses",
    changeKey: "courses",
    icon: BookOpen,
    trend: "up",
    subtitle: "Published & running",
    link: "/admin/cit-tests",
  },
  {
    title: "Course Completions",
    valueKey: "completedCourses",
    changeKey: "completions",
    icon: Award,
    trend: "up",
    subtitle: "This month",
    link: "/admin/dashboard/internships",
  },
  {
    title: "Total Revenue",
    valueKey: "totalRevenue",
    changeKey: "revenue",
    icon: DollarSign,
    trend: "up",
    subtitle: "Monthly recurring revenue",
    link: "/admin/dashboard/contact",
    isCurrency: true,
  },
];

type Stats = {
  totalStudents: number;
  activeCourses: number;
  totalInstructors: number;
  totalRevenue: number;
  completedCourses: number;
  avgRating: number;
  activeUsers: number;
  courseCompletionRate: number;
};

type GrowthRates = {
  students: number;
  courses: number;
  instructors: number;
  revenue: number;
  completions: number;
  engagement: number;
};

interface DashboardQuickStats {
  totalStudents?: number;
  activeCourses?: number;
  totalInstructors?: number;
  totalRevenue?: number;
  completedCourses?: number;
  avgRating?: number;
  activeUsers?: number;
  courseCompletionRate?: number;
  studentsGrowth?: number;
  coursesGrowth?: number;
  instructorsGrowth?: number;
  revenueGrowth?: number;
  completionsGrowth?: number;
  engagementGrowth?: number;
}

interface DashboardApiData {
  quickStats?: DashboardQuickStats;
}

export default function LMSAdminDashboard() {
  const [timeFilter, setTimeFilter] = useState("1m");
  const [currentTime, setCurrentTime] = useState(new Date());

  const [stats, setStats] = useState<Stats | null>(null);
  const [growthRates, setGrowthRates] = useState<GrowthRates | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await apiService.getDashboardSummary();
      if (res.error || !res.data) throw new Error(res.error || "No data");
      const apiData =
        (res.data as { data?: DashboardApiData }).data || res.data;
      const quickStats: DashboardQuickStats =
        apiData && typeof apiData === "object" && "quickStats" in apiData
          ? (apiData as DashboardApiData).quickStats || {}
          : {};
      setStats({
        totalStudents: quickStats.totalStudents || 0,
        activeCourses: quickStats.activeCourses || 0,
        totalInstructors: quickStats.totalInstructors || 0,
        totalRevenue: quickStats.totalRevenue || 0,
        completedCourses: quickStats.completedCourses || 0,
        avgRating: quickStats.avgRating || 0,
        activeUsers: quickStats.activeUsers || 0,
        courseCompletionRate: quickStats.courseCompletionRate || 0,
      });
      setGrowthRates({
        students: quickStats.studentsGrowth || 0,
        courses: quickStats.coursesGrowth || 0,
        instructors: quickStats.instructorsGrowth || 0,
        revenue: quickStats.revenueGrowth || 0,
        completions: quickStats.completionsGrowth || 0,
        engagement: quickStats.engagementGrowth || 0,
      });
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  // Course enrollment data
  const enrollmentData = [
    { month: "Jan", enrollments: 280, completions: 195, revenue: 18500 },
    { month: "Feb", enrollments: 320, completions: 245, revenue: 22300 },
    { month: "Mar", enrollments: 410, completions: 289, revenue: 28900 },
    { month: "Apr", enrollments: 380, completions: 312, revenue: 26800 },
    { month: "May", enrollments: 450, completions: 356, revenue: 31200 },
    { month: "Jun", enrollments: 520, completions: 398, revenue: 35600 },
    { month: "Jul", enrollments: 485, completions: 425, revenue: 33800 },
  ];

  // Course categories distribution
  const categoryData = [
    { name: "Programming", value: 890, color: "#3B82F6", growth: "+12%" },
    { name: "Design", value: 567, color: "#10B981", growth: "+8%" },
    { name: "Business", value: 423, color: "#F59E0B", growth: "+15%" },
    { name: "Marketing", value: 334, color: "#8B5CF6", growth: "+6%" },
    { name: "Data Science", value: 298, color: "#EF4444", growth: "+18%" },
    { name: "Others", value: 156, color: "#6B7280", growth: "+4%" },
  ];

  // Top performing courses
  const topCourses = [
    {
      title: "Full Stack Web Development",
      instructor: "Sarah Johnson",
      students: 1245,
      rating: 4.8,
      revenue: "$24,900",
      completion: 82,
    },
    {
      title: "UI/UX Design Masterclass",
      instructor: "Mike Chen",
      students: 987,
      rating: 4.7,
      revenue: "$19,740",
      completion: 79,
    },
    {
      title: "Python for Data Science",
      instructor: "Dr. Emily Watson",
      students: 756,
      rating: 4.9,
      revenue: "$15,120",
      completion: 85,
    },
    {
      title: "Digital Marketing Strategy",
      instructor: "Alex Rodriguez",
      students: 623,
      rating: 4.6,
      revenue: "$12,460",
      completion: 76,
    },
  ];

  // Recent activities
  const recentActivities = [
    {
      type: "enrollment",
      message: 'New student enrolled in "React Advanced Course"',
      time: "2 minutes ago",
      icon: Users,
      color: "text-blue-400",
    },
    {
      type: "completion",
      message: 'Course "JavaScript Basics" completed by John Doe',
      time: "5 minutes ago",
      icon: CheckCircle,
      color: "text-green-400",
    },
    {
      type: "review",
      message: 'New 5-star review for "Python Masterclass"',
      time: "8 minutes ago",
      icon: Star,
      color: "text-yellow-400",
    },
    {
      type: "instructor",
      message: "New instructor application submitted",
      time: "12 minutes ago",
      icon: GraduationCap,
      color: "text-purple-400",
    },
    {
      type: "payment",
      message: "Payment received: $199 for Premium Course Bundle",
      time: "15 minutes ago",
      icon: DollarSign,
      color: "text-green-400",
    },
  ];

  type StatCardProps = {
    title: string;
    value: number | string;
    subtitle?: string;
  };

  const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle }) => (
    <div className="bg-white rounded-xl p-6 transition-all duration-300 group hover:shadow-lg">
      <div className="space-y-1">
        <h3 className="text-sm font-medium">{title}</h3>
        <div className="text-3xl font-bold">
          {typeof value === "number" ? value.toLocaleString() : value}
        </div>
        {subtitle && <div className="text-xs">{subtitle}</div>}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <span>Loading dashboard...</span>
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex justify-center items-center h-96 text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 text-zinc-700">
      <div className="flex">
        {/* Main Content */}
        <main className="flex-1 p-4 space-y-6 overflow-auto">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCardsConfig.map((card) => (
              <Link href={card.link} key={card.title}>
                <StatCard
                  title={card.title}
                  value={
                    card.isCurrency
                      ? `$${(stats![card.valueKey] / 1000).toFixed(0)}k`
                      : stats![card.valueKey]
                  }
                  subtitle={card.subtitle}
                />
              </Link>
            ))}
          </div>

          {/* Secondary Stats */}
          {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Active Users Today"
              value={stats!.activeUsers}
              icon={Activity}
              trend="up"
              subtitle="Currently online"
            />
            <StatCard
              title="Course Rating"
              value={stats!.avgRating}
              trend="up"
              subtitle="Average across all courses"
            />
            <StatCard
              title="Completion Rate"
              value={`${stats!.courseCompletionRate}%`}
              subtitle="Students finishing courses"
            />
            <StatCard
              title="Total Instructors"
              value={stats!.totalInstructors}
              change={growthRates!.instructors}
              icon={GraduationCap}
              trend="up"
              subtitle="Active teaching staff"
            />
          </div> */}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Enrollment & Revenue Trends */}
            <div className="lg:col-span-2 rounded-xl p-6 bg-white">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">
                  Enrollment & Revenue Trends
                </h3>
                <div className="flex space-x-2">
                  {["1w", "1m", "3m", "6m", "1y"].map((period) => (
                    <button
                      key={period}
                      onClick={() => setTimeFilter(period)}
                      className={`px-3 py-1 text-xs rounded-md transition-colors ${
                        timeFilter === period
                          ? "bg-blue-600 text-white"
                          : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={enrollmentData}>
                    <defs>
                      <linearGradient
                        id="colorEnrollments"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#3B82F6"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="#3B82F6"
                          stopOpacity={0.1}
                        />
                      </linearGradient>
                      <linearGradient
                        id="colorCompletions"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#10B981"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="#10B981"
                          stopOpacity={0.1}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Area
                      type="monotone"
                      dataKey="enrollments"
                      stroke="#3B82F6"
                      fillOpacity={1}
                      fill="url(#colorEnrollments)"
                      strokeWidth={3}
                    />
                    <Area
                      type="monotone"
                      dataKey="completions"
                      stroke="#10B981"
                      fillOpacity={1}
                      fill="url(#colorCompletions)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center space-x-8 mt-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">New Enrollments</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Course Completions</span>
                </div>
              </div>
            </div>

            {/* Course Categories */}
            <div className="rounded-xl p-6 bg-white">
              <h3 className="text-xl font-semibold mb-6">Course Categories</h3>
              <div className="h-64 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={85}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {categoryData.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 rounded-full`}
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className=" text-sm font-medium">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold text-sm">
                        {item.value}
                      </div>
                      <div className="text-green-400 text-xs">
                        {item.growth}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Performing Courses */}
            <div className="bg-white rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">
                  Top Performing Courses
                </h3>
                <button className="text-blue-600 hover:text-blue-500 text-sm font-semibold">
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {topCourses.map((course, index) => (
                  <div key={index} className="rounded-lg p-4 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm mb-1">
                          {course.title}
                        </h4>
                        <p className="text-xs">by {course.instructor}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-green-400 font-semibold text-sm">
                          {course.revenue}
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-3 h-3 text-yellow-400 fill-current" />
                          <span className="text-xs">{course.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">
                        {course.students} students
                      </span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-600 rounded-full h-1.5">
                          <div
                            className="bg-blue-500 h-1.5 rounded-full"
                            style={{ width: `${course.completion}%` }}
                          ></div>
                        </div>
                        <span className="text-gray-400">
                          {course.completion}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white rounded-xl p-6 h-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">Recent Activities</h3>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-3 rounded-lg transition-colors"
                  >
                    <div className={`p-2 rounded-lg ${activity.color}`}>
                      <activity.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className=" text-sm leading-relaxed">
                        {activity.message}
                      </p>
                      <p className="text-zinc-400 text-xs mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-6">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                {
                  icon: UserCheck,
                  label: "Add Student",
                  color: "bg-blue-600 hover:bg-blue-700",
                },
                {
                  icon: GraduationCap,
                  label: "Add Instructor",
                  color: "bg-purple-600 hover:bg-purple-700",
                },
                {
                  icon: BookOpen,
                  label: "Create Course",
                  color: "bg-green-600 hover:bg-green-700",
                },
                {
                  icon: Video,
                  label: "Upload Content",
                  color: "bg-red-600 hover:bg-red-700",
                },
                {
                  icon: Award,
                  label: "Issue Certificate",
                  color: "bg-yellow-600 hover:bg-yellow-700",
                },
                {
                  icon: FileText,
                  label: "Generate Report",
                  color: "bg-indigo-600 hover:bg-indigo-700",
                },
              ].map((action, index) => (
                <button
                  key={index}
                  className={`${action.color} text-white p-4 rounded-lg transition-all duration-200 flex flex-col items-center space-y-2 hover:scale-105 hover:shadow-lg`}
                >
                  <action.icon className="w-6 h-6" />
                  <span className="text-sm font-medium text-center">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
