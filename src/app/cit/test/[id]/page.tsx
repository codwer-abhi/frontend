"use client";
import React from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/cit/Header";
import { QuestionPalette } from "@/components/cit/QuestionPalette";
import { QuestionPanel } from "@/components/cit/QuestionPanel";
import { SidePanel } from "@/components/cit/SidePanel";
import UserTestData from "@/hooks/UserTestData";
import { TimerDisplay } from "@/components/cit/TimerDisplay";

const App: React.FC = () => {
  const params = useParams();

  const {
    isLoading,
    questionsState,
    currentQuestionIndex,
    currentQuestionState,
    stats,
    isSubmitting,
    selectQuestion,
    selectOption,
    clearResponse,
    toggleBookmark,
    saveAndNext,
    submitTest,
    exitTest,
    skipQuestion,
  } = UserTestData();

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-100 font-sans">
        Loading Test...
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-slate-100 flex flex-col font-sans">
      <Header
        onReviewAndSubmit={() => submitTest(params.id as string, 0)}
        onExit={() => exitTest(params.id as string)}
        isSubmitting={isSubmitting}
      />
      <main className="flex-grow block sm:grid grid-cols-[340px_1fr_340px] overflow-y-auto">
        <div className="hidden sm:block">
          <QuestionPalette
            questionsState={questionsState}
            currentQuestionIndex={currentQuestionIndex}
            onSelectQuestion={selectQuestion}
          />
        </div>
        <div className="sm:hidden">
          <TimerDisplay initialTime={40 * 60} />
        </div>
        <QuestionPanel
          questionState={currentQuestionState}
          onSelectOption={selectOption}
          onClearResponse={clearResponse}
          onSaveAndNext={saveAndNext}
          onToggleBookmark={toggleBookmark}
          onSkipQuestion={skipQuestion}
        />
        <div className="hidden sm:block">
          <SidePanel initialTime={40 * 60} stats={stats} />
        </div>
      </main>
    </div>
  );
};

export default App;
