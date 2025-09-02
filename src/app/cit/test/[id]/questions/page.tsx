"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiService } from "@/lib/api";

interface Question {
  _id: string;
  text: string;
  options: { label: string; text: string }[];
}

export default function CITTestQuestionsPage() {
  const params = useParams();
  const testId = params.id as string;
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!testId) return;
    setLoading(true);
    apiService.request(`/cit/tests/${testId}/questions`).then(res => {
      if (!res.error && Array.isArray(res.data)) setQuestions(res.data);
      else setError(res.error || "Failed to fetch questions");
      setLoading(false);
    });
  }, [testId]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">CIT Test Questions</h1>
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-500">{error}</div>}
      <table className="min-w-full bg-white border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Question</th>
            <th className="border px-4 py-2">Options</th>
          </tr>
        </thead>
        <tbody>
          {questions.map(q => (
            <tr key={q._id}>
              <td className="border px-4 py-2">{q.text}</td>
              <td className="border px-4 py-2">
                <ul>
                  {q.options.map(opt => (
                    <li key={opt.label}><b>{opt.label}.</b> {opt.text}</li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 