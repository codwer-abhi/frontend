"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { apiService } from '@/lib/api';
import Image from 'next/image';

const defaultForm = {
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

export default function EditInstructorPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [form, setForm] = useState({ ...defaultForm });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const categories = ['general', 'technology', 'business', 'design', 'science'];

  useEffect(() => {
    const fetchInstructor = async () => {
      setLoading(true);
      const res = await apiService.getInstructorById(id);
      if (!res.error && res.data) {
        const data = res.data as Partial<typeof defaultForm>;
        setForm({
          ...defaultForm,
          ...data,
          specialties: Array.isArray(data.specialties) && data.specialties.length ? data.specialties : [""],
          achievements: Array.isArray(data.achievements) && data.achievements.length ? data.achievements : [""],
          courseHighlights: Array.isArray(data.courseHighlights) && data.courseHighlights.length ? data.courseHighlights : [""],
          social: data.social || { linkedin: "", twitter: "" },
        });
      } else {
        setError(res.error || "Failed to fetch instructor");
      }
      setLoading(false);
    };
    if (id) fetchInstructor();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  type ArrayField = 'specialties' | 'achievements' | 'courseHighlights';

  const handleArrayChange = (field: ArrayField, idx: number, value: string) => {
    setForm({
      ...form,
      [field]: (form[field] as string[]).map((item, i) => (i === idx ? value : item)),
    });
  };
  const handleAddArrayItem = (field: ArrayField) => {
    setForm({ ...form, [field]: [...(form[field] as string[]), ""] });
  };
  const handleRemoveArrayItem = (field: ArrayField, idx: number) => {
    setForm({ ...form, [field]: (form[field] as string[]).filter((_, i) => i !== idx) });
  };
  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, social: { ...form.social, [e.target.name]: e.target.value } });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);
    // Clean up empty array items
    const payload = {
      ...form,
      specialties: form.specialties.filter((s: string) => s.trim()),
      achievements: form.achievements.filter((a: string) => a.trim()),
      courseHighlights: form.courseHighlights.filter((c: string) => c.trim()),
    };
    const res = await apiService.updateInstructor(id, payload);
    if (!res.error) {
      setSuccess(true);
      setTimeout(() => router.push("/admin/(protected)/instructors"), 1200);
    } else {
      setError(res.error || "Failed to update instructor");
    }
    setLoading(false);
  };

  if (loading) return <div className="flex justify-center items-center h-64">Loading...</div>;

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow mt-8">
      <h2 className="text-xl font-bold mb-4">Edit Instructor</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="border p-2 w-full" required />
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="border p-2 w-full" />
        <input name="avatar" value={form.avatar} onChange={handleChange} placeholder="Avatar URL" className="border p-2 w-full" />
        {form.avatar && (
          <Image src={form.avatar} alt="Avatar Preview" width={64} height={64} className="w-16 h-16 rounded-full mx-auto mb-2 object-cover" />
        )}
        <input name="rating" type="number" step="0.1" value={form.rating} onChange={handleChange} placeholder="Rating" className="border p-2 w-full" />
        <input name="students" type="number" value={form.students} onChange={handleChange} placeholder="Students" className="border p-2 w-full" />
        <input name="courses" type="number" value={form.courses} onChange={handleChange} placeholder="Courses" className="border p-2 w-full" />
        <input name="experience" value={form.experience} onChange={handleChange} placeholder="Experience" className="border p-2 w-full" />
        <select name="category" value={form.category} onChange={handleSelectChange} className="border p-2 w-full">
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
          ))}
        </select>
        <input name="location" value={form.location} onChange={handleChange} placeholder="Location" className="border p-2 w-full" />
        <textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Bio" className="border p-2 w-full" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="border p-2 w-full" type="email" required />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="border p-2 w-full" type="tel" pattern="[0-9+\-() ]{7,}" />
        {/* Social */}
        <input name="linkedin" value={form.social.linkedin} onChange={handleSocialChange} placeholder="LinkedIn" className="border p-2 w-full" />
        <input name="twitter" value={form.social.twitter} onChange={handleSocialChange} placeholder="Twitter" className="border p-2 w-full" />
        {/* Arrays */}
        <div>
          <label className="block font-semibold mb-1">Specialties</label>
          {form.specialties.map((item, idx) => (
            <div key={idx} className="flex gap-2 mb-1">
              <input value={item} onChange={e => handleArrayChange('specialties', idx, e.target.value)} className="w-full border px-3 py-2 rounded" />
              {form.specialties.length > 1 && (
                <button type="button" onClick={() => handleRemoveArrayItem('specialties', idx)} className="text-red-600">Remove</button>
              )}
            </div>
          ))}
          <button type="button" onClick={() => handleAddArrayItem('specialties')} className="text-blue-600">Add Specialty</button>
        </div>
        <div>
          <label className="block font-semibold mb-1">Achievements</label>
          {form.achievements.map((item, idx) => (
            <div key={idx} className="flex gap-2 mb-1">
              <input value={item} onChange={e => handleArrayChange('achievements', idx, e.target.value)} className="w-full border px-3 py-2 rounded" />
              {form.achievements.length > 1 && (
                <button type="button" onClick={() => handleRemoveArrayItem('achievements', idx)} className="text-red-600">Remove</button>
              )}
            </div>
          ))}
          <button type="button" onClick={() => handleAddArrayItem('achievements')} className="text-blue-600">Add Achievement</button>
        </div>
        <div>
          <label className="block font-semibold mb-1">Course Highlights</label>
          {form.courseHighlights.map((item, idx) => (
            <div key={idx} className="flex gap-2 mb-1">
              <input value={item} onChange={e => handleArrayChange('courseHighlights', idx, e.target.value)} className="w-full border px-3 py-2 rounded" />
              {form.courseHighlights.length > 1 && (
                <button type="button" onClick={() => handleRemoveArrayItem('courseHighlights', idx)} className="text-red-600">Remove</button>
              )}
            </div>
          ))}
          <button type="button" onClick={() => handleAddArrayItem('courseHighlights')} className="text-blue-600">Add Highlight</button>
        </div>
        <div className="flex gap-2">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? "Updating..." : "Update Instructor"}</button>
          <button type="button" className="bg-gray-300 px-4 py-2 rounded" onClick={() => router.push("/admin/(protected)/instructors")}>Cancel</button>
        </div>
        {error && <div className="text-red-600">{error}</div>}
        {success && <div className="text-green-600">Instructor updated successfully!</div>}
      </form>
    </div>
  );
} 