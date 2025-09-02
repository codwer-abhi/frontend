const ActivityItem = ({ activity }: { activity: { title: string, time: string, score?: number, gradient: string, icon: React.ElementType } }) => (
    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${activity.gradient} flex items-center justify-center`}>
        <activity.icon className="w-4 h-4 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm">{activity.title}</p>
        <p className="text-white/60 text-xs">{activity.time}</p>
      </div>
      {activity.score && (
        <div className="text-green-400 text-sm font-medium">
          {activity.score}%
        </div>
      )}
    </div>
  );

  export default ActivityItem;