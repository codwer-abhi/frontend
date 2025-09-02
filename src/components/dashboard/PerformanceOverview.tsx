import GlassCard from "../ui/GlassCard";
import ProgressBar from "../ui/Progressbar";

const PerformanceOverview = () => (
    <GlassCard gradient>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Performance Overview</h3>
        <select className="bg-white/10 border border-white/20 rounded-lg px-3 py-1 text-white text-sm">
          <option>Last 30 days</option>
          <option>Last 3 months</option>
          <option>This year</option>
        </select>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <div className="text-white/70 text-sm mb-2">Completion Rate</div>
          <div className="text-2xl font-bold text-white mb-3">94%</div>
          <ProgressBar value={94} color="green" />
        </div>
        <div>
          <div className="text-white/70 text-sm mb-2">Assignment Score</div>
          <div className="text-2xl font-bold text-white mb-3">87%</div>
          <ProgressBar value={87} color="blue" />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">23</div>
          <div className="text-white/60 text-xs">Global Rank</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-white">156</div>
          <div className="text-white/60 text-xs">Classmates</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-white">4.8</div>
          <div className="text-white/60 text-xs">Rating</div>
        </div>
      </div>
    </GlassCard>
  );

  export default PerformanceOverview;