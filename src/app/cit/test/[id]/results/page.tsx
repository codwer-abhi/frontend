"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiService } from "@/lib/api";

interface Result {
  _id: string;
  name: string;
  email: string;
  domain: string;
  score: number;
  status: string;
  completedAt: string;
}

export default function CITTestResultsPage() {
  const params = useParams();
  const testId = params.id as string;
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!testId) return;
    setLoading(true);
    apiService.request(`/cit/tests/${testId}/results`).then(res => {
      if (!res.error && Array.isArray(res.data)) setResults(res.data);
      else setError(res.error || "Failed to fetch results");
      setLoading(false);
    });
  }, [testId]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">CIT Test Results</h1>
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-500">{error}</div>}
      <table className="min-w-full bg-white border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">Domain</th>
            <th className="border px-4 py-2">Score</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Completed At</th>
          </tr>
        </thead>
        <tbody>
          {results.map(r => (
            <tr key={r._id}>
              <td className="border px-4 py-2">{r.name}</td>
              <td className="border px-4 py-2">{r.email}</td>
              <td className="border px-4 py-2">{r.domain}</td>
              <td className="border px-4 py-2">{r.score}</td>
              <td className="border px-4 py-2">{r.status}</td>
              <td className="border px-4 py-2">{new Date(r.completedAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 