import React from "react";
import { QuestionStatus } from "../../types/enums";
import type { QuestionState } from "../../types/index";
import { CheckCircleIcon } from "./Icons";

interface QuestionPaletteProps {
  questionsState: QuestionState[];
  currentQuestionIndex: number;
  onSelectQuestion: (index: number) => void;
}

const StatusLegend = () => {
  const legendItems = [
    { color: "bg-green-600", label: "Answered" },
    { color: "bg-red-500", label: "Not Answered" },
    { color: "bg-white border border-gray-300", label: "Not Visited" },
    { color: "bg-purple-600", label: "Marked for Review" },
    {
      color: "bg-purple-600 relative",
      label: "Answered & Marked",
      hasIcon: true,
    },
  ];
  return (
    <div className="p-2 mt-auto border-t border-gray-200">
      <h4 className="font-semibold text-gray-700 mb-2 text-sm">Legend</h4>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-gray-600">
        {legendItems.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div
              className={`w-5 h-5 rounded flex items-center justify-center ${item.color}`}
            >
              {item.hasIcon && (
                <CheckCircleIcon className="w-3 h-3 text-green-400 bg-purple-600 rounded-full" />
              )}
            </div>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const QuestionPalette: React.FC<QuestionPaletteProps> = ({
  questionsState,
  currentQuestionIndex,
  onSelectQuestion,
}) => {
  const getButtonClass = (q: QuestionState, index: number) => {
    const isCurrent = index === currentQuestionIndex;
    const baseClass =
      "w-9 h-9 flex items-center justify-center rounded-md font-medium text-sm transition-all duration-200";
    if (isCurrent)
      return `${baseClass} border-2 border-blue-600 bg-blue-100 text-blue-800 shadow-md scale-110`;

    switch (q.status) {
      case QuestionStatus.Answered:
        return `${baseClass} bg-green-600 text-white hover:bg-green-700`;
      case QuestionStatus.AnsweredAndMarkedForReview:
        return `${baseClass} bg-purple-600 text-white relative hover:bg-purple-700`;
      case QuestionStatus.MarkedForReview:
        return `${baseClass} bg-purple-600 text-white hover:bg-purple-700`;
      case QuestionStatus.NotAnswered:
        return `${baseClass} bg-red-500 text-white hover:bg-red-600`;
      case QuestionStatus.NotVisited:
      default:
        return `${baseClass} bg-white border border-gray-300 hover:bg-gray-100 text-gray-800`;
    }
  };

  const sections = [
    { name: "Section A", start: 0, end: 10 },
    { name: "Section B", start: 10, end: 20 },
    { name: "Section C", start: 20, end: 30 },
    { name: "Section D", start: 30, end: 40 },
  ];

  return (
    <div className="bg-slate-50 p-4 border-r border-gray-200 flex flex-col">
      <div className="flex-grow overflow-y-auto">
        {sections.map((section) => (
          <div key={section.name} className="mb-4">
            <p className="font-semibold text-gray-700 mb-2">{section.name}</p>
            <div className="grid grid-cols-5 gap-2">
              {questionsState.slice(section.start, section.end).map((q, i) => {
                const globalIndex = section.start + i;
                return (
                  <button
                    key={q.question.id}
                    onClick={() => onSelectQuestion(globalIndex)}
                    className={getButtonClass(q, globalIndex)}
                  >
                    {q.status === QuestionStatus.AnsweredAndMarkedForReview && (
                      <CheckCircleIcon className="w-4 h-4 absolute -top-1 -right-1 text-green-400 bg-purple-600 rounded-full" />
                    )}
                    {q.question.id}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <StatusLegend />
    </div>
  );
};
