import Link from 'next/link';
import { Product } from '@/app/page';

export default function ProductCard({ product }: { product: Product }) {
  const imageUrl = product.images?.[0] ? `http://localhost:5000${product.images[0]}` : '/placeholder.jpg';

  return (
    <Link href={`/${product.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer h-full flex flex-col">
        <div className="relative w-full h-48 bg-gray-200">
          <img
            src={imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded text-sm font-semibold">
            ${product.price}
          </div>
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-lg text-gray-900 line-clamp-2 mb-2">
            {product.title}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2 mb-3">
            {product.description}
          </p>
          <div className="mt-auto">
            <p className="text-gray-500 text-xs mb-2">📍 {product.location}</p>
            <p className="text-gray-500 text-xs">Category: {product.category}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
