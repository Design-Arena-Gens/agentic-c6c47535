'use client';

import Link from 'next/link';
import { MapPin } from 'lucide-react';

interface Product {
  id: string;
  title: string;
  price: number;
  condition: string;
  category: string;
  imageUrl?: string;
  location: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
      <div className="aspect-square bg-gray-200 relative">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            📚
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 truncate">{product.title}</h3>
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-bold text-blue-600">${product.price}</span>
          <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">
            {product.condition}
          </span>
        </div>
        <div className="flex items-center text-gray-500 text-sm">
          <MapPin className="w-4 h-4 mr-1" />
          {product.location}
        </div>
      </div>
    </Link>
  );
}
