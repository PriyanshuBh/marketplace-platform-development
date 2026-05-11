'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && user?.role !== 'admin') {
      router.push('/');
    }
  }, [isLoading, user?.role, router]);

  if (isLoading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (user?.role !== 'admin') {
    return null;
  }

  return (
    <div className="flex flex-row min-h-screen  bg-gray-50">
      {/* Sidebar */}
      <div className="w-64  bg-gray-900 text-white shadow-lg">
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-xl font-bold">Admin Panel</h2>
        </div>
        <nav className="p-4 space-y-2">
          <Link
            href="/admin/dashboard"
            className="block px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Dashboard
          </Link>
          <Link
            href="/admin/users"
            className="block px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Users
          </Link>
          <Link
            href="/admin/products"
            className="block px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Products
          </Link>
          <Link
            href="/"
            className="block px-4 py-2 rounded hover:bg-gray-800 transition text-gray-300"
          >
            Back to Marketplace
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  );
}
