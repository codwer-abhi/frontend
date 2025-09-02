"use client";
import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import { QuestionStatus } from "../types/enums";
import type { QuestionState } from "../types/index";
import { apiService } from "@/lib/api";

interface CITQuestionResponse {
  id: string;
  testId: string;
  text: string;
  options: string[];
}

const useTestData = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [questionsState, setQuestionsState] = useState<QuestionState[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const params = useParams();
  const testId = params.id as string;

  useEffect(() => {
    const loadQuestions = async () => {
      if (!testId) return;

      setIsLoading(true);
      try {
        console.log("Fetching questions for testId:", testId);
        const response = await apiService.getCITTestQuestions(testId);
        console.log("API Response:", response);
        const responseData = response.data as {
          questions?: CITQuestionResponse[];
        };
        console.log("Response Data:", responseData);
        const questions = Array.isArray(responseData?.questions)
          ? responseData.questions
          : [];
        console.log("Questions array:", questions);

        const initialQuestions = questions.map(
          (q: CITQuestionResponse, index: number) => ({
            question: {
              id: index + 1, // Use index as ID since Question interface expects number
              text: q.text,
              options: q.options.map((opt: string, optIndex: number) => ({
                label: String.fromCharCode(97 + optIndex), // a, b, c, d
                text: opt,
              })),
              correctAnswer: 0, // Not provided by API for security
              explanation: "", // Not provided by API for security
            },
            status: QuestionStatus.NotVisited,
            selectedOptionIndex: null,
            isBookmarked: false,
          }),
        );

        if (initialQuestions.length > 0) {
          initialQuestions[0].status = QuestionStatus.NotAnswered;
        }
        setQuestionsState(initialQuestions);
        setCurrentQuestionIndex(0);
      } catch (error) {
        console.error("Error loading questions:", error);
        alert("Failed to load test questions. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };
    loadQuestions();
  }, [testId]);

  const updateQuestionState = useCallback(
    (index: number, updates: Partial<QuestionState>) => {
      setQuestionsState((prev) => {
        const newState = [...prev];
        newState[index] = { ...newState[index], ...updates };
        return newState;
      });
    },
    [],
  );

  const handleSelectQuestion = useCallback(
    (index: number) => {
      if (
        index === currentQuestionIndex ||
        index < 0 ||
        index >= questionsState.length
      )
        return;

      const targetQ = questionsState[index];
      if (targetQ.status === QuestionStatus.NotVisited) {
        updateQuestionState(index, { status: QuestionStatus.NotAnswered });
      }
      setCurrentQuestionIndex(index);
    },
    [currentQuestionIndex, questionsState, updateQuestionState],
  );

  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      updateQuestionState(currentQuestionIndex, {
        selectedOptionIndex: optionIndex,
      });
    },
    [currentQuestionIndex, updateQuestionState],
  );

  const handleClearResponse = useCallback(() => {
    updateQuestionState(currentQuestionIndex, { selectedOptionIndex: null });
  }, [currentQuestionIndex, updateQuestionState]);

  const handleToggleBookmark = useCallback(() => {
    const currentQ = questionsState[currentQuestionIndex];
    const newBookmarkState = !currentQ.isBookmarked;
    let newStatus = currentQ.status;

    if (newBookmarkState) {
      if (currentQ.status === QuestionStatus.Answered) {
        newStatus = QuestionStatus.AnsweredAndMarkedForReview;
      } else if (
        currentQ.status === QuestionStatus.NotAnswered ||
        currentQ.status === QuestionStatus.NotVisited
      ) {
        newStatus = QuestionStatus.MarkedForReview;
      }
    } else {
      if (currentQ.status === QuestionStatus.AnsweredAndMarkedForReview) {
        newStatus = QuestionStatus.Answered;
      } else if (currentQ.status === QuestionStatus.MarkedForReview) {
        newStatus = QuestionStatus.NotAnswered;
      }
    }
    updateQuestionState(currentQuestionIndex, {
      isBookmarked: newBookmarkState,
      status: newStatus,
    });
  }, [currentQuestionIndex, questionsState, updateQuestionState]);

  const handleSaveAndNext = useCallback(() => {
    const currentQ = questionsState[currentQuestionIndex];
    let newStatus = currentQ.status;

    if (currentQ.selectedOptionIndex !== null) {
      newStatus = currentQ.isBookmarked
        ? QuestionStatus.AnsweredAndMarkedForReview
        : QuestionStatus.Answered;
    } else {
      newStatus = currentQ.isBookmarked
        ? QuestionStatus.MarkedForReview
        : QuestionStatus.NotAnswered;
    }
    updateQuestionState(currentQuestionIndex, { status: newStatus });

    if (currentQuestionIndex < questionsState.length - 1) {
      handleSelectQuestion(currentQuestionIndex + 1);
    } else {
      alert("This is the last question.");
    }
  }, [
    currentQuestionIndex,
    questionsState,
    handleSelectQuestion,
    updateQuestionState,
  ]);

  const handleSaveCurrent = useCallback(() => {
    const currentQ = questionsState[currentQuestionIndex];
    let newStatus = currentQ.status;

    if (currentQ.selectedOptionIndex !== null) {
      newStatus = currentQ.isBookmarked
        ? QuestionStatus.AnsweredAndMarkedForReview
        : QuestionStatus.Answered;
    } else {
      newStatus = currentQ.isBookmarked
        ? QuestionStatus.MarkedForReview
        : QuestionStatus.NotAnswered;
    }
    updateQuestionState(currentQuestionIndex, { status: newStatus });
  }, [currentQuestionIndex, questionsState, updateQuestionState]);

  /**
   * Skip the current question:
   * - Marks it as visited (`NotAnswered`) if the user hasn’t looked at it yet.
   * - Leaves any existing selection untouched (they can come back later).
   * - Jumps to the next question or alerts if you’re already on the last one.
   */
  const handleSkipQuestion = useCallback(() => {
    const currQ = questionsState[currentQuestionIndex];

    // Promote NotVisited → NotAnswered so it’s counted as “visited”
    let newStatus = currQ.status;
    if (currQ.status === QuestionStatus.NotVisited) {
      newStatus = QuestionStatus.NotAnswered;
    }

    updateQuestionState(currentQuestionIndex, { status: newStatus });

    // Move forward
    if (currentQuestionIndex < questionsState.length - 1) {
      handleSelectQuestion(currentQuestionIndex + 1);
    } else {
      alert("This is the last question.");
    }
  }, [
    currentQuestionIndex,
    questionsState,
    updateQuestionState,
    handleSelectQuestion,
  ]);

  const stats = useMemo(() => {
    return questionsState.reduce(
      (acc, q) => {
        switch (q.status) {
          case QuestionStatus.Answered:
            acc.answered++;
            break;
          case QuestionStatus.NotAnswered:
            acc.notAnswered++;
            break;
          case QuestionStatus.NotVisited:
            acc.notVisited++;
            break;
          case QuestionStatus.MarkedForReview:
            acc.markedForReview++;
            break;
          case QuestionStatus.AnsweredAndMarkedForReview:
            acc.answered++;
            acc.markedForReview++;
            break;
        }
        if (q.isBookmarked) acc.bookmarked++;
        return acc;
      },
      {
        total: questionsState.length,
        answered: 0,
        notAnswered: 0,
        notVisited: 0,
        markedForReview: 0,
        bookmarked: 0,
      },
    );
  }, [questionsState]);

  const handleSubmitTest = useCallback(
    async (testId: string, timeTaken: number) => {
      if (isSubmitting) return;
      setIsSubmitting(true);
      try {
        // Get the original questions from the API response
        const response = await apiService.getCITTestQuestions(testId);
        const responseData = response.data as {
          questions?: CITQuestionResponse[];
        };
        const originalQuestions = Array.isArray(responseData?.questions)
          ? responseData.questions
          : [];
        const answers = questionsState
          .filter((q) => q.selectedOptionIndex !== null)
          .map((q) => {
            const originalQuestion = originalQuestions[q.question.id - 1]; // Map back to original question
            return {
              questionId: originalQuestion.id,
              selectedAnswer: q.selectedOptionIndex!,
            };
          });
        // Get userId from localStorage or prompt (for demo)
        let userId = localStorage.getItem("user_id");
        if (!userId) {
          userId = prompt("Enter your userId (for demo):") || "";
          localStorage.setItem("user_id", userId);
        }
        await apiService.submitCITTestAnswers(
          testId,
          answers,
          timeTaken,
          userId,
        );
        // Redirect to results page
        router.push(`/cit/test-details/${testId}`);
      } catch (error) {
        console.error("Error submitting test:", error);
        alert("Failed to submit test. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    },
    [isSubmitting, questionsState, router],
  );

  const handleExitTest = useCallback(
    async (testId: string) => {
      const confirmed = window.confirm(
        "Are you sure you want to exit the test? Your progress will be lost.",
      );
      if (confirmed) {
        router.push(`/cit/test-details/${testId}`);
      }
    },
    [router],
  );

  return {
    isLoading,
    questionsState,
    currentQuestionIndex,
    currentQuestionState: questionsState[currentQuestionIndex],
    stats,
    isSubmitting,
    selectQuestion: handleSelectQuestion,
    selectOption: handleSelectOption,
    clearResponse: handleClearResponse,
    toggleBookmark: handleToggleBookmark,
    saveAndNext: handleSaveAndNext,
    saveCurrent: handleSaveCurrent,
    submitTest: handleSubmitTest,
    exitTest: handleExitTest,
    skipQuestion: handleSkipQuestion,
  };
};

export default useTestData;
