"use client";
import React, { useEffect, useState } from "react";
import { apiService } from "@/lib/api";
import Image from "next/image";

interface Instructor {
  _id?: string;
  name: string;
  title: string;
  avatar: string;
  rating: number;
  students: number;
  courses: number;
  experience: string;
  category: string;
  location: string;
  bio: string;
  specialties: string[];
  achievements: string[];
  email: string;
  phone: string;
  social: {
    linkedin: string;
    twitter: string;
  };
  courseHighlights: string[];
}

const InstructorsAdminPage = () => {
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingInstructor, setEditingInstructor] = useState<Instructor | null>(
    null,
  );
  const [searchTerm, setSearchTerm] = useState("");

  const defaultForm: Instructor = {
    name: "",
    title: "Instructor",
    avatar: "",
    rating: 4.8,
    students: 0,
    courses: 0,
    experience: "",
    category: "general",
    location: "",
    bio: "",
    specialties: [""],
    achievements: [""],
    email: "",
    phone: "",
    social: { linkedin: "", twitter: "" },
    courseHighlights: [""],
  };
  const [form, setForm] = useState<Instructor>({ ...defaultForm });

  useEffect(() => {
    fetchInstructors();
  }, []);

  const fetchInstructors = async () => {
    setLoading(true);
    const res = await apiService.getAdminInstructors();
    if (!res.error && Array.isArray(res.data)) setInstructors(res.data);
    else setError(res.error || "Failed to fetch instructors");
    setLoading(false);
  };

  const handleAdd = () => {
    setEditingInstructor(null);
    setForm({ ...defaultForm });
    setShowModal(true);
  };

  const handleEdit = (instructor: Instructor) => {
    setEditingInstructor(instructor);
    setForm(instructor);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this instructor?")) return;
    setLoading(true);
    const res = await apiService.deleteInstructor(id);
    if (!res.error) setInstructors(instructors.filter((i) => i._id !== id));
    else setError(res.error);
    setLoading(false);
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  type ArrayField = "specialties" | "achievements" | "courseHighlights";
  const handleArrayChange = (field: ArrayField, idx: number, value: string) => {
    setForm({
      ...form,
      [field]: form[field].map((item, i) => (i === idx ? value : item)),
    });
  };

  const handleAddArrayItem = (field: ArrayField) => {
    setForm({ ...form, [field]: [...form[field], ""] });
  };

  const handleRemoveArrayItem = (field: ArrayField, idx: number) => {
    setForm({ ...form, [field]: form[field].filter((_, i) => i !== idx) });
  };

  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      social: { ...form.social, [e.target.name]: e.target.value },
    });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    let res;
    if (editingInstructor) {
      res = await apiService.updateInstructor(editingInstructor._id!, {
        ...form,
      });
    } else {
      res = await apiService.createInstructor({ ...form });
    }
    if (!res.error) {
      setShowModal(false);
      setForm({ ...defaultForm });
      setEditingInstructor(null);
      fetchInstructors();
    } else {
      setError(res.error || "Failed to save instructor");
    }
    setLoading(false);
  };

  const filteredInstructors = instructors.filter(
    (instructor) =>
      instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      instructor.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-zinc-700">Instructors</h1>
      </div>

      {/* Search and Add Button */}
      <div className="flex justify-between items-center mb-6">
        <div className="join">
          <input
            type="text"
            placeholder="Search user"
            className="input input-bordered bg-white join-item w-80 border-gray-300"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="btn btn-primary join-item">Search</button>
        </div>
        <button className="btn btn-primary btn-outline" onClick={handleAdd}>
          Add Instructor
        </button>
      </div>

      {/* Data count */}
      <div className="text-sm text-zinc-700/70 mb-4">
        Showing {filteredInstructors.length} of {instructors.length} data
      </div>

      {/* Table */}
      <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-200">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-bold text-zinc-700 uppercase tracking-wider"
              >
                #
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-bold text-zinc-700 uppercase tracking-wider"
              >
                Name
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-bold text-zinc-700 uppercase tracking-wider"
              >
                Phone
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-semibold text-zinc-700 uppercase tracking-wider"
              >
                Courses
              </th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Options</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredInstructors.map((instructor, index) => (
              <tr key={instructor._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {index + 1}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10">
                      {instructor.avatar ? (
                        <Image
                          className="h-10 w-10 rounded-full object-cover"
                          src={instructor.avatar}
                          alt={instructor.name}
                          width={40}
                          height={40}
                        />
                      ) : (
                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                          {instructor.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {instructor.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {instructor.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {instructor.phone || "-"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    {instructor.courses} Course
                    {instructor.courses !== 1 ? "s" : ""}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="dropdown dropdown-left">
                    <div
                      tabIndex={0}
                      role="button"
                      className="btn btn-ghost btn-sm"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 text-gray-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 5v.01M12 12v.01M12 19v.01"
                        />
                      </svg>
                    </div>
                    <ul
                      tabIndex={0}
                      className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52"
                    >
                      <li>
                        <a
                          onClick={() => handleEdit(instructor)}
                          className="text-blue-600"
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
                          Edit
                        </a>
                      </li>
                      <li>
                        <a
                          onClick={() => handleDelete(instructor._id!)}
                          className="text-red-600"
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
                          Delete
                        </a>
                      </li>
                    </ul>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="text-sm text-zinc-700/70 mt-4">
        Showing {filteredInstructors.length} of {instructors.length} data
      </div>

      {/* Loading State */}
      {loading && !showModal && (
        <div className="flex justify-center items-center py-8">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      )}

      {/* Error Alert */}
      {error && (
        <div className="alert alert-error mt-4">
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop overlay */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-gray-100 rounded-lg max-w-2xl w-11/12 mx-4 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-300">
              <h3 className="font-bold text-xl text-zinc-700">
                {editingInstructor ? "Edit Instructor" : "Add New Instructor"}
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
                        Name *
                      </span>
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleFormChange}
                      className="input input-bordered bg-white w-full focus:input-primary"
                      required
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-zinc-700">
                        Title
                      </span>
                    </label>
                    <input
                      name="title"
                      value={form.title}
                      onChange={handleFormChange}
                      className="input input-bordered bg-white w-full focus:input-primary"
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Avatar URL
                    </span>
                  </label>
                  <input
                    name="avatar"
                    value={form.avatar}
                    onChange={handleFormChange}
                    className="input input-bordered bg-white w-full focus:input-primary"
                  />
                  {form.avatar && (
                    <div className="mt-2 flex justify-center">
                      <div className="avatar">
                        <div className="w-16 rounded-full">
                          <Image
                            src={form.avatar}
                            alt="Avatar Preview"
                            width={64}
                            height={64}
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-zinc-700">
                        Rating
                      </span>
                    </label>
                    <input
                      name="rating"
                      type="number"
                      step="0.1"
                      value={form.rating}
                      onChange={handleFormChange}
                      className="input input-bordered bg-white w-full focus:input-primary"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-zinc-700">
                        Students
                      </span>
                    </label>
                    <input
                      name="students"
                      type="number"
                      value={form.students}
                      onChange={handleFormChange}
                      className="input input-bordered bg-white w-full focus:input-primary"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-zinc-700">
                        Courses
                      </span>
                    </label>
                    <input
                      name="courses"
                      type="number"
                      value={form.courses}
                      onChange={handleFormChange}
                      className="input input-bordered bg-white w-full focus:input-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-zinc-700">
                        Experience
                      </span>
                    </label>
                    <input
                      name="experience"
                      value={form.experience}
                      onChange={handleFormChange}
                      className="input input-bordered bg-white w-full focus:input-primary"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-zinc-700">
                        Category
                      </span>
                    </label>
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleSelectChange}
                      className="select select-bordered bg-white w-full focus:select-primary"
                    >
                      {[
                        "general",
                        "technology",
                        "business",
                        "design",
                        "science",
                      ].map((cat) => (
                        <option key={cat} value={cat}>
                          {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Location
                    </span>
                  </label>
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleFormChange}
                    className="input input-bordered bg-white w-full focus:input-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Bio
                    </span>
                  </label>
                  <textarea
                    name="bio"
                    value={form.bio}
                    onChange={handleFormChange}
                    className="textarea textarea-bordered bg-white w-full focus:textarea-primary"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-zinc-700">
                        Email *
                      </span>
                    </label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleFormChange}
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
                      value={form.phone}
                      onChange={handleFormChange}
                      className="input input-bordered bg-white w-full focus:input-primary"
                      type="tel"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-zinc-700">
                        LinkedIn
                      </span>
                    </label>
                    <input
                      name="linkedin"
                      value={form.social.linkedin}
                      onChange={handleSocialChange}
                      className="input input-bordered bg-white w-full focus:input-primary"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium text-zinc-700">
                        Twitter
                      </span>
                    </label>
                    <input
                      name="twitter"
                      value={form.social.twitter}
                      onChange={handleSocialChange}
                      className="input input-bordered bg-white w-full focus:input-primary"
                    />
                  </div>
                </div>

                {/* Dynamic Arrays */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Specialties
                    </span>
                  </label>
                  {form.specialties.map((item, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <input
                        value={item}
                        onChange={(e) =>
                          handleArrayChange("specialties", idx, e.target.value)
                        }
                        className="input input-bordered bg-white flex-1 focus:input-primary"
                      />
                      {form.specialties.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            handleRemoveArrayItem("specialties", idx)
                          }
                          className="btn btn-outline btn-error btn-sm"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleAddArrayItem("specialties")}
                    className="btn btn-outline btn-primary btn-sm"
                  >
                    Add Specialty
                  </button>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Achievements
                    </span>
                  </label>
                  {form.achievements.map((item, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <input
                        value={item}
                        onChange={(e) =>
                          handleArrayChange("achievements", idx, e.target.value)
                        }
                        className="input input-bordered bg-white flex-1 focus:input-primary"
                      />
                      {form.achievements.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            handleRemoveArrayItem("achievements", idx)
                          }
                          className="btn btn-outline btn-error btn-sm"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleAddArrayItem("achievements")}
                    className="btn btn-outline btn-primary btn-sm"
                  >
                    Add Achievement
                  </button>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium text-zinc-700">
                      Course Highlights
                    </span>
                  </label>
                  {form.courseHighlights.map((item, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <input
                        value={item}
                        onChange={(e) =>
                          handleArrayChange(
                            "courseHighlights",
                            idx,
                            e.target.value,
                          )
                        }
                        className="input input-bordered bg-white flex-1 focus:input-primary"
                      />
                      {form.courseHighlights.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            handleRemoveArrayItem("courseHighlights", idx)
                          }
                          className="btn btn-outline btn-error btn-sm"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleAddArrayItem("courseHighlights")}
                    className="btn btn-outline btn-primary btn-sm"
                  >
                    Add Highlight
                  </button>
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
                        {editingInstructor ? "Updating..." : "Adding..."}
                      </>
                    ) : editingInstructor ? (
                      "Update Instructor"
                    ) : (
                      "Add Instructor"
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

export default InstructorsAdminPage;
