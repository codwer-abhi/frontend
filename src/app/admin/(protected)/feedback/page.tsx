"use client";
import React, { useEffect, useState } from "react";
import { apiService } from "@/lib/api";
import Image from "next/image";

interface Feedback {
  _id: string;
  name: string;
  image: string;
  message: string;
  domain: string;
  rating: number;
  consent: boolean;
  createdAt: string;
}

const FeedbackAdminPage = () => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingFeedback, setEditingFeedback] = useState<Feedback | null>(null);
  const [form, setForm] = useState<Partial<Feedback>>({
    consent: false,
    rating: 5,
  });

  const fetchFeedbacks = async () => {
    setLoading(true);
    const res = await apiService.request("/feedback");
    if (!res.error && Array.isArray(res.data)) {
      setFeedbacks(res.data);
    } else {
      setFeedbacks([]);
      setError(res.error || "Failed to fetch feedbacks.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleAdd = () => {
    setEditingFeedback(null);
    setForm({
      consent: false,
      rating: 5,
      name: "",
      domain: "",
      image: "",
      message: "",
    }); // Reset form for adding
    setShowModal(true);
  };

  const handleEdit = (fb: Feedback) => {
    setEditingFeedback(fb);
    setForm(fb);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this feedback?")) return;
    setLoading(true);
    const res = await apiService.request(`/feedback/${id}`, {
      method: "DELETE",
    });
    if (!res.error) {
      setFeedbacks(feedbacks.filter((f) => f._id !== id));
    } else {
      setError(res.error || "Failed to delete feedback.");
    }
    setLoading(false);
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const method = editingFeedback ? "PUT" : "POST";
    const url = editingFeedback
      ? `/feedback/${editingFeedback._id}`
      : "/feedback";
    const res = await apiService.request(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.error) {
      setShowModal(false);
      setForm({ consent: false, rating: 5 }); // Reset form after successful submission
      setEditingFeedback(null);
      fetchFeedbacks();
    } else {
      setError(res.error || "Failed to save feedback.");
    }
    setLoading(false);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-zinc-800 mb-6">Manage Feedback</h1>
      <button className="btn btn-primary mb-6" onClick={handleAdd}>
        Add New Feedback
      </button>

      {error && (
        <div role="alert" className="alert alert-error mb-4">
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
          <span>{error}</span>
        </div>
      )}

      {loading && feedbacks.length === 0 && (
        <div className="flex justify-center items-center h-48">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      )}

      {!loading && feedbacks.length === 0 && !error && (
        <div className="text-center text-gray-500 py-10">
          No feedback found. Click &quot;Add New Feedback&quot; to get started.
        </div>
      )}

      {feedbacks.length > 0 && (
        <div className="overflow-x-auto rounded-lg shadow-lg">
          <table className="table w-full bg-white">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Image</th>
                <th className="px-4 py-3 text-left">Domain</th>
                <th className="px-4 py-3 text-center">Rating</th>
                <th className="px-4 py-3 text-left">Message</th>
                <th className="px-4 py-3 text-left">Created At</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((fb) => (
                <tr
                  key={fb._id}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-4 py-3">{fb.name}</td>
                  <td className="px-4 py-3">
                    {fb.image ? (
                      <Image
                        src={fb.image}
                        alt="Feedback User"
                        className="w-10 h-10 rounded-full object-cover"
                        width={40} // Dummy width
                        height={40} // Dummy height
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-xs text-gray-600">
                        N/A
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">{fb.domain}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-center space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                          key={i}
                          xmlns="http://www.w3.org/2000/svg"
                          fill={i < (fb.rating || 0) ? "#facc15" : "#e5e7eb"}
                          viewBox="0 0 20 20"
                          className="w-5 h-5"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                        </svg>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">
                    {fb.message}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {new Date(fb.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      className="btn btn-primary btn-outline btn-sm mr-2"
                      onClick={() => handleEdit(fb)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-error btn-outline btn-sm"
                      onClick={() => handleDelete(fb._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop overlay */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setShowModal(false)}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-gray-100 rounded-lg max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-300">
              <h3 className="font-bold text-xl text-zinc-700">
                {editingFeedback ? "Edit Feedback" : "Add New Feedback"}
              </h3>
              <button
                className="btn btn-sm btn-circle btn-ghost"
                onClick={() => setShowModal(false)}
              >
                ✕
              </button>
            </div>

            {/* Form Content */}
            <div className="p-6">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Name *
                    </span>
                  </label>
                  <input
                    name="name"
                    value={form.name || ""}
                    onChange={handleFormChange}
                    placeholder="Enter name"
                    className="input input-bordered bg-white w-full focus:input-primary"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Domain *
                    </span>
                  </label>
                  <input
                    name="domain"
                    value={form.domain || ""}
                    onChange={handleFormChange}
                    placeholder="e.g., Web Development, UI/UX Design"
                    className="input input-bordered bg-white w-full focus:input-primary"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Image URL
                    </span>
                  </label>
                  <input
                    name="image"
                    value={form.image || ""}
                    onChange={handleFormChange}
                    placeholder="Enter image URL"
                    className="input input-bordered bg-white w-full focus:input-primary"
                  />
                  {form.image && (
                    <div className="mt-4 flex justify-center">
                      <div className="avatar">
                        <div className="w-24 h-24 rounded-full overflow-hidden border border-gray-300 shadow-md">
                          <Image
                            src={form.image}
                            alt="Image Preview"
                            className="object-cover w-full h-full"
                            width={96} // Dummy width for preview
                            height={96} // Dummy height for preview
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Rating
                    </span>
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setForm({ ...form, rating: star })}
                        className="focus:outline-none"
                        aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill={
                            form.rating && form.rating >= star
                              ? "#facc15"
                              : "#e5e7eb"
                          }
                          viewBox="0 0 20 20"
                          className="w-8 h-8 cursor-pointer transition-colors duration-200"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                        </svg>
                      </button>
                    ))}
                    <span className="ml-2 text-yellow-600 font-semibold text-lg">
                      {form.rating} / 5
                    </span>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Message *
                    </span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message || ""}
                    onChange={handleFormChange}
                    placeholder="Enter feedback message"
                    className="textarea textarea-bordered bg-white w-full focus:textarea-primary"
                    rows={3}
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label cursor-pointer justify-start gap-3">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={!!form.consent}
                      onChange={(e) =>
                        setForm({ ...form, consent: e.target.checked })
                      }
                      className="checkbox checkbox-primary"
                    />
                    <span className="label-text font-medium text-zinc-700">
                      Consent to display feedback publicly
                    </span>
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-300">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="loading loading-spinner loading-sm"></span>
                        {editingFeedback ? "Updating..." : "Adding..."}
                      </>
                    ) : editingFeedback ? (
                      "Update Feedback"
                    ) : (
                      "Add Feedback"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeedbackAdminPage;
