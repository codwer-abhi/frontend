'use client';
import { useEffect, useState } from 'react';
import AdminLayout from '@/components/AdminLayout';
import Link from 'next/link';

export default function UsersPage() {
  const [counts, setCounts] = useState({ students: 0, teachers: 0, freelancers: 0, companies: 0, admins: 0 });

  useEffect(() => {
    async function fetchCounts() {
      try {
        const res = await fetch('http://localhost:5000/api/admin/user-counts', { credentials: 'include' });
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setCounts(data);
      } catch {
        setCounts({ students: 0, teachers: 0, freelancers: 0, companies: 0, admins: 0 });
      }
    }
    fetchCounts();
  }, []);

  const userTypes = [
    { name: 'Students', path: '/admin/dashboard/users/students', color: 'bg-blue-100', count: counts.students },
    { name: 'Teachers', path: '/admin/dashboard/users/teachers', color: 'bg-green-100', count: counts.teachers },
    { name: 'Freelancers', path: '/admin/dashboard/users/freelancers', color: 'bg-yellow-100', count: counts.freelancers },
    { name: 'Companies', path: '/admin/dashboard/users/companies', color: 'bg-purple-100', count: counts.companies },
    { name: 'Admins', path: '/admin/dashboard/users/admins', color: 'bg-pink-100', count: counts.admins },
  ];

  return (
    <AdminLayout title="Manage Users">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {userTypes.map((type) => (
          <Link href={type.path} key={type.name} className={`block p-6 rounded-lg shadow hover:shadow-lg transition ${type.color}`}>
            <div className="flex flex-col items-center justify-center h-full">
              <span className="text-4xl font-bold mb-2">{type.count}</span>
              <span className="text-xl font-semibold mb-2">{type.name}</span>
              <span className="text-blue-700 underline mt-2">View & Manage</span>
            </div>
          </Link>
        ))}
      </div>
    </AdminLayout>
  );
} 