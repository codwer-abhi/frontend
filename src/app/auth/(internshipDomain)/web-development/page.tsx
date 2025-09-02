"use client";

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function WebDevelopmentPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to registration with web-development domain
    router.push('/registration?domain=web-development');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Redirecting to Web Development Registration...</h1>
        <p className="text-gray-600">Please wait while we redirect you to the registration page.</p>
      </div>
    </div>
  );
}
