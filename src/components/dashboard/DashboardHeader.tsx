import GlassCard from "../ui/GlassCard";
import { Zap, Star } from "lucide-react";

const DashboardHeader = ({ studentData, currentTime }: { studentData: { name: string, streak: number, totalPoints: number }, currentTime: Date }) => (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
      <div className="mb-4 lg:mb-0">
        <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
          Welcome back, {studentData.name}! 👋
        </h1>
        <p className="text-white/70 text-lg">
          {currentTime.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>
      <div className="flex items-center gap-4">
        <GlassCard className="px-4 py-2 flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow-400" />
          <span className="text-white font-medium">{studentData.streak} day streak</span>
        </GlassCard>
        <GlassCard className="px-4 py-2 flex items-center gap-2">
          <Star className="w-4 h-4 text-purple-400" />
          <span className="text-white font-medium">{studentData.totalPoints.toLocaleString()} points</span>
        </GlassCard>
      </div>
    </div>
  );

  export default DashboardHeader;