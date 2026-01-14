"use client";

import { useAuth } from '@/src/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) return null;

  const isAdmin = user.role === 'admin';

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-400 mt-2">Welcome back, {user.name}!</p>
          </div>
          <div className="flex gap-3">
            {isAdmin && (
              <Link href="/admin/dashboard">
                <button className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded font-semibold transition-colors">
                  Admin Panel
                </button>
              </Link>
            )}
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded font-semibold transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/generate/privacy-policy">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors cursor-pointer">
              <h2 className="text-xl font-semibold mb-2">Privacy Policy</h2>
              <p className="text-gray-400 text-sm">Generate privacy policy documents</p>
            </div>
          </Link>

          <Link href="/generate/terms-and-conditions">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors cursor-pointer">
              <h2 className="text-xl font-semibold mb-2">Terms & Conditions</h2>
              <p className="text-gray-400 text-sm">Create terms and conditions</p>
            </div>
          </Link>

          <Link href="/generate/disclaimer">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors cursor-pointer">
              <h2 className="text-xl font-semibold mb-2">Disclaimer</h2>
              <p className="text-gray-400 text-sm">Generate disclaimer documents</p>
            </div>
          </Link>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mt-8">
          <h2 className="text-xl font-semibold mb-4">Account Information</h2>
          <div className="space-y-2 text-gray-300">
            <p><span className="font-semibold">Name:</span> {user.name}</p>
            <p><span className="font-semibold">Email:</span> {user.email}</p>
            <p>
              <span className="font-semibold">Role:</span>{' '}
              <span className={`px-3 py-1 rounded-full text-sm ${isAdmin ? 'bg-purple-900 text-purple-200' : 'bg-blue-900 text-blue-200'}`}>
                {user.role}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}