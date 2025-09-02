import React, { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { apiService } from '@/lib/api';
import { DOMAINS as STATIC_DOMAINS } from '@/types/domains';

interface RegistrationFormProps {
  defaultDomain?: string;
  testId?: string; // Add optional testId prop
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ defaultDomain = '', testId }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const domainFromQuery = searchParams.get('domain') || defaultDomain;
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    domain: domainFromQuery,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [domains, setDomains] = useState<string[]>(STATIC_DOMAINS);

  useEffect(() => {
    apiService.request('/domains').then(res => {
      if (!res.error && Array.isArray(res.data)) setDomains(res.data.map((d: { name: string }) => d.name));
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);
    try {
      let response;
      
      if (testId) {
        // CIT test registration
        response = await apiService.registerForCITTestWithDetails({
          name: form.name,
          email: form.email,
          phone: form.phone,
          domain: form.domain,
          testId,
        });
      } else {
        // General registration
        response = await apiService.registerGeneral({
          name: form.name,
          email: form.email,
          phone: form.phone,
          domain: form.domain,
        });
      }

      if (response.error) {
        throw new Error(response.error);
      }

      setSuccess(true);
      // Set a cookie to indicate registration
      document.cookie = 'cit_registered=true; path=/; max-age=31536000';
      setTimeout(() => {
        // Redirect based on whether this is a CIT test registration or general registration
        if (testId) {
          router.push('/cit');
        } else {
          router.push('/'); // Redirect to home page for general registrations
        }
      }, 1000);
    } catch (err: unknown) {
      let errorMsg = 'Registration failed';
      if (err instanceof Error) errorMsg = err.message;
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <h2 className="text-xl font-bold mb-2">Registration</h2>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Full Name"
        className="w-full border px-3 py-2 rounded"
        required
      />
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        className="w-full border px-3 py-2 rounded"
        required
      />
      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Phone Number"
        className="w-full border px-3 py-2 rounded"
        required
      />
      <select
        name="domain"
        value={form.domain}
        onChange={handleChange}
        className="w-full border px-3 py-2 rounded"
        required
      >
        <option value="">Select Interested Domain</option>
        {domains.map((d: string) => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select>
      {error && <div className="text-red-500">{error}</div>}
      {success && <div className="text-green-600">Registration successful!</div>}
      <div className="flex gap-2 justify-end">
        <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          {loading ? 'Registering...' : 'Register'}
        </button>
      </div>
    </form>
  );
};

export default RegistrationForm; 