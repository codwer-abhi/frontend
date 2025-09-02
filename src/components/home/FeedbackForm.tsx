"use client";
import React, { useState } from "react";
import GlassCard from "../GlassCard";
import Image from "next/image";
import { DOMAINS as STATIC_DOMAINS } from "@/types/domains";
// import { apiService } from "@/lib/api";

interface FeedbackFormProps {
  onSuccess?: () => void;
}

const CLOUDINARY_CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET =
  process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    message: "",
    rating: 5,
    image: "",
    consent: false,
    domain: "", // Added domain field
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  // const [domains, setDomains] = useState<string[]>(STATIC_DOMAINS);

  // useEffect(() => {
  //   apiService.request("/domains").then((res) => {
  //     if (!res.error && Array.isArray(res.data))
  //       setDomains(res.data.map((d: { name: string }) => d.name));
  //   });
  // }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" && "checked" in e.target
          ? (e.target as HTMLInputElement).checked
          : value,
    }));
  };

  const handleStarClick = (star: number) => {
    setForm((prev) => ({ ...prev, rating: star }));
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageUploading(true);
    setError("");
    setImagePreview(URL.createObjectURL(file));
    const formData = new FormData();
    formData.append("file", file);
    if (CLOUDINARY_UPLOAD_PRESET) {
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
    } else {
      setError("Cloudinary upload preset is not configured.");
      setImageUploading(false);
      return;
    }
    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );
      const data = await res.json();
      if (!data.secure_url) throw new Error("Image upload failed");
      setForm((prev) => ({ ...prev, image: data.secure_url }));
    } catch (err: unknown) {
      let errorMsg = "Image upload failed";
      if (err instanceof Error) errorMsg = err.message;
      setError(errorMsg);
      setForm((prev) => ({ ...prev, image: "" }));
      setImagePreview(null);
    } finally {
      setImageUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    if (!form.consent) {
      setError("You must provide consent to use your data.");
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(
        "https://shikshartgamifiedlms.onrender.com/api/feedback",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit feedback");
      }
      setSuccess(true);
      setForm({
        name: "",
        message: "",
        rating: 5,
        image: "",
        consent: false,
        domain: "",
      });
      setImagePreview(null);
      if (onSuccess) onSuccess();
    } catch (err: unknown) {
      let errorMsg = "Failed to submit feedback";
      if (err instanceof Error) errorMsg = err.message;
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard className="max-w-7xl mx-auto p-6">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <h3 className="text-xl font-bold mb-2 text-center text-purple-700">
          Share Your Success Story
        </h3>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          placeholder="Your Name"
          required
        />
        {/* Domain Input */}
        <select
          name="domain"
          value={form.domain}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          required
        >
          <option value="">Select Your Domain</option>
          {STATIC_DOMAINS.map((d: string) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        {/* <input
        type="text"
        name="domain"
        value={form.domain}
        onChange={handleChange}
        className="w-full border px-3 py-2 rounded"
        placeholder="Your Domain"
        required
      /> */}

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Upload Image (optional)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border px-3 py-2 rounded"
            disabled={imageUploading}
          />
          {imageUploading && (
            <div className="text-blue-600 text-xs mt-1">Uploading image...</div>
          )}
          {imagePreview && imagePreview.startsWith("http") && (
            <Image src={imagePreview} alt="Preview" width={80} height={80} />
          )}
        </div>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded"
          placeholder="Your Story / Message"
          rows={3}
          required
        />
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">
            Your Rating:
          </span>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              type="button"
              key={star}
              onClick={() => handleStarClick(star)}
              className="focus:outline-none"
              aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill={form.rating >= star ? "#facc15" : "#e5e7eb"}
                viewBox="0 0 20 20"
                className="w-6 h-6"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
              </svg>
            </button>
          ))}
          <span className="ml-2 text-yellow-600 font-semibold">
            {form.rating}
          </span>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={handleChange}
            required
          />
          I consent to my feedback, name, and image being used on the website.
        </label>
        {error && <div className="text-red-500 text-sm">{error}</div>}
        {success && (
          <div className="text-green-600 text-sm">
            Thank you for your feedback!
          </div>
        )}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded font-semibold hover:from-purple-700 hover:to-blue-700 transition"
          disabled={loading || imageUploading}
        >
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </GlassCard>
  );
};

export default FeedbackForm;
