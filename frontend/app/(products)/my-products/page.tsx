'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/utils/api';
import { useAuth } from '@/context/AuthContext';
import { Product } from '@/app/page';
import Link from 'next/link';

export default function MyProductsPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [authLoading, isAuthenticated, router]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchMyProducts();
    }
  }, [isAuthenticated]);

  const fetchMyProducts = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/products/user/my-products?limit=100');
      setProducts(response.data);
    } catch (err) {
      setError('Failed to load your products');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      await api.delete(`/products/${productId}`);
      setProducts(products.filter(p => p.id !== productId));
    } catch (err) {
      setError('Failed to delete product');
    }
  };

  if (authLoading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Products</h1>
        <Link
          href="/create"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
        >
          Create Product
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 mb-6">
          {error}
        </div>
      )}

      {isLoading && (
        <div className="flex justify-center items-center h-96">
          <div className="spinner"></div>
        </div>
      )}

      {!isLoading && products.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg">
          <p className="text-gray-600 mb-4">You haven&apos;t created any products yet.</p>
          <Link
            href="/create"
            className="text-blue-600 hover:underline font-semibold"
          >
            Create your first product
          </Link>
        </div>
      )}

      {!isLoading && products.length > 0 && (
        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Title</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Price</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Created</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-3">
                    <Link href={`/${product.id}`} className="text-blue-600 hover:underline">
                      {product.title}
                    </Link>
                  </td>
                  <td className="px-6 py-3 font-semibold">${product.price}</td>
                  <td className="px-6 py-3">{product.category}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">
                    {new Date(product.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-3 space-x-2">
                    <Link
                      href={`/edit-product/${product.id}`}
                      className="text-blue-600 hover:underline text-sm font-semibold"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="text-red-600 hover:underline text-sm font-semibold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
