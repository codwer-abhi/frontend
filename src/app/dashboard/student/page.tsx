"use client";
import { useState, useEffect } from "react";
import { CheckCircle, PlayCircle, FileText, Award } from "lucide-react";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import BackgroundElements from "@/components/ui/BackgroundElements";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsGrid from "@/components/dashboard/StatsGrid";

import QuickActions from "@/components/dashboard/QuickActions";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import UpcomingEvents from "@/components/dashboard/UpcomingEvents";
import GoalProgress from "@/components/dashboard/GoalProgress";

export default function StudentDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    setTimeout(() => setLoading(false), 1500);
    return () => clearInterval(timer);
  }, []);

  // Mock data - in real app, this would come from API/Context
  const studentData = {
    name: "Alex Johnson",
    avatar: "AJ",
    level: "Advanced",
    totalPoints: 12450,
    streak: 15,
    enrolledCourses: 8,
    completedCourses: 12,
    certificates: 5,
    studyHours: 248,
    averageScore: 87,
    rank: 23,
    nextGoal: "Complete React Mastery"
  };



  const recentActivity = [
    {
      title: "Completed Quiz: React Hooks",
      time: "2 hours ago",
      icon: CheckCircle,
      gradient: "from-green-500 to-emerald-600",
      score: 94
    },
    {
      title: "Started: ML Model Training",
      time: "4 hours ago",
      icon: PlayCircle,
      gradient: "from-blue-500 to-cyan-600"
    },
    {
      title: "Submitted Assignment: Design System",
      time: "1 day ago",
      icon: FileText,
      gradient: "from-purple-500 to-violet-600",
      score: 89
    },
    {
      title: "Earned Badge: Algorithm Master",
      time: "2 days ago",
      icon: Award,
      gradient: "from-yellow-500 to-orange-600"
    }
  ];

  const upcomingEvents = [
    { title: "React Project Review", date: "Today, 3:00 PM", type: "Live Session", color: "blue" },
    { title: "ML Assignment Due", date: "Tomorrow, 11:59 PM", type: "Deadline", color: "red" },
    { title: "Design Workshop", date: "July 1, 2:00 PM", type: "Workshop", color: "purple" },
    { title: "Algorithm Contest", date: "July 3, 10:00 AM", type: "Competition", color: "green" }
  ];

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen max-w-7xl mx-auto relative overflow-hidden">
      <BackgroundElements />
      
      <div className="relative z-10 p-6 max-w-7xl mx-auto">
        <DashboardHeader studentData={studentData} currentTime={currentTime} />
        <StatsGrid studentData={studentData} />
        
        <div className="grid gap-8">
          {/* <div className="lg:col-span-2 space-y-6">
            <CourseList courses={courses} />
            <PerformanceOverview />
          </div> */}
          
          <div className="grid grid-cols-3 gap-8 space-y-6">
            <QuickActions />
            <ActivityFeed activities={recentActivity} />
            <UpcomingEvents events={upcomingEvents} />
            <GoalProgress studentData={studentData} />
          </div>
        </div>
      </div>
    </div>
  );
}