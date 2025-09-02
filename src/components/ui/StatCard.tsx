import { TrendingUp } from "lucide-react";
import GlassCard from "./GlassCard";

const StatCard = ({ icon: Icon, title, value, subtitle, color, trend }: { icon: React.ElementType, title: string, value: string, subtitle?: string, color: string, trend: number }) => (
    <GlassCard gradient>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <Icon className={`w-6 h-6 text-${color}-400`} />
            <span className="text-gray-800 text-sm font-medium">{title}</span>
          </div>
          <div className="text-2xl font-bold text-black mb-1">{value}</div>
          {subtitle && <div className="text-gray-900 text-xs">{subtitle}</div>}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs ${trend > 0 ? 'text-green-600' : 'text-red-400'}`}>
            <TrendingUp className="w-3 h-3" />
            {trend > 0 ? '+' : ''}{trend}%
          </div>
        )}
      </div>
    </GlassCard>
  );

  export default StatCard;