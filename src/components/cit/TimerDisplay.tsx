import React from "react";
import { useTimer } from "../../hooks/UserTimer";

interface TimerDisplayProps {
  /** Number of seconds you want to count down from */
  initialTime: number;
}

/**
 * Shows a digital H:M:S countdown.
 * Keeps its own timer state via the `useTimer` hook.
 */
export const TimerDisplay: React.FC<TimerDisplayProps> = ({ initialTime }) => {
  const { formattedTime } = useTimer(initialTime);

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <div className="text-center">
        <div className="text-4xl font-bold text-gray-800 tracking-wider">
          {formattedTime}
        </div>
        <div className="text-xs text-gray-500 flex justify-around px-2">
          <span>Hrs</span>
          <span>Min</span>
          <span>Sec</span>
        </div>
      </div>
    </div>
  );
};
