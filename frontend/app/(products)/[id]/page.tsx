'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import api from '@/utils/api';
import { useAuth } from '@/context/AuthContext';
import { Product } from '@/app/page';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setIsLoading(true);
      const response = await api.get(`/products/${productId}`);
      setProduct(response.data);
    } catch (err) {
      setError('Failed to load product');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      setIsDeleting(true);
      await api.delete(`/products/${productId}`);
      router.push('/my-products');
    } catch (err) {
      setError('Failed to delete product');
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center items-center h-96">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error || 'Product not found'}
        </div>
      </div>
    );
  }

  const imageUrl = product.images?.[0] ? `http://localhost:5000${product.images[0]}` : '/placeholder.jpg';
  const isOwner = user?.id === product.created_by;
  const canEdit = isAuthenticated && (isOwner || user?.role === 'admin');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button
        onClick={() => router.back()}
        className="mb-6 text-blue-600 hover:underline"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image */}
        <div>
          <div className="w-full bg-gray-200 rounded-lg overflow-hidden h-96">
            <img
              src={imageUrl}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 mt-4">
              {product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={`http://localhost:5000${img}`}
                  alt={`${product.title} ${idx + 1}`}
                  className="w-20 h-20 object-cover rounded cursor-pointer hover:opacity-70"
                />
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
          <p className="text-3xl font-bold text-blue-600 mb-4">${product.price}</p>

          <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
            <div>
              <p className="text-gray-600">Category</p>
              <p className="text-lg font-semibold text-gray-900">{product.category}</p>
            </div>
            <div>
              <p className="text-gray-600">Location</p>
              <p className="text-lg font-semibold text-gray-900">📍 {product.location}</p>
            </div>
            <div>
              <p className="text-gray-600">Posted</p>
              <p className="text-lg font-semibold text-gray-900">
                {new Date(product.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {canEdit && (
            <div className="flex gap-2">
              <button
                onClick={() => router.push(`/edit-product/${product.id}`)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
              >
                Edit Product
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold disabled:opacity-50"
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
