"use client";
import React, { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import { apiService } from '@/lib/api';

interface Application {
  _id: string;
  name: string;
  email: string;
  phone: string;
  domain: string;
}

type ApplicationsResponse = { applications: Application[] };
function isApplicationsResponse(data: unknown): data is ApplicationsResponse {
  return (
    typeof data === 'object' &&
    data !== null &&
    'applications' in data &&
    Array.isArray((data as ApplicationsResponse).applications)
  );
}

const InternshipApplicationsPage = () => {
  const [domains, setDomains] = useState<string[]>([]);
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingApp, setEditingApp] = useState<Application | null>(null);
  const [form, setForm] = useState<Partial<Application>>({});

  useEffect(() => {
    // Fetch unique domains from applications
    const fetchDomains = async () => {
      setLoading(true);
      try {
        const res = await apiService.request('/applications');
        if (!res.error && isApplicationsResponse(res.data)) {
          const uniqueDomains = Array.from(new Set(res.data.applications.map((a: Application) => a.domain))) as string[];
          setDomains(uniqueDomains);
        } else {
          setError("Failed to fetch domains");
        }
      } catch {
        setError("Failed to fetch domains");
      } finally {
        setLoading(false);
      }
    };
    fetchDomains();
  }, []);

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      try {
        const res = await apiService.request(selectedDomain ? `/applications?domain=${encodeURIComponent(selectedDomain)}` : '/applications');
        if (!res.error && Array.isArray(res.data)) setApplications(res.data);
        else setApplications([]);
      } catch {
        setApplications([]);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, [selectedDomain]);

  const handleAdd = () => {
    setEditingApp(null);
    setForm({ domain: selectedDomain || "" });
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
    const res = await apiService.request(`/applications/${id}`, { method: 'DELETE' });
    if (!res.error) setApplications(applications.filter(a => a._id !== id));
    else setError(res.error);
    setLoading(false);
  };
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const method = editingApp ? "PUT" : "POST";
    const url = editingApp ? `/api/applications/${editingApp._id}` : "/api/applications";
    const res = await apiService.request(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.error) {
      setShowModal(false);
      setForm({});
      setEditingApp(null);
      // Re-fetch applications by updating selectedDomain (triggers useEffect)
      setSelectedDomain(selectedDomain => selectedDomain);
    }
    setLoading(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Internship Applications</h1>
      {!selectedDomain ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {domains.map(domain => (
            <div
              key={domain}
              className="bg-white shadow rounded p-6 cursor-pointer hover:bg-blue-50"
              onClick={() => setSelectedDomain(domain)}
            >
              <h2 className="text-lg font-semibold">{domain}</h2>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <button className="mb-4 text-blue-600" onClick={() => setSelectedDomain(null)}>&larr; Back to Domains</button>
          <h2 className="text-xl font-semibold mb-2">Applications for {selectedDomain}</h2>
          {/* Add button */}
          {selectedDomain && (
            <button className="mb-4 bg-blue-600 text-white px-4 py-2 rounded" onClick={handleAdd}>Add Application</button>
          )}
          {/* Table of applications with CRUD actions */}
          <table className="min-w-full bg-white border">
            <thead>
              <tr>
                <th className="border px-4 py-2">Name</th>
                <th className="border px-4 py-2">Email</th>
                <th className="border px-4 py-2">Phone</th>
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
                    <button className="text-blue-600 mr-2" onClick={() => handleEdit(app)}>Edit</button>
                    <button className="text-red-600" onClick={() => handleDelete(app._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Add form for new application here */}
        </div>
      )}
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}
      <Modal open={showModal} onClose={() => setShowModal(false)}>
        <form onSubmit={handleFormSubmit} className="space-y-4 p-4">
          <input name="name" value={form.name || ""} onChange={handleFormChange} placeholder="Name" className="border p-2 w-full" required />
          <input name="email" value={form.email || ""} onChange={handleFormChange} placeholder="Email" className="border p-2 w-full" required />
          <input name="phone" value={form.phone || ""} onChange={handleFormChange} placeholder="Phone" className="border p-2 w-full" required />
          <input name="domain" value={form.domain || selectedDomain || ""} onChange={handleFormChange} placeholder="Domain" className="border p-2 w-full" required readOnly />
          <div className="flex gap-2">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{editingApp ? "Update" : "Add"}</button>
            <button type="button" className="bg-gray-300 px-4 py-2 rounded" onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default InternshipApplicationsPage;