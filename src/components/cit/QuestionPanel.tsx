import React from "react";
import { QuestionState } from "@/types/index";
import { BookmarkIcon, ClearIcon } from "./Icons";

interface QuestionPanelProps {
  questionState?: QuestionState;
  onSelectOption: (optionIndex: number) => void;
  onClearResponse: () => void;
  onSaveAndNext: () => void;
  onToggleBookmark: () => void;
  onSkipQuestion: () => void;
}

export const QuestionPanel: React.FC<QuestionPanelProps> = ({
  questionState,
  onSelectOption,
  onClearResponse,
  onSaveAndNext,
  onToggleBookmark,
  onSkipQuestion,
}) => {
  if (!questionState) {
    return (
      <div className="bg-white p-6 flex items-center justify-center">
        Select a question to start.
      </div>
    );
  }
  const { question, selectedOptionIndex, isBookmarked } = questionState;
  return (
    <div className="bg-white p-6 flex flex-col">
      <div className="flex-grow overflow-y-auto pr-4 -mr-4">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Q: {question.id}
          </h2>
          <button className="text-sm text-gray-500 hover:text-red-600">
            Report
          </button>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">{question.text}</p>
        {question.fillInTheBlankText && (
          <div className="my-6 text-gray-700 leading-relaxed text-lg flex items-center flex-wrap">
            <span>{question.fillInTheBlankText[0]}</span>
            <span className="inline-block border-b-2 border-dotted border-gray-400 min-w-64 h-1 mx-2 flex-grow"></span>
            <span>{question.fillInTheBlankText[1]}</span>
          </div>
        )}
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <div
              key={index}
              onClick={() => onSelectOption(index)}
              className={`flex items-start p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                selectedOptionIndex === index
                  ? "bg-blue-50 border-blue-500 shadow-sm ring-1 ring-blue-500"
                  : "bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50/50"
              }`}
            >
              <span className="font-semibold mr-4">{option.label})</span>
              <p className="text-gray-800 flex-1">{option.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-shrink-0 pt-6 mt-6 border-t border-gray-200 flex flex-col gap-4 sm:gap-0 sm:flex-row items-center justify-between">
        <button
          onClick={onToggleBookmark}
          className={`flex items-center gap-2 text-sm font-medium transition-colors ${isBookmarked ? "text-blue-600" : "text-gray-700 hover:text-blue-700"}`}
        >
          <BookmarkIcon className="w-5 h-5" isFilled={isBookmarked} />
          {isBookmarked ? "Bookmarked" : "Bookmark"}
        </button>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <button
            onClick={onClearResponse}
            className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md text-sm font-semibold transition-colors"
          >
            <ClearIcon className="w-5 h-5" />
            Clear Response
          </button>
          <button
            onClick={onSkipQuestion}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors"
          >
            Skip
          </button>
          <button
            onClick={onSaveAndNext}
            className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-2 rounded-md text-sm font-semibold transition-colors"
          >
            Save and Next &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
