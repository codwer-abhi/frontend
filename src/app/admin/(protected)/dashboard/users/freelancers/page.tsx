'use client'
import AdminLayout from '@/components/AdminLayout';
import { useEffect, useState } from 'react';

interface Freelancer {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

export default function FreelancersPage() {
  const [freelancers, setFreelancers] = useState<Freelancer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editFreelancer, setEditFreelancer] = useState<Freelancer | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const fetchFreelancers = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/admin/users?type=freelancer', {
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to fetch freelancers');
      const data = await res.json();
      setFreelancers(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFreelancers();
  }, []);

  const openAddModal = () => {
    setEditFreelancer(null);
    setForm({ name: '', email: '', phone: '', password: '' });
    setShowModal(true);
  };

  const openEditModal = (freelancer: Freelancer) => {
    setEditFreelancer(freelancer);
    setForm({ name: freelancer.name, email: freelancer.email, phone: freelancer.phone, password: '' });
    setShowModal(true);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    try {
      const method = editFreelancer ? 'PUT' : 'POST';
      const url = editFreelancer
        ? `http://localhost:5000/api/admin/users/${editFreelancer._id}`
        : 'http://localhost:5000/api/admin/users';
      const body = editFreelancer
        ? { type: 'freelancer', name: form.name, email: form.email, phone: form.phone }
        : { ...form, type: 'freelancer' };
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Failed to save freelancer');
      setShowModal(false);
      fetchFreelancers();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setProcessing(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setProcessing(true);
    try {
      const res = await fetch(`http://localhost:5000/api/admin/users/${deleteId}?type=freelancer`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to delete freelancer');
      setDeleteId(null);
      fetchFreelancers();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <AdminLayout title="Manage Freelancers">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">All Freelancers</h2>
        <button onClick={openAddModal} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Add Freelancer</button>
      </div>
      <div className="bg-white p-6 rounded shadow">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : freelancers.length === 0 ? (
          <p className="text-gray-500">No freelancers found.</p>
        ) : (
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b">Name</th>
                <th className="py-2 px-4 border-b">Email</th>
                <th className="py-2 px-4 border-b">Phone</th>
                <th className="py-2 px-4 border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {freelancers.map((freelancer) => (
                <tr key={freelancer._id}>
                  <td className="py-2 px-4 border-b">{freelancer.name}</td>
                  <td className="py-2 px-4 border-b">{freelancer.email}</td>
                  <td className="py-2 px-4 border-b">{freelancer.phone}</td>
                  <td className="py-2 px-4 border-b">
                    <button onClick={() => openEditModal(freelancer)} className="text-blue-600 hover:underline mr-2">Edit</button>
                    <button onClick={() => setDeleteId(freelancer._id)} className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {/* Modal for Add/Edit */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
          <div className="bg-white p-6 rounded shadow w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">{editFreelancer ? 'Edit Freelancer' : 'Add Freelancer'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input name="name" value={form.name} onChange={handleFormChange} placeholder="Name" className="w-full border px-3 py-2 rounded" required />
              <input name="email" value={form.email} onChange={handleFormChange} placeholder="Email" className="w-full border px-3 py-2 rounded" required type="email" />
              <input name="phone" value={form.phone} onChange={handleFormChange} placeholder="Phone" className="w-full border px-3 py-2 rounded" required />
              {!editFreelancer && (
                <input name="password" value={form.password} onChange={handleFormChange} placeholder="Password" className="w-full border px-3 py-2 rounded" required type="password" />
              )}
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded bg-gray-200">Cancel</button>
                <button type="submit" disabled={processing} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition">{processing ? 'Saving...' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Delete Confirmation */}
      {deleteId && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
          <div className="bg-white p-6 rounded shadow w-full max-w-sm">
            <h3 className="text-lg font-bold mb-4">Delete Freelancer?</h3>
            <p className="mb-4">Are you sure you want to delete this freelancer?</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setDeleteId(null)} className="px-4 py-2 rounded bg-gray-200">Cancel</button>
              <button onClick={handleDelete} disabled={processing} className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition">{processing ? 'Deleting...' : 'Delete'}</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
} 