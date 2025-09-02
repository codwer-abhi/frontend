"use client";
import { useEffect, useState } from "react";
import { apiService } from "@/lib/api";
import { DOMAINS as STATIC_DOMAINS } from "@/types/domains";

const CLOUDINARY_CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

export default function InternshipApplyPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    domain: "",
    resumeUrl: "",
  });
  const [domains, setDomains] = useState<string[]>(STATIC_DOMAINS);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [resumeUploading, setResumeUploading] = useState(false);
  const [resumePreview, setResumePreview] = useState<string | null>(null);

  useEffect(() => {
    apiService.request("/domains").then(res => {
      if (!res.error && Array.isArray(res.data)) setDomains(res.data.map((d: { name: string }) => d.name));
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleResumeChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setResumeUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET || "");
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.secure_url) {
        setForm(f => ({ ...f, resumeUrl: data.secure_url }));
        setResumePreview(data.secure_url);
      } else {
        setError("Failed to upload resume. Try again.");
      }
    } catch {
      setError("Failed to upload resume. Try again.");
    } finally {
      setResumeUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    try {
      const res = await apiService.request("/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.error) throw new Error(res.error);
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", domain: "", resumeUrl: "" });
      setResumePreview(null);
    } catch (err: unknown) {
      setError((err instanceof Error ? err.message : 'Failed to submit application') || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded shadow mt-8">
      <h1 className="text-2xl font-bold mb-4 text-center">Apply for Internship</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full border px-3 py-2 rounded"
          required
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full border px-3 py-2 rounded"
          required
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          className="w-full border px-3 py-2 rounded"
          required
        />
        <select
          name="domain"
          value={form.domain}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        >
          <option value="">Select Domain</option>
          {domains.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <div>
          <label className="block text-sm font-medium mb-1">Upload Resume (PDF, DOC, etc.)</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.txt,.rtf,.odt,.jpg,.jpeg,.png"
            onChange={handleResumeChange}
            className="w-full border px-3 py-2 rounded"
            disabled={resumeUploading}
          />
          {resumeUploading && <div className="text-blue-600 text-xs mt-1">Uploading resume...</div>}
          {resumePreview && resumePreview.startsWith('http') && (
            <a href={resumePreview} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline block mt-1">View Uploaded Resume</a>
          )}
        </div>
        {error && <div className="text-red-500">{error}</div>}
        {success && <div className="text-green-600">Application submitted successfully!</div>}
        <div className="flex gap-2 justify-end">
          <button type="submit" disabled={loading || resumeUploading} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
            {loading ? 'Submitting...' : 'Apply'}
          </button>
        </div>
      </form>
    </div>
  );
} 