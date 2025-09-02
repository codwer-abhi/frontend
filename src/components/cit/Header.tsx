import React from "react";
import { SendIcon } from "./Icons";

interface HeaderProps {
  onReviewAndSubmit: () => void;
  onExit: () => void;
  isSubmitting?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onReviewAndSubmit,
  onExit,
  isSubmitting = false,
}) => (
  <header className="bg-white shadow-sm w-full px-4 py-2 flex justify-between items-center border-b border-gray-200 flex-shrink-0">
    <div className="flex items-center text-sm text-gray-600">
      <span className="hidden sm:inline-block">AFCAT Test Series 2023 I</span>
      <span className="hidden sm:inline-blocksm:mx-2">&gt;</span>
      <span className="font-semibold text-gray-800">Reasoning</span>
    </div>
    <div className="flex items-center gap-4">
      <button
        onClick={onExit}
        className="text-sm font-medium text-gray-700 hover:text-red-700 transition-colors"
      >
        Exit
      </button>
      <button
        onClick={onReviewAndSubmit}
        disabled={isSubmitting}
        className="bg-blue-800 hover:bg-blue-900 disabled:bg-gray-400 text-white px-4 py-2 rounded-md text-sm font-semibold flex items-center gap-2 transition-colors disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Submitting..." : "Review and Submit"}
        <SendIcon className="w-4 h-4" />
      </button>
    </div>
  </header>
);
