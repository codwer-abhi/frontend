"use client";
import React, { useEffect, useState } from "react";
import { apiService } from "@/lib/api";

interface Test {
  id: string;
  title: string;
  description?: string;
  startDate?: string;
  duration?: number;
  maxParticipants?: number;
  category?: string;
  difficulty?: string;
}

const CITTestsPage = () => {
  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false); // Controls visibility of the add/edit form
  const [editingTest, setEditingTest] = useState<Test | null>(null);
  const [form, setForm] = useState<Partial<Test>>({});
  const [showConfirmModal, setShowConfirmModal] = useState(false); // Controls visibility of delete confirmation modal
  const [testToDeleteId, setTestToDeleteId] = useState<string | null>(null); // Stores ID of test to delete

  // Function to fetch tests
  const fetchTests = async () => {
    setLoading(true);
    setError(""); // Clear previous errors
    try {
      const res = await apiService.request<{ tests: Test[] }>("/cit/tests");
      if (res.error) {
        setError(res.error);
        setTests([]);
      } else {
        setTests(res.data?.tests || []);
      }
      console.log(res.data?.tests);
    } catch (err) {
      setError("Failed to fetch tests: " + err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  // Handler for adding a new test
  const handleAdd = () => {
    setEditingTest(null);
    setForm({}); // Clear form for new entry
    setShowForm(true); // Show the form
  };

  // Handler for editing an existing test
  const handleEdit = (test: Test) => {
    setEditingTest(test);
    setForm(test); // Populate form with test data
    setShowForm(true); // Show the form
  };

  // Handler to initiate delete confirmation
  const handleDeleteClick = (id: string) => {
    setTestToDeleteId(id);
    setShowConfirmModal(true); // Show the confirmation modal
  };

  // Handler for confirmed deletion
  const confirmDelete = async () => {
    if (!testToDeleteId) return; // Should not happen if modal is shown correctly

    setShowConfirmModal(false); // Close the confirmation modal
    setLoading(true);
    setError(""); // Clear previous errors

    try {
      const res = await apiService.request(
        `/cit/admin/tests/${testToDeleteId}`,
        { method: "DELETE" },
      );
      if (res.error) {
        setError(res.error);
      } else {
        // Optimistically update UI or re-fetch
        setTests(tests.filter((t) => t.id !== testToDeleteId));
      }
    } catch (err) {
      setError("Failed to delete test: " + err);
    } finally {
      setLoading(false);
      setTestToDeleteId(null); // Clear the ID
    }
  };

  // Handler for form input changes
  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handler for form submission (add/edit)
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(""); // Clear previous errors

    const method = editingTest ? "PUT" : "POST";
    const url = editingTest
      ? `/cit/admin/tests/${editingTest.id}`
      : "/cit/admin/tests";

    try {
      const res = await apiService.request(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.error) {
        setShowForm(false); // Hide the form
        setForm({}); // Clear form
        setEditingTest(null); // Clear editing state
        fetchTests(); // Re-fetch tests to update the list
      } else {
        setError(res.message || res.error || "Failed to save test");
      }
    } catch (err) {
      setError("Error: " + err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8 bg-white rounded-lg shadow-xl font-sans">
      <h1 className="text-3xl font-extrabold text-center text-primary mb-8">
        Common Internships Test
      </h1>

      {/* Add Test Button */}
      <div className="flex justify-end mb-6">
        <button
          className="btn btn-primary btn-md shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          onClick={handleAdd}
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
          Add New Test
        </button>
      </div>

      {/* Loading and Error Messages */}
      {loading && (
        <div className="flex justify-center items-center my-8">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="ml-4 text-lg text-info">Loading tests...</p>
        </div>
      )}
      {error && (
        <div role="alert" className="alert alert-error my-8 shadow-lg">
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
      )}

      {/* Tests List - Displayed as Cards */}
      {!loading && !error && tests.length === 0 && (
        <div className="text-center text-lg text-gray-500 my-10">
          No tests found. Add a new test to get started!
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        {tests.map((test) => (
          <div
            key={test.id}
            className="card w-full shadow-xl transition-shadow duration-300"
          >
            <div className="card-body p-6">
              <h2 className="card-title text-2xl text-zinc-700 mb-2">
                {test.title}
              </h2>
              <p className="text-zinc-700 text-opacity-80 mb-4">
                {test.description ?? "No description provided."}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-zinc-700">
                <p>
                  <strong className="text-primary">Start Date:</strong>{" "}
                  {test.startDate
                    ? new Date(test.startDate).toLocaleString()
                    : "-"}
                </p>
                <p>
                  <strong className="text-primary">Duration:</strong>{" "}
                  {test.duration ? `${test.duration} minutes` : "-"}
                </p>
                <p>
                  <strong className="text-primary">Max Participants:</strong>{" "}
                  {test.maxParticipants ?? "-"}
                </p>
                <p>
                  <strong className="text-primary">Category:</strong>{" "}
                  {test.category ?? "-"}
                </p>
                <p>
                  <strong className="text-primary">Difficulty:</strong>{" "}
                  <span
                    className={`badge ${test.difficulty === "Easy" ? "badge-success" : test.difficulty === "Medium" ? "badge-warning" : test.difficulty === "Hard" ? "badge-error" : "badge-info"}`}
                  >
                    {test.difficulty ?? "-"}
                  </span>
                </p>
              </div>
              <div className="card-actions justify-end mt-6">
                <button
                  className="btn btn-sm btn-outline btn-info hover:btn-info hover:text-white"
                  onClick={() => handleEdit(test)}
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
                  onClick={() => handleDeleteClick(test.id)}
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
                <a
                  href={`/admin/cit/${test.id}/questions`}
                  className="btn btn-sm btn-outline btn-primary hover:btn-primary hover:text-white"
                >
                  Questions
                </a>
                <a
                  href={`/admin/cit/${test.id}/registrations`}
                  className="btn btn-sm btn-outline btn-primary hover:btn-primary hover:text-white"
                >
                  Registrations
                </a>
                <a
                  href={`/admin/cit/${test.id}/results`}
                  className="btn btn-sm btn-outline btn-primary hover:btn-primary hover:text-white"
                >
                  Results
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Test Form Modal (using DaisyUI modal classes) */}
      <input
        type="checkbox"
        id="test_form_modal"
        className="modal-toggle"
        checked={showForm}
        readOnly
      />
      <div className="modal" role="dialog">
        <div className="modal-box w-11/12 max-w-2xl bg-white p-6 rounded-lg shadow-2xl">
          <h3 className="font-bold text-2xl text-primary mb-6">
            {editingTest ? "Edit Test" : "Add New Test"}
          </h3>
          <form onSubmit={handleFormSubmit} className="space-y-5">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Title</span>
              </label>
              <input
                name="title"
                value={form.title || ""}
                onChange={handleFormChange}
                placeholder="e.g., Introduction to Programming"
                className="input input-bordered w-full bg-white border border-gray-200"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Description</span>
              </label>
              <textarea
                name="description"
                value={form.description || ""}
                onChange={handleFormChange}
                placeholder="e.g., This test covers basic programming concepts."
                className="textarea textarea-bordered h-24 w-full bg-white border border-gray-200"
              ></textarea>
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Start Date & Time</span>
              </label>
              <input
                name="startDate"
                value={form.startDate ? form.startDate.substring(0, 16) : ""} // Format for datetime-local
                onChange={handleFormChange}
                className="input input-bordered w-full bg-white border border-gray-200"
                type="datetime-local"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Duration (minutes)</span>
              </label>
              <input
                name="duration"
                value={form.duration || ""}
                onChange={handleFormChange}
                placeholder="e.g., 60"
                className="input input-bordered w-full bg-white border border-gray-200"
                type="number"
                min="1"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Max Participants</span>
              </label>
              <input
                name="maxParticipants"
                value={form.maxParticipants || ""}
                onChange={handleFormChange}
                placeholder="e.g., 100"
                className="input input-bordered w-full bg-white border border-gray-200"
                type="number"
                min="1"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Category</span>
              </label>
              <input
                name="category"
                value={form.category || ""}
                onChange={handleFormChange}
                placeholder="e.g., Science, Math, History"
                className="input input-bordered w-full bg-white border border-gray-200"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Difficulty</span>
              </label>
              <input
                name="difficulty"
                value={form.difficulty || ""}
                onChange={handleFormChange}
                placeholder="e.g., Easy, Medium, Hard"
                className="input input-bordered w-full bg-white border border-gray-200"
              />
            </div>
            <div className="modal-action flex justify-end gap-3">
              <button
                type="submit"
                className="btn btn-success btn-md shadow-md"
              >
                {editingTest ? "Update Test" : "Add Test"}
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-md"
                onClick={() => {
                  setShowForm(false);
                  setForm({});
                  setEditingTest(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
        {/* Click outside to close */}
        <label
          className="modal-backdrop"
          htmlFor="test_form_modal"
          onClick={() => {
            setShowForm(false);
            setForm({});
            setEditingTest(null);
          }}
        ></label>
      </div>

      {/* Delete Confirmation Modal (using DaisyUI modal classes) */}
      <input
        type="checkbox"
        id="confirm_delete_modal"
        className="modal-toggle"
        checked={showConfirmModal}
        readOnly
      />
      <div className="modal" role="dialog">
        <div className="modal-box bg-base-100 p-6 rounded-lg shadow-2xl">
          <h3 className="font-bold text-xl text-warning mb-4">
            Confirm Deletion
          </h3>
          <p className="py-4 text-base-content">
            Are you sure you want to delete this test? This action cannot be
            undone.
          </p>
          <div className="modal-action flex justify-end gap-3">
            <button
              className="btn btn-error btn-lg shadow-md"
              onClick={confirmDelete}
            >
              Delete
            </button>
            <button
              className="btn btn-ghost btn-lg"
              onClick={() => {
                setShowConfirmModal(false);
                setTestToDeleteId(null);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
        {/* Click outside to close */}
        <label
          className="modal-backdrop"
          htmlFor="confirm_delete_modal"
          onClick={() => {
            setShowConfirmModal(false);
            setTestToDeleteId(null);
          }}
        ></label>
      </div>
    </div>
  );
};

export default CITTestsPage;
