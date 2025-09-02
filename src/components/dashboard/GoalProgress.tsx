import { Target } from "lucide-react";
import GlassCard from "../ui/GlassCard";
import ProgressBar from "../ui/Progressbar";

const GoalProgress = ({ studentData }: { studentData: { nextGoal: string } }) => (
    <GlassCard gradient>
      <h3 className="text-lg font-bold text-white mb-4">Current Goal</h3>
      <div className="text-center">
        <Target className="w-12 h-12 text-blue-400 mx-auto mb-3" />
        <div className="text-white font-medium mb-2">{studentData.nextGoal}</div>
        <div className="text-white/60 text-sm mb-4">Progress: 75%</div>
        <ProgressBar value={75} color="blue" />
        <div className="text-white/60 text-xs mt-2">6 lessons remaining</div>
      </div>
    </GlassCard>
  );

  export default GoalProgress;