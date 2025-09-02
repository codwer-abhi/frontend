"use client";
import React, { useEffect, useState } from "react";
import { apiService } from "@/lib/api";
// No Image import needed for Enquiries as there's no image field

interface Enquiry {
  _id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

const EnquiriesAdminPage = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingEnquiry, setEditingEnquiry] = useState<Enquiry | null>(null);
  const [form, setForm] = useState<Partial<Enquiry>>({});

  // State for confirmation modal
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<(() => void) | null>(null);
  const [confirmMessage, setConfirmMessage] = useState("");

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    setLoading(true);
    const res = await apiService.request("/enquiries");
    if (!res.error && Array.isArray(res.data)) {
      setEnquiries(res.data);
    } else {
      setEnquiries([]);
      setError(res.error || "Failed to fetch enquiries.");
    }
    setLoading(false);
  };

  const handleAdd = () => {
    setEditingEnquiry(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      message: "",
    }); // Reset form for adding
    setShowModal(true);
  };

  const handleEdit = (enq: Enquiry) => {
    setEditingEnquiry(enq);
    setForm(enq);
    setShowModal(true);
  };

  const handleDeleteClick = (id: string) => {
    setConfirmMessage("Are you sure you want to delete this enquiry?");
    setConfirmAction(() => async () => {
      setLoading(true);
      // Using apiService for DELETE request
      const res = await apiService.request(`/enquiries/${id}`, {
        method: "DELETE",
      });
      if (!res.error) {
        setEnquiries(enquiries.filter((e) => e._id !== id));
      } else {
        setError(res.error || "Failed to delete enquiry.");
      }
      setLoading(false);
      setShowConfirmModal(false); // Close modal after action
      setConfirmAction(null); // Clear action
    });
    setShowConfirmModal(true);
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const method = editingEnquiry ? "PUT" : "POST";
    const url = editingEnquiry
      ? `/enquiries/${editingEnquiry._id}`
      : "/enquiries"; // Corrected API endpoint for apiService
    const res = await apiService.request(url, {
      // Using apiService for POST/PUT
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.error) {
      setShowModal(false);
      setForm({});
      setEditingEnquiry(null);
      fetchEnquiries(); // Refresh enquiries after save
    } else {
      setError(res.error || "Failed to save enquiry.");
    }
    setLoading(false);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-zinc-800 mb-6">
        Manage Enquiries
      </h1>
      <button className="btn btn-primary mb-6" onClick={handleAdd}>
        Add New Enquiry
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

      {loading && enquiries.length === 0 && (
        <div className="flex justify-center items-center h-48">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      )}

      {!loading && enquiries.length === 0 && !error && (
        <div className="text-center text-gray-500 py-10">
          No enquiries found. Click &quot;Add New Enquiry&quot; to get started.
        </div>
      )}

      {enquiries.length > 0 && (
        <div className="overflow-x-auto rounded-lg shadow-lg">
          <table className="table w-full bg-white">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Phone</th>
                <th className="px-4 py-3 text-left">Message</th>
                <th className="px-4 py-3 text-left">Created At</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((enq) => (
                <tr
                  key={enq._id}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-4 py-3">{enq.name}</td>
                  <td className="px-4 py-3">{enq.email}</td>
                  <td className="px-4 py-3">{enq.phone}</td>
                  <td className="px-4 py-3 max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">
                    {enq.message}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {new Date(enq.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      className="btn btn-primary btn-outline btn-sm mr-2"
                      onClick={() => handleEdit(enq)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-error btn-outline btn-sm"
                      onClick={() => handleDeleteClick(enq._id)}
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
                {editingEnquiry ? "Edit Enquiry" : "Add New Enquiry"}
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
                      Email *
                    </span>
                  </label>
                  <input
                    name="email"
                    value={form.email || ""}
                    onChange={handleFormChange}
                    placeholder="Enter email address"
                    className="input input-bordered bg-white w-full focus:input-primary"
                    type="email"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Phone
                    </span>
                  </label>
                  <input
                    name="phone"
                    value={form.phone || ""}
                    onChange={handleFormChange}
                    placeholder="Enter phone number"
                    className="input input-bordered bg-white w-full focus:input-primary"
                    type="tel"
                  />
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
                    placeholder="Enter your message"
                    className="textarea textarea-bordered bg-white w-full focus:textarea-primary"
                    rows={3}
                    required
                  />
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
                        {editingEnquiry ? "Updating..." : "Adding..."}
                      </>
                    ) : editingEnquiry ? (
                      "Update Enquiry"
                    ) : (
                      "Add Enquiry"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setShowConfirmModal(false)}
          ></div>
          <div className="relative bg-gray-100 rounded-lg max-w-sm w-full mx-4 p-6">
            <h3 className="font-bold text-lg text-zinc-700 mb-4">
              Confirm Deletion
            </h3>
            <p className="text-zinc-700 mb-6">{confirmMessage}</p>
            <div className="flex justify-end gap-3">
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setShowConfirmModal(false);
                  setConfirmAction(null);
                }}
              >
                No
              </button>
              <button
                className="btn btn-error"
                onClick={() => {
                  if (confirmAction) {
                    confirmAction();
                  }
                }}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnquiriesAdminPage;
