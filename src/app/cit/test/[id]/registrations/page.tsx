"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiService } from "@/lib/api";

interface Registration {
  _id: string;
  name: string;
  email: string;
  phone: string;
  domain: string;
  status: string;
  registeredAt: string;
}

export default function CITTestRegistrationsPage() {
  const params = useParams();
  const testId = params.id as string;
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!testId) return;
    setLoading(true);
    apiService.request(`/cit/tests/${testId}/registrations`).then(res => {
      if (!res.error && Array.isArray(res.data)) setRegistrations(res.data);
      else setError(res.error || "Failed to fetch registrations");
      setLoading(false);
    });
  }, [testId]);

  return (
    <div className="container mx-auto p-6 bg-white rounded-lg shadow-xl font-sans">
      <h1 className="text-2xl font-extrabold text-center text-primary mb-8">CIT Test Registrations</h1>
      {loading && <div className="flex justify-center items-center my-8"><span className="loading loading-spinner loading-lg text-primary"></span><p className="ml-4 text-lg text-info">Loading registrations...</p></div>}
      {error && <div className="alert alert-error my-8 shadow-lg"><span>Error: {error}</span></div>}
      <div className="overflow-x-auto">
        <table className="table w-full bg-white border rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Phone</th>
              <th className="border px-4 py-2">Domain</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Registered At</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((r, idx) => (
              <tr key={r._id} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="border px-4 py-2">{r.name}</td>
                <td className="border px-4 py-2">{r.email}</td>
                <td className="border px-4 py-2">{r.phone}</td>
                <td className="border px-4 py-2">{r.domain}</td>
                <td className="border px-4 py-2">{r.status}</td>
                <td className="border px-4 py-2">{new Date(r.registeredAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
} 