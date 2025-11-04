'use client';

import { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase-client';
import { BookOpen, ShoppingBag, Users, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

interface Product {
  id: string;
  title: string;
  price: number;
  condition: string;
  category: string;
  imageUrl?: string;
  location: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        if (!db) {
          setLoading(false);
          return;
        }
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(8));
        const querySnapshot = await getDocs(q);
        const productsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Product[];
        setProducts(productsData);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Welcome to EduSwap Somalia</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            The trusted marketplace for buying and selling educational materials.
            Connect with students, parents, and educators across Somalia.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/marketplace"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Browse Marketplace
            </Link>
            <Link
              href="/sell"
              className="bg-transparent border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
            >
              Start Selling
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <BookOpen className="w-12 h-12 mx-auto text-blue-600 mb-4" />
              <h3 className="text-3xl font-bold text-gray-800">5,000+</h3>
              <p className="text-gray-600">Educational Items</p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 mx-auto text-purple-600 mb-4" />
              <h3 className="text-3xl font-bold text-gray-800">2,000+</h3>
              <p className="text-gray-600">Active Users</p>
            </div>
            <div className="text-center">
              <ShoppingBag className="w-12 h-12 mx-auto text-green-600 mb-4" />
              <h3 className="text-3xl font-bold text-gray-800">10,000+</h3>
              <p className="text-gray-600">Successful Trades</p>
            </div>
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto text-orange-600 mb-4" />
              <h3 className="text-3xl font-bold text-gray-800">95%</h3>
              <p className="text-gray-600">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/marketplace?category=textbooks" className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-semibold mb-2">Textbooks</h3>
              <p className="text-gray-600">Find textbooks for all grades and subjects</p>
            </Link>
            <Link href="/marketplace?category=supplies" className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">✏️</div>
              <h3 className="text-xl font-semibold mb-2">School Supplies</h3>
              <p className="text-gray-600">Notebooks, pens, and stationery</p>
            </Link>
            <Link href="/marketplace?category=electronics" className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition">
              <div className="text-4xl mb-4">💻</div>
              <h3 className="text-xl font-semibold mb-2">Electronics</h3>
              <p className="text-gray-600">Calculators, tablets, and learning devices</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Listings */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Recent Listings</h2>
          {loading ? (
            <div className="text-center">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          <div className="text-center mt-8">
            <Link
              href="/marketplace"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition inline-block"
            >
              View All Listings
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Create Account</h3>
              <p className="text-gray-600">Sign up with Google or email in seconds</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">List or Browse</h3>
              <p className="text-gray-600">Post your items or find what you need</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Connect & Trade</h3>
              <p className="text-gray-600">Message sellers and complete your purchase</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
