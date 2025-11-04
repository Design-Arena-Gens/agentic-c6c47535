'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { User, ShoppingBag, MessageCircle, PlusCircle, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const { user, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-blue-600">
            EduSwap 🇸🇴
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/marketplace" className="text-gray-700 hover:text-blue-600 transition">
              Marketplace
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-blue-600 transition">
              Categories
            </Link>
            {user ? (
              <>
                <Link href="/sell" className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  <PlusCircle className="w-4 h-4" />
                  Sell Item
                </Link>
                <Link href="/messages" className="text-gray-700 hover:text-blue-600 transition">
                  <MessageCircle className="w-6 h-6" />
                </Link>
                <Link href="/profile" className="text-gray-700 hover:text-blue-600 transition">
                  <User className="w-6 h-6" />
                </Link>
                <button
                  onClick={() => signOut()}
                  className="text-gray-700 hover:text-red-600 transition"
                >
                  <LogOut className="w-6 h-6" />
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-blue-600 transition">
                  Login
                </Link>
                <Link href="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link href="/marketplace" className="text-gray-700 hover:text-blue-600 transition">
                Marketplace
              </Link>
              <Link href="/categories" className="text-gray-700 hover:text-blue-600 transition">
                Categories
              </Link>
              {user ? (
                <>
                  <Link href="/sell" className="text-blue-600 font-semibold">
                    Sell Item
                  </Link>
                  <Link href="/messages" className="text-gray-700 hover:text-blue-600 transition">
                    Messages
                  </Link>
                  <Link href="/profile" className="text-gray-700 hover:text-blue-600 transition">
                    Profile
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="text-left text-red-600 hover:text-red-700 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-gray-700 hover:text-blue-600 transition">
                    Login
                  </Link>
                  <Link href="/signup" className="text-blue-600 font-semibold">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
