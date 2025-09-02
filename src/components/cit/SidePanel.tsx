import React from "react";
import { TimerDisplay } from "./TimerDisplay";

interface SidePanelProps {
  initialTime: number;
  stats: {
    total: number;
    answered: number;
    notAnswered: number;
    notVisited: number;
    markedForReview: number;
    bookmarked: number;
  };
}
export const SidePanel: React.FC<SidePanelProps> = ({ initialTime, stats }) => {
  return (
    <div className="bg-slate-50 p-4 border-l border-gray-200 flex flex-col gap-4">
      <TimerDisplay initialTime={initialTime} />

      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex flex-col gap-2">
        <button className="w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-800 p-2 rounded-md text-sm font-medium transition-colors">
          About Test
        </button>
        <button className="w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-800 p-2 rounded-md text-sm font-medium transition-colors">
          Read Instructions
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex-grow">
        <h3 className="font-semibold text-gray-800 mb-3 border-b pb-2">
          Overview
        </h3>
        <div className="space-y-2 text-sm text-gray-700">
          <div className="flex justify-between">
            <span>Total Questions</span>{" "}
            <span className="font-semibold">{stats.total}</span>
          </div>
          <div className="flex justify-between">
            <span>Visited</span>{" "}
            <span className="font-semibold">
              {stats.total - stats.notVisited}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Not Visited</span>{" "}
            <span className="font-semibold">{stats.notVisited}</span>
          </div>
          <div className="flex justify-between">
            <span>Answered</span>{" "}
            <span className="font-semibold text-green-600">
              {stats.answered}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Not Answered</span>{" "}
            <span className="font-semibold text-red-600">
              {stats.notAnswered}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Marked to review</span>{" "}
            <span className="font-semibold text-purple-600">
              {stats.markedForReview}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Bookmarked</span>{" "}
            <span className="font-semibold">{stats.bookmarked}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
