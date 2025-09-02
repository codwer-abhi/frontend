"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { apiService } from "@/lib/api";

interface Internship {
  _id: string;
  title: string;
  name: string;
  subtitle: string;
  slug: string;
  duration: string;
  priceRange: string;
  createdAt: string;
  domain: string;
  status: "active" | "pending";
  type: "free" | "paid";
}

// const columns: { key: keyof Internship | "actions"; label: string }[] = [
//   { key: "title", label: "Title" },
//   { key: "name", label: "Name" },
//   { key: "domain", label: "Domain" },
//   { key: "duration", label: "Duration" },
//   { key: "priceRange", label: "Price Range" },
//   { key: "createdAt", label: "Created" },
//   { key: "actions", label: "Actions" },
// ];

export default function InternshipsPage() {
  const router = useRouter();
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      const res = await apiService.request("/admin/internships");
      if (res.error) throw new Error(res.error);
      setInternships(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch internships",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this internship?")) return;
    try {
      const res = await apiService.request(`/admin/internships/${id}`, {
        method: "DELETE",
      });
      if (res.error) throw new Error(res.error);
      setInternships(internships.filter((internship) => internship._id !== id));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete internship",
      );
    }
  };

  const handleEdit = (id: string) => {
    router.push(`/admin/internships/edit/${id}`);
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading internships...</div>
      </div>
    );

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header with Stats */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-700 mb-6">
            All Internships
          </h1>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-zinc-700">
                {internships.length}
              </div>
              <div className="text-sm text-zinc-700/70">Total Internships</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-zinc-700">
                {internships.filter((i) => i.status === "active").length}
              </div>
              <div className="text-sm text-zinc-700/70">Active</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-zinc-700">
                {internships.filter((i) => i.status === "pending").length}
              </div>
              <div className="text-sm text-zinc-700/70">Pending</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-zinc-700">
                {internships.filter((i) => i.type === "free").length}
              </div>
              <div className="text-sm text-zinc-700/70">Free</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-zinc-700">
                {internships.filter((i) => i.type === "paid").length}
              </div>
              <div className="text-sm text-zinc-700/70">Paid</div>
            </div>
          </div>
        </div>

        {/* Controls Section */}
        <div className="bg-white rounded-lg p-6 mb-6 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex gap-3">
              <button className="btn btn-ghost gap-2 text-zinc-700">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Export
              </button>
              <button className="btn btn-primary btn-outline gap-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z"
                  />
                </svg>
                Filter
              </button>
            </div>

            <div className="flex gap-3 flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search Title"
                className="input input-bordered flex-1 bg-white border border-gray-200"
              />
              <button className="btn btn-primary btn-outline">Search</button>
            </div>

            <button
              onClick={() => router.push("/admin/internships/create")}
              className="btn btn-primary btn-outline gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add New Internship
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

        {/* Results Info */}
        <div className="text-base-content/70 mb-4">
          Showing {internships.length} of {internships.length} data
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {internships.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-zinc-700/50 mb-4">
                <svg
                  className="w-16 h-16 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-zinc-700 mb-2">
                No internships found
              </h3>
              <p className="text-zinc-700/70 mb-4">
                Create your first internship to get started!
              </p>
              <button
                onClick={() => router.push("/admin/internships/create")}
                className="btn btn-primary"
              >
                Create Internship
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table w-full bg-white">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="text-zinc-700 font-semibold">#</th>
                    <th className="text-zinc-700 font-semibold">Title</th>
                    <th className="text-zinc-700 font-semibold">Domain</th>
                    <th className="text-zinc-700 font-semibold">Duration</th>
                    <th className="text-zinc-700 font-semibold">Status</th>
                    <th className="text-zinc-700 font-semibold">Created</th>
                    <th className="text-zinc-700 font-semibold">Options</th>
                  </tr>
                </thead>
                <tbody>
                  {internships.map((internship, index) => (
                    <tr key={internship._id} className="hover:bg-gray-100/50">
                      <td className="font-medium text-zinc-700">{index + 1}</td>
                      <td>
                        <div className="font-medium text-zinc-700">
                          {internship.name}
                        </div>
                      </td>
                      <td>
                        <div className="badge badge-outline badge-primary">
                          {internship.domain}
                        </div>
                      </td>
                      <td className="text-zinc-700/70">
                        {internship.duration || "N/A"}
                      </td>
                      <td>
                        <div
                          className={`badge ${
                            internship.status === "active"
                              ? "badge-success"
                              : internship.status === "pending"
                                ? "badge-warning"
                                : "badge-error"
                          }`}
                        >
                          {internship.status || "Active"}
                        </div>
                      </td>
                      <td className="text-zinc-700/70">
                        {new Date(internship.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <div className="dropdown dropdown-left bg-gray-100">
                          <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost btn-sm"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                            </svg>
                          </div>
                          <ul
                            tabIndex={0}
                            className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52"
                          >
                            <li>
                              <button
                                onClick={() => handleEdit(internship._id)}
                                className="text-primary hover:text-primary-focus"
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                  />
                                </svg>
                                Edit
                              </button>
                            </li>
                            <li>
                              <a
                                href={`/internships/${internship.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-info hover:text-info-focus"
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                  />
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                  />
                                </svg>
                                View
                              </a>
                            </li>
                            <li>
                              <a
                                href={`/admin/citregistrations?domain=${encodeURIComponent(internship.name)}`}
                                className="text-success hover:text-success-focus"
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                                  />
                                </svg>
                                Registrations
                              </a>
                            </li>
                            <li>
                              <button
                                onClick={() => handleDelete(internship._id)}
                                className="text-error hover:text-error-focus"
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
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
                            </li>
                          </ul>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
