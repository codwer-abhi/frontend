"use client";
import AdminLayout from "@/components/AdminLayout";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { apiService } from "@/lib/api";
import { DOMAINS as STATIC_DOMAINS } from "@/types/domains";

interface Internship {
  _id: string;
  title: string;
  name: string;
  path: string;
  icon: string;
  subtitle: string;
  gradient: string;
  bgGradient: string;
  hoverGradient: string;
  description: string;
  targetAudience: string[];
  stacks: string[];
  duration: string;
  tools: string[];
  priceRange: string;
  outcomes: string[];
  perks: string[];
  curriculum: Array<{ week: string; topic: string; details: string }>;
  requirements: string[];
  domain: string;
}

export default function EditInternshipPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [form, setForm] = useState<Internship>({
    _id: "",
    title: "",
    name: "",
    path: "",
    icon: "",
    subtitle: "",
    gradient: "",
    bgGradient: "",
    hoverGradient: "",
    description: "",
    targetAudience: [""],
    stacks: [""],
    duration: "",
    tools: [""],
    priceRange: "",
    outcomes: [""],
    perks: [""],
    curriculum: [{ week: "", topic: "", details: "" }],
    requirements: [""],
    domain: "",
  });
  const [processing, setProcessing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [domains, setDomains] = useState<string[]>(STATIC_DOMAINS);

  useEffect(() => {
    const fetchInternship = async () => {
      try {
        const res = await apiService.request(`/admin/internships/${id}`);
        if (res.error) throw new Error(res.error);
        setForm(res.data as Internship);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch internship",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchInternship();
  }, [id]);

  useEffect(() => {
    apiService.request("/domains").then((res) => {
      if (!res.error && Array.isArray(res.data))
        setDomains(res.data.map((d: { name: string }) => d.name));
    });
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleArrayChange = (field: string, idx: number, value: string) => {
    setForm({
      ...form,
      [field]: (form[field as keyof typeof form] as string[]).map(
        (item: string, i: number) => (i === idx ? value : item),
      ),
    });
  };

  const handleAddArrayItem = (field: string) => {
    setForm({
      ...form,
      [field]: [...(form[field as keyof typeof form] as string[]), ""],
    });
  };

  const handleRemoveArrayItem = (field: string, idx: number) => {
    setForm({
      ...form,
      [field]: (form[field as keyof typeof form] as string[]).filter(
        (_, i) => i !== idx,
      ),
    });
  };

  const handleCurriculumChange = (idx: number, key: string, value: string) => {
    setForm({
      ...form,
      curriculum: form.curriculum.map((item, i) =>
        i === idx ? { ...item, [key]: value } : item,
      ),
    });
  };

  const handleAddCurriculum = () => {
    setForm({
      ...form,
      curriculum: [...form.curriculum, { week: "", topic: "", details: "" }],
    });
  };

  const handleRemoveCurriculum = (idx: number) => {
    setForm({
      ...form,
      curriculum: form.curriculum.filter((_, i) => i !== idx),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setError("");
    setSuccess(false);
    try {
      const res = await apiService.request(`/admin/internships/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.error) throw new Error(res.error);
      setSuccess(true);
      setTimeout(() => router.push("/admin/dashboard/internships"), 1500);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Unknown error");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="Edit Internship">
        <div className="flex justify-center items-center h-64">
          <div className="text-gray-500">Loading internship...</div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-700">Edit Internship</h1>
        </div>

        {/* Main Form Card */}
        <div className="card bg-white shadow-xl">
          <div className="card-body">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label mb-1">
                    <span className="label-text font-semibold text-zinc-700">
                      Title *
                    </span>
                  </label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter internship title"
                    className="input input-bordered w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label mb-1">
                    <span className="label-text font-semibold text-zinc-700">
                      Name *
                    </span>
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. UI/UX design"
                    className="input input-bordered w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label mb-1">
                    <span className="label-text font-semibold text-zinc-700">
                      Path *
                    </span>
                  </label>
                  <input
                    name="path"
                    value={form.path}
                    onChange={handleChange}
                    placeholder="e.g. /internships/designing"
                    className="input input-bordered w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label mb-1">
                    <span className="label-text font-semibold text-zinc-700">
                      Icon
                    </span>
                  </label>
                  <input
                    name="icon"
                    value={form.icon}
                    onChange={handleChange}
                    placeholder="e.g. ServerCog"
                    className="input input-bordered w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label mb-1">
                  <span className="label-text font-semibold text-zinc-700">
                    Subtitle
                  </span>
                </label>
                <input
                  name="subtitle"
                  value={form.subtitle}
                  onChange={handleChange}
                  placeholder="Brief subtitle for the internship"
                  className="input input-bordered w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                />
              </div>

              {/* Styling */}
              <div className="divider">
                <span className="text-zinc-700/70">Styling</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="form-control">
                  <label className="label mb-1">
                    <span className="label-text font-semibold text-zinc-700">
                      Gradient
                    </span>
                  </label>
                  <input
                    name="gradient"
                    value={form.gradient}
                    onChange={handleChange}
                    placeholder="e.g. from-teal-500 to-cyan-500"
                    className="input input-bordered w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                  />
                </div>

                <div className="form-control">
                  <label className="label mb-1">
                    <span className="label-text font-semibold text-zinc-700">
                      Background Gradient
                    </span>
                  </label>
                  <input
                    name="bgGradient"
                    value={form.bgGradient}
                    onChange={handleChange}
                    placeholder="e.g. from-teal-50 to-cyan-50"
                    className="input input-bordered w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                  />
                </div>

                <div className="form-control">
                  <label className="label mb-1">
                    <span className="label-text font-semibold text-zinc-700">
                      Hover Gradient
                    </span>
                  </label>
                  <input
                    name="hoverGradient"
                    value={form.hoverGradient}
                    onChange={handleChange}
                    placeholder="e.g. from-teal-100 to-cyan-100"
                    className="input input-bordered w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                  />
                </div>
              </div>

              {/* Description and Details */}
              <div className="divider">
                <span className="text-zinc-700/70">Details</span>
              </div>

              <div className="form-control">
                <label className="label mb-1">
                  <span className="label-text font-semibold text-zinc-700">
                    Description *
                  </span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Detailed description of the internship"
                  className="textarea textarea-bordered h-24 w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label mb-1">
                    <span className="label-text font-semibold text-zinc-700">
                      Duration *
                    </span>
                  </label>
                  <input
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    placeholder="e.g. 6 / 8 / 12 weeks"
                    className="input input-bordered w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                    required
                  />
                </div>

                <div className="form-control">
                  <label className="label mb-1">
                    <span className="label-text font-semibold text-zinc-700">
                      Price Range *
                    </span>
                  </label>
                  <input
                    name="priceRange"
                    value={form.priceRange}
                    onChange={handleChange}
                    placeholder="e.g. ₹499–₹1499"
                    className="input input-bordered w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                    required
                  />
                </div>
              </div>

              {/* Domain */}
              <div className="form-control">
                <label className="label mb-1">
                  <span className="label-text font-semibold text-zinc-700">
                    Domain *
                  </span>
                </label>
                <select
                  name="domain"
                  value={form.domain || ""}
                  onChange={handleChange}
                  className="select select-bordered w-full bg-gray-100 text-zinc-700"
                  required
                >
                  <option value="">Select Domain</option>
                  {domains.map((d: string) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dynamic Arrays */}
              {[
                "targetAudience",
                "stacks",
                "tools",
                "outcomes",
                "perks",
                "requirements",
              ].map((field) => (
                <div key={field} className="form-control">
                  <label className="label mb-1">
                    <span className="label-text font-semibold text-zinc-700 capitalize">
                      {field.replace(/([A-Z])/g, " $1")}
                    </span>
                  </label>
                  <div className="space-y-2">
                    {(form[field as keyof typeof form] as string[]).map(
                      (item: string, idx: number) => (
                        <div key={idx} className="flex gap-2">
                          <input
                            value={item}
                            onChange={(e) =>
                              handleArrayChange(field, idx, e.target.value)
                            }
                            className="input input-bordered flex-1 w-full bg-gray-100 text-zinc-700 placeholder:text-zinc-700/70"
                            placeholder={`Enter ${field.replace(/([A-Z])/g, " $1").toLowerCase()}`}
                            required
                          />
                          {(form[field as keyof typeof form] as string[])
                            .length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveArrayItem(field, idx)}
                              className="btn btn-error btn-outline"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      ),
                    )}
                    <button
                      type="button"
                      onClick={() => handleAddArrayItem(field)}
                      className="btn btn-primary btn-outline btn-sm"
                    >
                      Add {field.replace(/([A-Z])/g, " $1")}
                    </button>
                  </div>
                </div>
              ))}

              {/* Curriculum */}
              <div className="form-control">
                <label className="label mb-1">
                  <span className="label-text font-semibold text-zinc-700">
                    Curriculum
                  </span>
                </label>
                <div className="space-y-4">
                  {form.curriculum.map((item, idx) => (
                    <div key={idx} className="card bg-gray-100 p-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        <input
                          value={item.week}
                          onChange={(e) =>
                            handleCurriculumChange(idx, "week", e.target.value)
                          }
                          placeholder="Week"
                          className="input input-bordered input-sm w-full bg-white text-zinc-700 placeholder:text-zinc-700/70"
                          required
                        />
                        <input
                          value={item.topic}
                          onChange={(e) =>
                            handleCurriculumChange(idx, "topic", e.target.value)
                          }
                          placeholder="Topic"
                          className="input input-bordered input-sm w-full bg-white text-zinc-700 placeholder:text-zinc-700/70"
                          required
                        />
                        <input
                          value={item.details}
                          onChange={(e) =>
                            handleCurriculumChange(
                              idx,
                              "details",
                              e.target.value,
                            )
                          }
                          placeholder="Details"
                          className="input input-bordered input-sm w-full bg-white text-zinc-700 placeholder:text-zinc-700/70"
                          required
                        />
                      </div>
                      {form.curriculum.length > 1 && (
                        <div className="mt-2">
                          <button
                            type="button"
                            onClick={() => handleRemoveCurriculum(idx)}
                            className="btn btn-error btn-outline btn-sm"
                          >
                            Remove Curriculum
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={handleAddCurriculum}
                    className="btn btn-primary btn-outline btn-sm"
                  >
                    Add Curriculum
                  </button>
                </div>
              </div>

              {/* Error and Success Messages */}
              {error && (
                <div className="alert alert-error">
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
                  <span className="text-zinc-700">{error}</span>
                </div>
              )}

              {success && (
                <div className="alert alert-success">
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
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-zinc-700">
                    Internship created successfully!
                  </span>
                </div>
              )}

              {/* Submit Button */}
              <div className="form-control">
                <button
                  type="submit"
                  disabled={processing}
                  className="btn btn-primary btn-lg"
                >
                  {processing ? (
                    <>
                      <span className="loading loading-spinner"></span>
                      <span className="text-white">Creating...</span>
                    </>
                  ) : (
                    <span className="text-white">Create Internship</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
