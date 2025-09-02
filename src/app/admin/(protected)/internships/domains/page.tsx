"use client";
import { useEffect, useState, useCallback } from "react";
import { apiService } from "@/lib/api";
import { DOMAINS as STATIC_DOMAINS } from "@/types/domains";

interface Domain {
  _id?: string;
  name: string;
  slug: string;
}

export default function DomainsAdminPage() {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Domain | null>(null);
  const [form, setForm] = useState<Domain>({ name: "", slug: "" });

  const fetchDomains = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await apiService.request("/domains");
      if (!res.error && Array.isArray(res.data)) setDomains(res.data);
      else setDomains(STATIC_DOMAINS.map((name) => ({ name, slug: slugify(name) })));
    } catch {
      setDomains(STATIC_DOMAINS.map((name) => ({ name, slug: slugify(name) })));
      setError("Failed to fetch domains from backend. Using static list.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDomains();
  }, [fetchDomains]);

  const slugify = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

  const handleAdd = () => {
    setEditing(null);
    setForm({ name: "", slug: "" });
    setShowModal(true);
  };
  const handleEdit = (domain: Domain) => {
    setEditing(domain);
    setForm(domain);
    setShowModal(true);
  };
  const handleDelete = async (id?: string) => {
    if (!id || !confirm("Delete this domain?")) return;
    setLoading(true);
    await apiService.request(`/domains/${id}`, { method: "DELETE" });
    fetchDomains();
  };
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value, slug: name === "name" ? slugify(value) : f.slug }));
  };
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (editing && editing._id) {
      await apiService.request(`/domains/${editing._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await apiService.request("/domains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setShowModal(false);
    fetchDomains();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manage Internship Domains</h1>
      <button className="mb-4 bg-blue-600 text-white px-4 py-2 rounded" onClick={handleAdd}>Add Domain</button>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <table className="min-w-full bg-white border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Slug</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {domains.map((domain) => (
            <tr key={domain._id || domain.slug}>
              <td className="border px-4 py-2">{domain.name}</td>
              <td className="border px-4 py-2">{domain.slug}</td>
              <td className="border px-4 py-2">
                <button className="text-blue-600 mr-2" onClick={() => handleEdit(domain)}>Edit</button>
                {domain._id && <button className="text-red-600" onClick={() => handleDelete(domain._id)}>Delete</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">{editing ? "Edit Domain" : "Add Domain"}</h2>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <input
                name="name"
                value={form.name}
                onChange={handleFormChange}
                placeholder="Domain Name (e.g. Web Development)"
                className="border p-2 w-full"
                required
              />
              <input
                name="slug"
                value={form.slug}
                onChange={handleFormChange}
                placeholder="Slug (auto-generated)"
                className="border p-2 w-full"
                required
                readOnly
              />
              <div className="flex gap-2 justify-end">
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">{editing ? "Update" : "Add"}</button>
                <button type="button" className="bg-gray-300 px-4 py-2 rounded" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {loading && <div>Loading...</div>}
    </div>
  );
} 