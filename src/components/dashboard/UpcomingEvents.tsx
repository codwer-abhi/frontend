import GlassCard from "../ui/GlassCard";

const UpcomingEvents = ({ events }: { events: { title: string, date: string, color: string, type: string }[] }) => (
    <GlassCard>
      <h3 className="text-lg font-bold text-white mb-4">Upcoming Events</h3>
      <div className="space-y-3">
        {events.map((event, index) => (
          <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
            <div className={`w-2 h-2 rounded-full bg-${event.color}-400 mt-2`}></div>
            <div className="flex-1">
              <div className="text-white font-medium text-sm">{event.title}</div>
              <div className="text-white/60 text-xs">{event.date}</div>
              <div className={`text-${event.color}-400 text-xs mt-1`}>{event.type}</div>
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );

  export default UpcomingEvents;