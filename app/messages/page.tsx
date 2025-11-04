'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { MessageCircle } from 'lucide-react';

export default function Messages() {
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold mb-8">Messages</h1>

        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <MessageCircle className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No messages yet</h3>
          <p className="text-gray-600">
            When you contact sellers or receive messages, they'll appear here
          </p>
        </div>
      </div>
    </div>
  );
}
