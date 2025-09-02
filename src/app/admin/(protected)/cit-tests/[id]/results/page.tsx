'use client';
import AdminLayout from '@/components/AdminLayout';
import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';

interface CITResult {
  _id: string;
  userId: { _id: string; name: string; email: string } | string;
  score: number;
  totalQuestions: number;
  timeTaken: number;
  submittedAt: string;
}

export default function CITResultsPage() {
  const params = useParams();
  const testId = params?.id as string;
  const [results, setResults] = useState<CITResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [resultsDeclared, setResultsDeclared] = useState(false);
  const [declaring, setDeclaring] = useState(false);

  const fetchResults = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`http://localhost:5000/api/cit/tests/${testId}/results`, {
        credentials: 'include',
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Failed to fetch results');
      setResults(data.results);
      // Fetch test info to get resultsDeclared
      const testRes = await fetch(`http://localhost:5000/api/cit/tests/${testId}`, { credentials: 'include' });
      const testData = await testRes.json();
      setResultsDeclared(!!testData.test?.resultsDeclared);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Unknown error');
    } finally {
      setLoading(false);
    }
  }, [testId]);

  useEffect(() => {
    if (testId) fetchResults();
  }, [testId, fetchResults]);

  const handleDeclareResults = async () => {
    if (!window.confirm('Are you sure you want to declare results? This action cannot be undone.')) return;
    setDeclaring(true);
    setError('');
    try {
      const res = await fetch(`http://localhost:5000/api/cit/admin/tests/${testId}/declare-results`, {
        method: 'POST',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to declare results');
      setResultsDeclared(true);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Unknown error');
    } finally {
      setDeclaring(false);
    }
  };

  return (
    <AdminLayout title="CIT Test Results">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">CIT Test Results</h2>
        {!resultsDeclared ? (
          <button onClick={handleDeclareResults} disabled={declaring} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
            {declaring ? 'Declaring...' : 'Declare Results'}
          </button>
        ) : (
          <span className="text-green-700 font-semibold">Results Declared</span>
        )}
      </div>
      <div className="bg-white p-6 rounded shadow">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : results.length === 0 ? (
          <p className="text-gray-500">No results found.</p>
        ) : (
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b">User</th>
                <th className="py-2 px-4 border-b">Email</th>
                <th className="py-2 px-4 border-b">Score</th>
                <th className="py-2 px-4 border-b">Total Questions</th>
                <th className="py-2 px-4 border-b">Time Taken (min)</th>
                <th className="py-2 px-4 border-b">Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r._id}>
                  <td className="py-2 px-4 border-b">{typeof r.userId === 'object' ? r.userId.name : r.userId}</td>
                  <td className="py-2 px-4 border-b">{typeof r.userId === 'object' ? r.userId.email : ''}</td>
                  <td className="py-2 px-4 border-b">{r.score}</td>
                  <td className="py-2 px-4 border-b">{r.totalQuestions}</td>
                  <td className="py-2 px-4 border-b">{r.timeTaken}</td>
                  <td className="py-2 px-4 border-b">{new Date(r.submittedAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
} 