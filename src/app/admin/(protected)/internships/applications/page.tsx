"use client";
import React, { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";

import { useRouter, useParams } from 'next/navigation';
import { apiService } from '@/lib/api';
import { DOMAINS as STATIC_DOMAINS } from '@/types/domains';

interface Application {
  _id: string;
  name: string;
  email: string;
  phone: string;
  domain: string;
  resumeUrl?: string;
  status?: string;
  appliedAt?: string;
}

const InternshipApplicationsPage = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingApp, setEditingApp] = useState<Application | null>(null);
  const [form, setForm] = useState<Partial<Application>>({ domain: slug });
  const [domains, setDomains] = useState<string[]>(STATIC_DOMAINS);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    apiService.request(`/admin/internships/${slug}/applications`).then(res => {
      if (!res.error && Array.isArray(res.data)) setApplications(res.data);
      else setApplications([]);
      setLoading(false);
    });
  }, [slug]);

  useEffect(() => {
    apiService.request('/domains').then(res => {
      if (!res.error && Array.isArray(res.data)) setDomains(res.data.map((d: { name: string }) => d.name));
    });
  }, []);

  const handleAdd = () => {
    setEditingApp(null);
    setForm({ domain: slug });
    setShowModal(true);
  };
  const handleEdit = (app: Application) => {
    setEditingApp(app);
    setForm(app);
    setShowModal(true);
  };
  const handleDelete = async (id: string) => {
    if (!confirm("Delete this application?")) return;
    setLoading(true);
    await apiService.request(`/admin/applications/${id}`, { method: "DELETE" });
    setApplications(applications.filter(a => a._id !== id));
    setLoading(false);
  };
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const method = editingApp ? "PUT" : "POST";
    const url = editingApp ? `/admin/applications/${editingApp._id}` : `/admin/internships/${slug}/applications`;
    const res = await apiService.request(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.error) {
      setShowModal(false);
      setForm({ domain: slug });
      setEditingApp(null);
      // Refresh applications
      const refreshed = await apiService.request(`/admin/internships/${slug}/applications`);
      setApplications(Array.isArray(refreshed.data) ? refreshed.data : []);
    } else {
      setError(res.error || "Failed to save application");
    }
    setLoading(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Internship Applications</h1>
      <button className="mb-4 bg-blue-600 text-white px-4 py-2 rounded" onClick={handleAdd}>Add Application</button>
      <table className="min-w-full bg-white border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Phone</th>
            <th className="border px-4 py-2">Resume</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Applied At</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map(app => (
            <tr key={app._id}>
              <td className="border px-4 py-2">{app.name}</td>
              <td className="border px-4 py-2">{app.email}</td>
              <td className="border px-4 py-2">{app.phone}</td>
              <td className="border px-4 py-2">
                {app.resumeUrl ? <a href={app.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Resume</a> : '-'}
              </td>
              <td className="border px-4 py-2">{app.status || '-'}</td>
              <td className="border px-4 py-2">{app.appliedAt ? new Date(app.appliedAt).toLocaleString() : '-'}</td>
              <td className="border px-4 py-2">
                <button className="text-blue-600 mr-2" onClick={() => handleEdit(app)}>Edit</button>
                <button className="text-red-600" onClick={() => handleDelete(app._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}
      <Modal open={showModal} onClose={() => setShowModal(false)}>
        <form onSubmit={handleFormSubmit} className="space-y-4 p-4 max-h-[80vh] overflow-y-auto">
          <input name="name" value={form.name || ""} onChange={handleFormChange} placeholder="Name" className="border p-2 w-full" required />
          <input name="email" value={form.email || ""} onChange={handleFormChange} placeholder="Email" className="border p-2 w-full" required />
          <input
            name="phone"
            value={form.phone || ""}
            onChange={handleFormChange}
            placeholder="Phone"
            className="border p-2 w-full"
            required
          />
          <input
            name="resumeUrl"
            value={form.resumeUrl || ""}
            onChange={handleFormChange}
            placeholder="Resume URL"
            className="border p-2 w-full"
          />
          <select
            name="status"
            value={form.status || "applied"}
            onChange={handleFormChange}
            className="border p-2 w-full"
          >
            <option value="applied">Applied</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
            <option value="completed">Completed</option>
          </select>
          <select
            name="domain"
            value={form.domain || slug}
            onChange={handleFormChange}
            className="border p-2 w-full"
            required
          >
            <option value="">Select Domain</option>
            {domains.map((d: string) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <div className="flex gap-2">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{editingApp ? "Update" : "Add"}</button>
            <button type="button" className="bg-gray-300 px-4 py-2 rounded" onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default InternshipApplicationsPage; 