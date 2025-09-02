import { Bell, BookmarkPlus, Calendar, Users } from "lucide-react";
import GlassCard from "../ui/GlassCard";

const QuickActions = () => (
    <GlassCard>
      <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        <button className="flex flex-col items-center gap-2 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
          <BookmarkPlus className="w-5 h-5 text-blue-400" />
          <span className="text-white text-xs">Save for Later</span>
        </button>
        <button className="flex flex-col items-center gap-2 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
          <Users className="w-5 h-5 text-green-400" />
          <span className="text-white text-xs">Study Group</span>
        </button>
        <button className="flex flex-col items-center gap-2 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
          <Calendar className="w-5 h-5 text-purple-400" />
          <span className="text-white text-xs">Schedule</span>
        </button>
        <button className="flex flex-col items-center gap-2 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
          <Bell className="w-5 h-5 text-orange-400" />
          <span className="text-white text-xs">Reminders</span>
        </button>
      </div>
    </GlassCard>
  );

  export default QuickActions;