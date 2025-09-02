import GlassCard from "../ui/GlassCard";
import ActivityItem from "./ActivityItem";

const ActivityFeed = ({ activities }: { activities: { title: string, time: string, score?: number, gradient: string, icon: React.ElementType }[] }) => (
    <GlassCard>
      <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
      <div className="space-y-1">
        {activities.map((activity, index) => (
          <ActivityItem key={index} activity={activity} />
        ))}
      </div>
    </GlassCard>
  );

  export default ActivityFeed;