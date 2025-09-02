'use client';
import AdminLayout from '@/components/AdminLayout';
import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';

interface CITQuestion {
  _id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  points: number;
}

export default function CITQuestionsPage() {
  const params = useParams();
  const testId = params?.id as string;
  const [questions, setQuestions] = useState<CITQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editQuestion, setEditQuestion] = useState<CITQuestion | null>(null);
  const [form, setForm] = useState({
    text: '',
    options: ['', '', '', ''],
    correctAnswer: 0
  });
  const [processing, setProcessing] = useState(false);

  const fetchQuestions = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`http://localhost:5000/api/cit/admin/tests/${testId}/questions`, {
        credentials: 'include',
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Failed to fetch questions');
      setQuestions(data.questions);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Unknown error');
    } finally {
      setLoading(false);
    }
  }, [testId]);

  useEffect(() => {
    if (testId) fetchQuestions();
  }, [testId, fetchQuestions]);

  const openAddModal = () => {
    setEditQuestion(null);
    setForm({ text: '', options: ['', '', '', ''], correctAnswer: 0 });
    setShowModal(true);
  };

  const openEditModal = (q: CITQuestion) => {
    setEditQuestion(q);
    setForm({
      text: q.text,
      options: q.options.slice(),
      correctAnswer: q.correctAnswer
    });
    setShowModal(true);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOptionChange = (idx: number, value: string) => {
    setForm({ ...form, options: form.options.map((opt, i) => (i === idx ? value : opt)) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    try {
      const method = editQuestion ? 'PUT' : 'POST';
      const url = editQuestion
        ? `http://localhost:5000/api/cit/admin/tests/${testId}/questions/${editQuestion._id}`
        : `http://localhost:5000/api/cit/admin/tests/${testId}/questions`;
      const body = {
        ...form,
        options: form.options.map(opt => opt.trim()).filter(Boolean),
        correctAnswer: Number(form.correctAnswer)
      };
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Failed to save question');
      setShowModal(false);
      fetchQuestions();
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Unknown error');
    } finally {
      setProcessing(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    setProcessing(true);
    try {
      const res = await fetch(`http://localhost:5000/api/cit/admin/tests/${testId}/questions/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to delete question');
      fetchQuestions();
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Unknown error');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <AdminLayout title="Manage CIT Questions">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">CIT Questions</h2>
        <button onClick={openAddModal} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Add Question</button>
      </div>
      <div className="bg-white p-6 rounded shadow">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : questions.length === 0 ? (
          <p className="text-gray-500">No questions found.</p>
        ) : (
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b">Question</th>
                <th className="py-2 px-4 border-b">Options</th>
                <th className="py-2 px-4 border-b">Correct</th>
                <th className="py-2 px-4 border-b">Points</th>
                <th className="py-2 px-4 border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((q) => (
                <tr key={q._id}>
                  <td className="py-2 px-4 border-b">{q.text}</td>
                  <td className="py-2 px-4 border-b">
                    <ul className="list-disc pl-4">
                      {q.options.map((opt, i) => (
                        <li key={i}>{opt}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="py-2 px-4 border-b">{q.options[q.correctAnswer]}</td>
                  <td className="py-2 px-4 border-b">{q.points}</td>
                  <td className="py-2 px-4 border-b flex gap-2">
                    <button onClick={() => openEditModal(q)} className="text-blue-600 hover:underline">Edit</button>
                    <button onClick={() => handleDelete(q._id)} className="text-red-600 hover:underline">Delete</button>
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
            <h3 className="text-lg font-bold mb-4">{editQuestion ? 'Edit Question' : 'Add Question'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <textarea name="text" value={form.text} onChange={handleFormChange} placeholder="Question text" className="w-full border px-3 py-2 rounded" required />
              <div className="grid grid-cols-2 gap-2">
                {form.options.map((opt, idx) => (
                  <input
                    key={idx}
                    value={opt}
                    onChange={e => handleOptionChange(idx, e.target.value)}
                    placeholder={`Option ${idx + 1}`}
                    className="border px-3 py-2 rounded"
                    required
                  />
                ))}
              </div>
              <div className="flex gap-2 items-center">
                <label>Correct Answer:</label>
                <select name="correctAnswer" value={form.correctAnswer} onChange={handleFormChange} className="border px-2 py-1 rounded">
                  {form.options.map((opt, idx) => (
                    <option key={idx} value={idx}>{`Option ${idx + 1}`}</option>
                  ))}
                </select>
              </div>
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