"use client";
import React, { useEffect, useState } from "react";
import { apiService } from '@/lib/api';

interface Result {
  _id: string;
  testId: string;
  user: string;
  score: number;
  timeTaken: number;
  submittedAt?: string;
}
interface Test { _id: string; title: string; }

const CITResultsPage = () => {
  const [tests, setTests] = useState<Test[]>([]);
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [error] = useState<string>("");

  useEffect(() => {
    apiService.request('/cit/tests').then(res => {
      if (!res.error && Array.isArray(res.data)) setTests(res.data);
      else setTests([]);
    });
  }, []);

  useEffect(() => {
    if (!selectedTest) return;
    setLoading(true);
    apiService.request(`/cittestresults?testId=${selectedTest._id}`)
      .then(res => {
        if (!res.error && Array.isArray(res.data)) setResults(res.data);
        else setResults([]);
      })
      .catch(() => setResults([]))
      .finally(() => setLoading(false));
  }, [selectedTest]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">CIT Results</h1>
      {!selectedTest ? (
        <div>
          <h2 className="text-lg font-semibold mb-2">Select a Test</h2>
          <ul>
            {tests.map(test => (
              <li key={test._id}>
                <button className="text-blue-600 underline" onClick={() => setSelectedTest(test)}>{test.title}</button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div>
          <button className="mb-4 text-blue-600" onClick={() => setSelectedTest(null)}>&larr; Back to Tests</button>
          <h2 className="text-xl font-semibold mb-2">Results for {selectedTest.title}</h2>
          <table className="min-w-full bg-white border">
            <thead>
              <tr>
                <th className="border px-4 py-2">User</th>
                <th className="border px-4 py-2">Score</th>
                <th className="border px-4 py-2">Time Taken (s)</th>
                <th className="border px-4 py-2">Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {results.map(r => (
                <tr key={r._id}>
                  <td className="border px-4 py-2">{r.user}</td>
                  <td className="border px-4 py-2">{r.score}</td>
                  <td className="border px-4 py-2">{r.timeTaken}</td>
                  <td className="border px-4 py-2">{r.submittedAt ? new Date(r.submittedAt).toLocaleString() : 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}
    </div>
  );
};

export default CITResultsPage; 