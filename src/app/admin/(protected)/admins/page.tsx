"use client";
import React, { useEffect, useState } from "react";
// import Modal from "@/components/ui/Modal";
import { apiService } from "@/lib/api";

interface Admin {
  _id: string;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
}

type AdminForm = {
  name: string;
  email: string;
  password?: string;
  role?: string;
};

const AdminsPage = () => {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<Admin | null>(null);
  const [form, setForm] = useState<AdminForm>({
    name: "",
    email: "",
    password: "",
    role: "admin",
  });

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    setLoading(true);
    setError("");
    const res = await apiService.request<Admin[]>("/admin/admins");
    if (!res.error && Array.isArray(res.data)) setAdmins(res.data);
    else setAdmins([]);
    setLoading(false);
  };

  const handleAdd = () => {
    setEditingAdmin(null);
    setForm({ name: "", email: "", password: "", role: "admin" });
    setShowModal(true);
  };

  const handleEdit = (admin: Admin) => {
    setEditingAdmin(admin);
    setForm({
      name: admin.name,
      email: admin.email,
      password: "",
      role: admin.role,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this admin?")) return;
    setLoading(true);
    const res = await apiService.request(`/admin/admins/${id}`, {
      method: "DELETE",
    });
    if (!res.error) setAdmins(admins.filter((a) => a._id !== id));
    else setError(res.error || "Failed to delete admin");
    setLoading(false);
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const method = editingAdmin ? "PUT" : "POST";
    const url = editingAdmin
      ? `/admin/admins/${editingAdmin._id}`
      : "/admin/admins";
    const body: AdminForm = { ...form };
    if (!body.password) delete body.password;
    const res = await apiService.request(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.error) {
      setShowModal(false);
      setForm({ name: "", email: "", password: "", role: "admin" });
      setEditingAdmin(null);
      fetchAdmins();
    } else {
      setError(res.error || "Failed to save admin");
    }
    setLoading(false);
  };

  return (
    <div className={`min-h-screen bg-gray-100 p-6 text-zinc-700`}>
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-2">Admin Users</h1>
              <p className="">
                Manage administrative users and their permissions
              </p>
            </div>
            <button
              className="btn btn-outline btn-primary gap-2"
              onClick={handleAdd}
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
              Add Admin
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="alert alert-error mb-6 shadow-lg">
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

        {/* Stats Cards */}
        <div className="stats stats-vertical lg:stats-horizontal shadow-lg mb-8 w-full">
          <div className="stat bg-white ">
            <div className="stat-figure text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <div className="stat-title text-zinc-700">Total Admins</div>
            <div className="stat-value text-primary">{admins.length}</div>
            <div className="stat-desc text-zinc-700">Active administrators</div>
          </div>

          <div className="stat bg-white">
            <div className="stat-figure text-secondary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <div className="stat-title text-zinc-700">Admin Roles</div>
            <div className="stat-value text-secondary">
              {admins.filter((a) => a.role === "admin").length}
            </div>
            <div className="stat-desc text-zinc-700">
              Standard admin privileges
            </div>
          </div>
        </div>

        {/* Main Content Card */}
        <div className="card bg-white shadow-xl">
          <div className="card-body">
            {loading && admins.length === 0 ? (
              <div className="flex justify-center items-center py-12">
                <div className="loading loading-spinner loading-lg text-primary"></div>
              </div>
            ) : admins.length === 0 ? (
              <div className="text-center py-12">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-16 w-16 mx-auto text-base-content/30 mb-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <h3 className="text-xl font-semibold text-zinc-700 mb-2">
                  No admins found
                </h3>
                <p className="text-zinc-700 mb-4">
                  Get started by adding your first admin user
                </p>
                <button
                  className="btn btn-primary text-zinc-700"
                  onClick={handleAdd}
                >
                  Add First Admin
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="table w-full">
                  <thead>
                    <tr className="border-b border-gray-300">
                      <th className="font-semibold text-base-content">
                        <div className="flex items-center gap-2 text-zinc-700">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                          </svg>
                          Name
                        </div>
                      </th>
                      <th className="font-semibold text-base-content">
                        <div className="flex items-center gap-2 text-zinc-700">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                          Email
                        </div>
                      </th>
                      <th className="font-semibold text-base-content">
                        <div className="flex items-center gap-2 text-zinc-700">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                            />
                          </svg>
                          Role
                        </div>
                      </th>
                      <th className="font-semibold text-base-content">
                        <div className="flex items-center gap-2 text-zinc-700">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          Created At
                        </div>
                      </th>
                      <th className="font-semibold text-zinc-700 text-center">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {admins.map((admin) => (
                      <tr key={admin._id} className="">
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="avatar placeholder">
                              <div className="bg-neutral-focus  rounded-full w-10 h-10">
                                <span className="text-sm font-medium ">
                                  {admin.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .toUpperCase()}
                                </span>
                              </div>
                            </div>
                            <div className="font-medium">{admin.name}</div>
                          </div>
                        </td>
                        <td>
                          <div className="">{admin.email}</div>
                        </td>
                        <td>
                          <div className="badge badge-primary badge-outline font-medium">
                            {admin.role}
                          </div>
                        </td>
                        <td>
                          <div className="text-sm">
                            {admin.createdAt
                              ? new Date(admin.createdAt).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  },
                                )
                              : "N/A"}
                          </div>
                        </td>
                        <td>
                          <div className="flex gap-2 justify-center">
                            <button
                              className="btn btn-sm btn-ghost btn-square tooltip"
                              data-tip="Edit admin"
                              onClick={() => handleEdit(admin)}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                />
                              </svg>
                            </button>
                            <button
                              className="btn btn-sm btn-ghost btn-square text-error tooltip"
                              data-tip="Delete admin"
                              onClick={() => handleDelete(admin._id)}
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4"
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
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {loading && admins.length > 0 && (
              <div className="flex justify-center mt-6">
                <div className="loading loading-spinner loading-md text-primary"></div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Modal */}
      {/* Modal Backdrop */}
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
                {editingAdmin ? "Edit Admin User" : "Add New Admin"}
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
                      Name
                    </span>
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleFormChange}
                    placeholder="Enter full name"
                    className="input input-bordered bg-white w-full focus:input-primary"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Email
                    </span>
                  </label>
                  <input
                    name="email"
                    value={form.email}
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
                      Password
                    </span>
                  </label>
                  <input
                    name="password"
                    value={form.password || ""}
                    onChange={handleFormChange}
                    placeholder={
                      editingAdmin
                        ? "Leave blank to keep current password"
                        : "Enter password"
                    }
                    className="input input-bordered bg-white w-full focus:input-primary"
                    type="password"
                    {...(editingAdmin ? {} : { required: true })}
                  />
                  {editingAdmin && (
                    <label className="label">
                      <span className="label-text-alt text-base-content/70">
                        Leave blank to keep current password
                      </span>
                    </label>
                  )}
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Role
                    </span>
                  </label>
                  <select
                    name="role"
                    value={form.role || "admin"}
                    onChange={handleFormChange}
                    className="select select-bordered bg-white w-full focus:select-primary"
                  >
                    <option value="admin">Admin</option>
                  </select>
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
                    className="btn btn-primary btn-outline"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="loading loading-spinner loading-sm"></span>
                        {editingAdmin ? "Updating..." : "Adding..."}
                      </>
                    ) : editingAdmin ? (
                      "Update Admin"
                    ) : (
                      "Add Admin"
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

export default AdminsPage;
