"use client";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <main className="flex-1 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {children}
      </main>
    </div>
  );
}
