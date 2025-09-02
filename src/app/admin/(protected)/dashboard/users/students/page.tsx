'use client'
import AdminLayout from '@/components/AdminLayout';
import { useEffect, useState } from 'react';

interface Student {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const fetchStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/admin/users?type=student', {
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to fetch students');
      const data = await res.json();
      setStudents(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const openAddModal = () => {
    setEditStudent(null);
    setForm({ name: '', email: '', phone: '', password: '' });
    setShowModal(true);
  };

  const openEditModal = (student: Student) => {
    setEditStudent(student);
    setForm({ name: student.name, email: student.email, phone: student.phone, password: '' });
    setShowModal(true);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    try {
      const method = editStudent ? 'PUT' : 'POST';
      const url = editStudent
        ? `http://localhost:5000/api/admin/users/${editStudent._id}`
        : 'http://localhost:5000/api/admin/users';
      const body = editStudent
        ? { type: 'student', name: form.name, email: form.email, phone: form.phone }
        : { ...form, type: 'student' };
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Failed to save student');
      setShowModal(false);
      fetchStudents();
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
      const res = await fetch(`http://localhost:5000/api/admin/users/${deleteId}?type=student`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to delete student');
      setDeleteId(null);
      fetchStudents();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <AdminLayout title="Manage Students">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">All Students</h2>
        <button onClick={openAddModal} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Add Student</button>
      </div>
      <div className="bg-white p-6 rounded shadow">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : students.length === 0 ? (
          <p className="text-gray-500">No students found.</p>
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
              {students.map((student) => (
                <tr key={student._id}>
                  <td className="py-2 px-4 border-b">{student.name}</td>
                  <td className="py-2 px-4 border-b">{student.email}</td>
                  <td className="py-2 px-4 border-b">{student.phone}</td>
                  <td className="py-2 px-4 border-b">
                    <button onClick={() => openEditModal(student)} className="text-blue-600 hover:underline mr-2">Edit</button>
                    <button onClick={() => setDeleteId(student._id)} className="text-red-600 hover:underline">Delete</button>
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
            <h3 className="text-lg font-bold mb-4">{editStudent ? 'Edit Student' : 'Add Student'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input name="name" value={form.name} onChange={handleFormChange} placeholder="Name" className="w-full border px-3 py-2 rounded" required />
              <input name="email" value={form.email} onChange={handleFormChange} placeholder="Email" className="w-full border px-3 py-2 rounded" required type="email" />
              <input name="phone" value={form.phone} onChange={handleFormChange} placeholder="Phone" className="w-full border px-3 py-2 rounded" required />
              {!editStudent && (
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
            <h3 className="text-lg font-bold mb-4">Delete Student?</h3>
            <p className="mb-4">Are you sure you want to delete this student?</p>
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