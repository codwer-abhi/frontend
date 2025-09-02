'use client';
import AdminLayout from '@/components/AdminLayout';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface CITTest {
  id: string;
  title: string;
  description: string;
  startDate: string;
  duration: string;
  maxParticipants: number;
  registeredParticipants: number;
  status: string;
  category: string;
  difficulty: string;
  instructions: string[];
  topics: string[];
}

export default function CITTestsPage() {
  const [tests, setTests] = useState<CITTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editTest, setEditTest] = useState<CITTest | null>(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    startDate: '',
    duration: '1 hour',
    maxParticipants: 10,
    status: 'upcoming',
    category: 'Web Development',
    difficulty: 'Beginner',
    instructions: '',
    topics: '',
  });
  const [processing, setProcessing] = useState(false);
  const router = useRouter();

  const fetchTests = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/cit/tests', {
        credentials: 'include',
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Failed to fetch tests');
      setTests(data.tests);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  const openAddModal = () => {
    setEditTest(null);
    setForm({
      title: '',
      description: '',
      startDate: '',
      duration: '1 hour',
      maxParticipants: 10,
      status: 'upcoming',
      category: 'Web Development',
      difficulty: 'Beginner',
      instructions: '',
      topics: '',
    });
    setShowModal(true);
  };

  const openEditModal = (test: CITTest) => {
    setEditTest(test);
    setForm({
      title: test.title,
      description: test.description,
      startDate: test.startDate?.slice(0, 16) || '',
      duration: test.duration,
      maxParticipants: test.maxParticipants,
      status: test.status,
      category: test.category,
      difficulty: test.difficulty,
      instructions: test.instructions?.join('\n') || '',
      topics: test.topics?.join(', ') || '',
    });
    setShowModal(true);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    try {
      const method = editTest ? 'PUT' : 'POST';
      const url = editTest
        ? `http://localhost:5000/api/cit/admin/tests/${editTest.id}`
        : 'http://localhost:5000/api/cit/admin/tests';
      const body = {
        ...form,
        instructions: form.instructions.split('\n').map(i => i.trim()).filter(Boolean),
        topics: form.topics.split(',').map(t => t.trim()).filter(Boolean),
      };
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Failed to save test');
      setShowModal(false);
      fetchTests();
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Unknown error');
    } finally {
      setProcessing(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this test?')) return;
    setProcessing(true);
    try {
      const res = await fetch(`http://localhost:5000/api/cit/admin/tests/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to delete test');
      fetchTests();
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Unknown error');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <AdminLayout title="Manage CIT Tests">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">CIT Tests</h2>
        <button onClick={openAddModal} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Add Test</button>
      </div>
      <div className="bg-white p-6 rounded shadow">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : tests.length === 0 ? (
          <p className="text-gray-500">No CIT tests found.</p>
        ) : (
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b">Title</th>
                <th className="py-2 px-4 border-b">Category</th>
                <th className="py-2 px-4 border-b">Difficulty</th>
                <th className="py-2 px-4 border-b">Start Date</th>
                <th className="py-2 px-4 border-b">Status</th>
                <th className="py-2 px-4 border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tests.map((test) => (
                <tr key={test.id}>
                  <td className="py-2 px-4 border-b">{test.title}</td>
                  <td className="py-2 px-4 border-b">{test.category}</td>
                  <td className="py-2 px-4 border-b">{test.difficulty}</td>
                  <td className="py-2 px-4 border-b">{new Date(test.startDate).toLocaleString()}</td>
                  <td className="py-2 px-4 border-b">{test.status}</td>
                  <td className="py-2 px-4 border-b flex gap-2">
                    <button onClick={() => openEditModal(test)} className="text-blue-600 hover:underline">Edit</button>
                    <button onClick={() => handleDelete(test.id)} className="text-red-600 hover:underline">Delete</button>
                    <button onClick={() => router.push(`/admin/cit-tests/${test.id}/questions`)} className="text-green-600 hover:underline">Questions</button>
                    <button onClick={() => router.push(`/admin/cit-tests/${test.id}/results`)} className="text-purple-600 hover:underline">Results</button>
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
          <div className="bg-white p-6 rounded shadow w-full max-w-lg">
            <h3 className="text-lg font-bold mb-4">{editTest ? 'Edit CIT Test' : 'Add CIT Test'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input name="title" value={form.title} onChange={handleFormChange} placeholder="Title" className="w-full border px-3 py-2 rounded" required />
              <textarea name="description" value={form.description} onChange={handleFormChange} placeholder="Description" className="w-full border px-3 py-2 rounded" required />
              <input name="startDate" value={form.startDate} onChange={handleFormChange} type="datetime-local" className="w-full border px-3 py-2 rounded" required />
              <select name="duration" value={form.duration} onChange={handleFormChange} className="w-full border px-3 py-2 rounded">
                <option>30 minutes</option>
                <option>1 hour</option>
                <option>1.5 hours</option>
                <option>2 hours</option>
                <option>3 hours</option>
              </select>
              <input name="maxParticipants" value={form.maxParticipants} onChange={handleFormChange} type="number" min={1} className="w-full border px-3 py-2 rounded" required />
              <select name="status" value={form.status} onChange={handleFormChange} className="w-full border px-3 py-2 rounded">
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </select>
              <select name="category" value={form.category} onChange={handleFormChange} className="w-full border px-3 py-2 rounded">
                <option>Web Development</option>
                <option>Mobile Development</option>
                <option>Data Science</option>
                <option>AI/ML</option>
                <option>Cybersecurity</option>
                <option>DevOps</option>
                <option>Digital Marketing</option>
                <option>UI/UX Design</option>
                <option>Blockchain</option>
                <option>Cloud Computing</option>
              </select>
              <select name="difficulty" value={form.difficulty} onChange={handleFormChange} className="w-full border px-3 py-2 rounded">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
              <textarea name="instructions" value={form.instructions} onChange={handleFormChange} placeholder="Instructions (one per line)" className="w-full border px-3 py-2 rounded" />
              <input name="topics" value={form.topics} onChange={handleFormChange} placeholder="Topics (comma separated)" className="w-full border px-3 py-2 rounded" />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded bg-gray-200">Cancel</button>
                <button type="submit" disabled={processing} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition">{processing ? 'Saving...' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
} 