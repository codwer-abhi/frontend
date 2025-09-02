'use client';

export default function AuthCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg rounded-2xl p-10 text-white">
      {children}
    </div>
  );
}
