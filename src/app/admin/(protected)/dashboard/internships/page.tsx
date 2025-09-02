'use client';
import AdminLayout from '@/components/AdminLayout';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

interface Internship {
  _id: string;
  title: string;
  name: string;
  subtitle: string;
  slug: string;
  duration: string;
  priceRange: string;
  createdAt: string;
  // Add more fields as needed
}

const columns: { key: keyof Internship | 'actions'; label: string }[] = [
  { key: 'title', label: 'Title' },
  { key: 'name', label: 'Name' },
  { key: 'duration', label: 'Duration' },
  { key: 'priceRange', label: 'Price Range' },
  { key: 'createdAt', label: 'Created' },
  { key: 'actions', label: 'Actions' },
];

export default function InternshipsPage() {
  const router = useRouter();
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
      const res = await fetch(`${API_BASE_URL}/admin/internships`, {
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to fetch internships');
      const data = await res.json();
      setInternships(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch internships');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this internship?')) return;
    try {
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
      const res = await fetch(`${API_BASE_URL}/admin/internships/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to delete internship');
      setInternships(internships.filter(internship => internship._id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete internship');
    }
  };

  const handleEdit = (id: string) => {
    router.push(`/admin/internships/edit/${id}`);
  };

  if (loading) return (
    <AdminLayout title="Internships">
      <div className="flex justify-center items-center h-64">
        <div className="text-gray-500">Loading internships...</div>
      </div>
    </AdminLayout>
  );

  return (
    <AdminLayout title="Internships">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">All Internships</h2>
        <button 
          onClick={() => router.push('/admin/internships/create')} 
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Add New Internship
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="bg-white rounded shadow overflow-hidden">
        {internships.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No internships found. Create your first internship!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {columns.map(col => (
                    <th key={col.key} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {internships.map((internship) => (
                  <tr key={internship._id} className="hover:bg-gray-50">
                    {columns.map(col => {
                      if (col.key === 'actions') {
                        return (
                          <td key={col.key} className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEdit(internship._id)}
                                className="text-indigo-600 hover:text-indigo-900"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(internship._id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                Delete
                              </button>
                              <a
                                href={`/internships/${internship.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-900"
                              >
                                View
                              </a>
                              <a
                                href={`/admin/citregistrations?domain=${encodeURIComponent(internship.name)}`}
                                className="text-green-600 hover:text-green-900"
                              >
                                Registrations
                              </a>
                            </div>
                          </td>
                        );
                      }
                      if (col.key === 'createdAt') {
                        return (
                          <td key={col.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(internship.createdAt).toLocaleDateString()}
                          </td>
                        );
                      }
                      return (
                        <td key={col.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {internship[col.key as keyof Internship]}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
} 