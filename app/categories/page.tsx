'use client';

import Link from 'next/link';
import { BookOpen, Pencil, Laptop, ShirtIcon, MoreHorizontal } from 'lucide-react';

const categories = [
  {
    name: 'Textbooks',
    icon: '📚',
    description: 'Academic books for all grades and subjects',
    count: 1250,
    link: '/marketplace?category=Textbooks',
  },
  {
    name: 'School Supplies',
    icon: '✏️',
    description: 'Notebooks, pens, backpacks, and stationery',
    count: 842,
    link: '/marketplace?category=School%20Supplies',
  },
  {
    name: 'Electronics',
    icon: '💻',
    description: 'Calculators, tablets, and learning devices',
    count: 324,
    link: '/marketplace?category=Electronics',
  },
  {
    name: 'Uniforms',
    icon: '👔',
    description: 'School uniforms and sports attire',
    count: 456,
    link: '/marketplace?category=Uniforms',
  },
  {
    name: 'Other',
    icon: '📦',
    description: 'Educational materials and accessories',
    count: 189,
    link: '/marketplace?category=Other',
  },
];

export default function Categories() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Categories</h1>
          <p className="text-gray-600">Browse educational materials by category</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.link}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4">{category.icon}</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{category.name}</h2>
              <p className="text-gray-600 mb-4">{category.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{category.count} items</span>
                <span className="text-blue-600 font-semibold">Browse →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
