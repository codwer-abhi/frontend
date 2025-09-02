"use client";
import React, { useEffect, useState } from "react";
import { apiService } from "@/lib/api";

interface Contact {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

const ContactAdminPage = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [form, setForm] = useState<Partial<Contact>>({});

  // State for confirmation modal
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<(() => void) | null>(null);
  const [confirmMessage, setConfirmMessage] = useState("");

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    setLoading(true);
    const res = await apiService.request("/contact");
    if (!res.error && Array.isArray(res.data)) {
      setContacts(res.data);
    } else {
      setContacts([]);
      setError(res.error || "Failed to fetch contacts.");
    }
    setLoading(false);
  };

  const handleAdd = () => {
    setEditingContact(null);
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    }); // Reset form for adding
    setShowModal(true);
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setForm(contact);
    setShowModal(true);
  };

  const handleDeleteClick = (id: string) => {
    setConfirmMessage(
      "Are you sure you want to delete this contact submission?",
    );
    setConfirmAction(() => async () => {
      setLoading(true);
      const res = await apiService.request(`/contact/${id}`, {
        method: "DELETE",
      });
      if (!res.error) {
        setContacts(contacts.filter((c) => c._id !== id));
      } else {
        setError(res.error || "Failed to delete contact.");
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
    const method = editingContact ? "PUT" : "POST";
    const url = editingContact ? `/contact/${editingContact._id}` : "/contact";
    const res = await apiService.request(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.error) {
      setShowModal(false);
      setForm({}); // Reset form after successful submission
      setEditingContact(null);
      fetchContacts();
    } else {
      setError(res.error || "Failed to save contact.");
    }
    setLoading(false);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-zinc-800 mb-6">
        Contact Submissions
      </h1>
      <button className="btn btn-primary mb-6" onClick={handleAdd}>
        Add New Contact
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

      {loading && contacts.length === 0 && (
        <div className="flex justify-center items-center h-48">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      )}

      {!loading && contacts.length === 0 && !error && (
        <div className="text-center text-gray-500 py-10">
          No contact submissions found. Click &quot;Add New Contact&quot; to get
          started.
        </div>
      )}

      {contacts.length > 0 && (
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
              {contacts.map((contact) => (
                <tr
                  key={contact._id}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-4 py-3">
                    {contact.firstName} {contact.lastName}
                  </td>
                  <td className="px-4 py-3">{contact.email}</td>
                  <td className="px-4 py-3">{contact.phone}</td>
                  <td className="px-4 py-3 max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">
                    {contact.message}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {new Date(contact.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      className="btn btn-primary btn-outline btn-sm mr-2"
                      onClick={() => handleEdit(contact)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-error btn-outline btn-sm"
                      onClick={() => handleDeleteClick(contact._id)}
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
                {editingContact ? "Edit Contact" : "Add New Contact"}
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-zinc-700">
                        First Name *
                      </span>
                    </label>
                    <input
                      name="firstName"
                      value={form.firstName || ""}
                      onChange={handleFormChange}
                      placeholder="Enter first name"
                      className="input input-bordered bg-white w-full focus:input-primary"
                      required
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-zinc-700">
                        Last Name *
                      </span>
                    </label>
                    <input
                      name="lastName"
                      value={form.lastName || ""}
                      onChange={handleFormChange}
                      placeholder="Enter last name"
                      className="input input-bordered bg-white w-full focus:input-primary"
                      required
                    />
                  </div>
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
                        {editingContact ? "Updating..." : "Adding..."}
                      </>
                    ) : editingContact ? (
                      "Update Contact"
                    ) : (
                      "Add Contact"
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

export default ContactAdminPage;
