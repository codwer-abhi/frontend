"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiService } from "@/lib/api";

interface Question {
  _id: string;
  testId: string;
  text: string;
  options: string[];
  correctAnswer: number;
  points?: number;
  explanation?: string;
}

export default function CITQuestionsListPage() {
  const params = useParams();
  const testId = params?.testId as string; // Get testId from the URL

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [form, setForm] = useState<Partial<Question>>({});

  const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false);
  const [questionToDeleteId, setQuestionToDeleteId] = useState<string | null>(
    null,
  );

  // Function to fetch questions for the current testId
  const fetchQuestions = async () => {
    if (!testId) return;
    setLoading(true);
    setError(null);
    try {
      // eslint-disable-next-line
      const res = await apiService.request<any>(
        `/cit/tests/${testId}/questions`,
      );
      if (Array.isArray(res.data)) {
        // old format
        setQuestions(res.data);
      } else if (res.data && Array.isArray(res.data.questions)) {
        setQuestions(res.data.questions);
      } else {
        setQuestions([]);
      }
    } catch (err) {
      setError("Failed to fetch questions due to network error.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [testId]); // Re-fetch when testId changes

  // Handlers for Add/Edit Question Modal
  const handleAddQuestion = () => {
    setEditingQuestion(null);
    setForm({
      testId: testId,
      text: "",
      options: ["", ""], // At least two options
      correctAnswer: 0,
      points: 10,
      explanation: "",
    });
    setShowEditModal(true);
  };

  const handleEditQuestion = (question: Question) => {
    setEditingQuestion(question);
    setForm({
      ...question,
      options:
        question.options && question.options.length >= 2
          ? question.options
          : ["", ""],
      correctAnswer:
        typeof question.correctAnswer === "number" ? question.correctAnswer : 0,
    });
    setShowEditModal(true);
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingQuestion(null);
    setForm({}); // Clear form state
    setError(null); // Clear any errors related to the form
  };

  const handleFormChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOptionChange = (idx: number, value: string) => {
    setForm((prev) => ({
      ...prev,
      options: prev.options?.map((opt, i) => (i === idx ? value : opt)) || [],
    }));
  };

  const handleAddOption = () => {
    setForm((prev) => ({
      ...prev,
      options: [...(prev.options || []), ""], // Add an empty string for a new option
    }));
  };

  const handleRemoveOption = (idxToRemove: number) => {
    setForm((prev) => ({
      ...prev,
      options: prev.options?.filter((_, idx) => idx !== idxToRemove) || [],
    }));
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    // Enforce at least two options
    if (!form.options || form.options.length < 2) {
      setError("At least two options are required.");
      setLoading(false);
      return;
    }
    // Enforce correctAnswer is a valid index
    if (
      typeof form.correctAnswer !== "number" ||
      form.correctAnswer < 0 ||
      form.correctAnswer >= form.options.length
    ) {
      setError("Correct answer must be a valid option index.");
      setLoading(false);
      return;
    }
    try {
      const method = editingQuestion ? "PUT" : "POST";
      const url = editingQuestion
        ? `/cit/questions/${editingQuestion._id}`
        : `/cit/questions`;
      const res = await apiService.request<Question>(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.data) {
        handleCloseEditModal();
        fetchQuestions();
      } else {
        setError(res.error || "Failed to save question.");
      }
    } catch (err) {
      setError("Failed to save question due to network error.");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Handlers for Delete Confirmation Modal
  const handleDeleteClick = (questionId: string) => {
    setQuestionToDeleteId(questionId);
    setShowConfirmDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!questionToDeleteId) return;

    setShowConfirmDeleteModal(false);
    setLoading(true);
    setError(null);

    try {
      const res = await apiService.request(
        `/cit/questions/${questionToDeleteId}`,
        { method: "DELETE" },
      );
      if (!res.error) {
        setQuestions(questions.filter((q) => q._id !== questionToDeleteId)); // Optimistic update
      } else {
        setError(res.error || "Failed to delete question.");
      }
    } catch (err) {
      setError("Failed to delete question due to network error: ");
      console.log(err);
    } finally {
      setLoading(false);
      setQuestionToDeleteId(null);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="ml-4 text-lg text-info">
          Loading questions for test `{testId}`...
        </p>
      </div>
    );

  if (error)
    return (
      <div role="alert" className="alert alert-error m-8 shadow-lg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="stroke-current shrink-0 h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>Error: {error}</span>
      </div>
    );

  if (!testId)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center text-xl text-gray-500">
          Test ID not provided in URL.
        </div>
      </div>
    );

  return (
    <div className="container mx-auto p-4 md:p-8 bg-white rounded-lg shadow-xl font-sans">
      <h1 className="text-2xl font-extrabold text-center text-primary mb-8">
        Questions for Test: {testId}
      </h1>

      <div className="flex justify-end mb-6">
        <button
          className="btn btn-primary btn-md shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          onClick={handleAddQuestion}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          Add New Question
        </button>
      </div>

      {!loading && !error && questions.length === 0 && (
        <div className="text-center text-lg text-gray-500 my-10">
          No questions found for this test. Add one!
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        <p className="text-sm text-zinc-700 font-bold mb-2">
          Total questions: {questions.length}
        </p>
        {questions.map((question, index) => (
          <div
            key={question._id}
            className="card w-full shadow-lg border border-gray-200"
          >
            <div className="card-body p-6">
              <h2 className="card-title text-lg text-zinc-700 font-bold mb-2">
                Question {index + 1}: {question.text}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-base-content">
                <p>
                  <strong className="text-primary">Points:</strong>{" "}
                  <span className="badge badge-success text-white">
                    {question.points}
                  </span>
                </p>
              </div>
              {question.options && question.options.length > 0 && (
                <div className="mt-4">
                  <p className="font-bold text-primary">Options:</p>
                  <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                    {question.options.map((opt, idx) => (
                      <li
                        key={idx}
                        className={
                          idx === question.correctAnswer
                            ? "font-bold text-success"
                            : ""
                        }
                      >
                        {opt}
                        {idx === question.correctAnswer && (
                          <span className="ml-2 badge badge-success">
                            Correct
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {question.explanation && (
                <div className="mt-4">
                  <p className="font-bold text-primary">Explanation:</p>
                  <p className="text-base-content text-opacity-80">
                    {question.explanation}
                  </p>
                </div>
              )}
              <div className="card-actions justify-end mt-6 flex flex-wrap gap-2">
                <button
                  className="btn btn-sm btn-outline btn-info hover:btn-info hover:text-white"
                  onClick={() => handleEditQuestion(question)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                    />
                  </svg>
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-outline btn-error hover:btn-error hover:text-white"
                  onClick={() => handleDeleteClick(question._id)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit/Add Question Modal */}
      <input
        type="checkbox"
        id="edit_question_modal"
        className="modal-toggle"
        checked={showEditModal}
        readOnly
      />
      <div className="modal" role="dialog">
        <div className="modal-box w-11/12 max-w-2xl bg-white p-6 rounded-lg shadow-2xl">
          <h3 className="font-bold text-2xl text-primary mb-6">
            {editingQuestion ? "Edit Question" : "Add New Question"}
          </h3>
          <form onSubmit={handleSaveQuestion} className="space-y-5">
            {error && (
              <div className="alert alert-error shadow-lg">{error}</div>
            )}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-lg font-semibold">
                  Question Text
                </span>
              </label>
              <textarea
                name="text"
                value={form.text || ""}
                onChange={handleFormChange}
                className="textarea textarea-bordered h-32 w-full text-base bg-white border border-gray-200"
                placeholder="Enter the question text here..."
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-lg font-semibold">
                  Options
                </span>
              </label>
              {form.options?.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2 mb-2">
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => handleOptionChange(idx, e.target.value)}
                    className="input input-bordered flex-grow text-base bg-white border border-gray-200"
                    placeholder={`Option ${idx + 1}`}
                    required
                  />
                  {form.options && form.options.length > 2 && (
                    <button
                      type="button"
                      className="btn btn-error btn-sm"
                      onClick={() => handleRemoveOption(idx)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="btn btn-outline btn-success mt-2"
                onClick={handleAddOption}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                Add Option
              </button>
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-lg font-semibold">
                  Correct Answer
                </span>
              </label>
              <select
                name="correctAnswer"
                value={form.correctAnswer ?? 0}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    correctAnswer: Number(e.target.value),
                  }))
                }
                className="select select-bordered w-full text-base bg-white border border-gray-200"
                required
              >
                {form.options?.map((opt, idx) => (
                  <option key={idx} value={idx}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-lg font-semibold">Points</span>
              </label>
              <input
                name="points"
                value={form.points || ""}
                onChange={handleFormChange}
                className="input input-bordered w-full text-base bg-white border border-gray-200"
                type="number"
                min="1"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-lg font-semibold">
                  Explanation (Optional)
                </span>
              </label>
              <textarea
                name="explanation"
                value={form.explanation || ""}
                onChange={handleFormChange}
                className="textarea textarea-bordered h-24 w-full text-base bg-white border border-gray-200"
                placeholder="Provide an explanation for the correct answer..."
              />
            </div>
            <div className="modal-action flex justify-end gap-3 mt-6">
              <button
                type="submit"
                className="btn btn-success btn-md shadow-md hover:shadow-lg transition-all duration-300"
                disabled={loading}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {editingQuestion ? "Update Question" : "Add Question"}
              </button>
              <button
                type="button"
                onClick={handleCloseEditModal}
                className="btn btn-ghost btn-md hover:bg-base-300 transition-all duration-300"
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
        <label
          className="modal-backdrop"
          htmlFor="edit_question_modal"
          onClick={handleCloseEditModal}
        ></label>
      </div>

      {/* Delete Confirmation Modal */}
      <input
        type="checkbox"
        id="confirm_delete_modal"
        className="modal-toggle"
        checked={showConfirmDeleteModal}
        readOnly
      />
      <div className="modal" role="dialog">
        <div className="modal-box bg-white p-6 rounded-lg shadow-2xl">
          <h3 className="font-bold text-2xl text-warning mb-4">
            Confirm Deletion
          </h3>
          <p className="py-4 text-zinc-700 text-lg">
            Are you sure you want to delete this question? This action cannot be
            undone.
          </p>
          <div className="modal-action flex justify-end gap-3">
            <button
              className="btn btn-error btn-md shadow-md"
              onClick={confirmDelete}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              Delete
            </button>
            <button
              className="btn btn-ghost btn-md"
              onClick={() => setShowConfirmDeleteModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
        <label
          className="modal-backdrop"
          htmlFor="confirm_delete_modal"
          onClick={() => setShowConfirmDeleteModal(false)}
        ></label>
      </div>
    </div>
  );
}
