'use client';

import { FaUserFriends, FaMedal, FaBookOpen } from 'react-icons/fa';
import GlassCard from "../GlassCard";

const stats = [
  {
    icon: <FaUserFriends className="h-8 w-8 text-blue-600" />,
    value: '50K+',
    label: 'Active Learners',
  },
  {
    icon: <FaMedal className="h-8 w-8 text-purple-600" />,
    value: '1M+',
    label: 'XP Points Earned',
  },
  {
    icon: <FaBookOpen className="h-8 w-8 text-indigo-600" />,
    value: '20+',
    label: 'internships Available',
  },
];

const StatsSection = () => {
  return (
    <section id="stats-section" className="w-full flex flex-col items-center justify-center pb-12 px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <GlassCard key={stat.label}>
            <div className="p-8 flex flex-col items-center">
              <div className="mb-4 text-4xl text-blue-600">{stat.icon}</div>
              <div className="text-3xl font-bold text-gray-800 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
