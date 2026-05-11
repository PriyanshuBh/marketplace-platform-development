'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, isAuthenticated, logout, isLoading } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Marketplace
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/" className="text-gray-700 hover:text-blue-600">
            Browse
          </Link>
          {isAuthenticated && (
            <>
              <Link href="/create" className="text-gray-700 hover:text-blue-600">
                Sell
              </Link>
              <Link href="/my-products" className="text-gray-700 hover:text-blue-600">
                My Products
              </Link>
              {user?.role === 'admin' && (
                <Link href="/admin/dashboard" className="text-gray-700 hover:text-blue-600">
                  Admin
                </Link>
              )}
            </>
          )}
        </div>

        {/* Auth Section */}
        <div className="hidden md:flex items-center gap-4">
          {isLoading ? (
            <div className="w-20 h-8 bg-gray-200 rounded animate-pulse"></div>
          ) : isAuthenticated ? (
            <>
              <span className="text-gray-700">Hi, {user?.name}</span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50">
                Login
              </Link>
              <Link href="/register" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-gray-700"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4">
          <div className="flex flex-col gap-3">
            <Link href="/" className="text-gray-700 hover:text-blue-600">
              Browse
            </Link>
            {isAuthenticated && (
              <>
                <Link href="/create" className="text-gray-700 hover:text-blue-600">
                  Sell
                </Link>
                <Link href="/my-products" className="text-gray-700 hover:text-blue-600">
                  My Products
                </Link>
                {user?.role === 'admin' && (
                  <Link href="/admin/dashboard" className="text-gray-700 hover:text-blue-600">
                    Admin
                  </Link>
                )}
              </>
            )}
            {!isAuthenticated && (
              <>
                <Link href="/login" className="text-blue-600">
                  Login
                </Link>
                <Link href="/register" className="text-blue-600">
                  Register
                </Link>
              </>
            )}
            {isAuthenticated && (
              <button
                onClick={logout}
                className="text-left text-red-500"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
