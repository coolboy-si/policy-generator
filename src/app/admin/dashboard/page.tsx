"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/src/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import StatCard from '@/src/components/StatCard';
import ActivityFeed from '@/src/components/ActivityFeed';

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalContacts: 0,
    totalDocuments: 0,
    totalDownloads: 0,
  });

  const [recentActivity, setRecentActivity] = useState([
    {
      id: '1',
      type: 'user' as const,
      title: 'New user registered',
      description: 'john@example.com joined the platform',
      timestamp: 'Recently',
    },
    {
      id: '2',
      type: 'document' as const,
      title: 'Privacy Policy generated',
      description: 'User created a new privacy policy document',
      timestamp: 'Recently',
    },
    {
      id: '3',
      type: 'download' as const,
      title: 'PDF downloaded',
      description: 'Terms & Conditions PDF exported',
      timestamp: 'Recently',
    },
    {
      id: '4',
      type: 'message' as const,
      title: 'Contact form submission',
      description: 'New inquiry from potential customer',
      timestamp: 'Recently',
    },
  ]);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/');
      return;
    }

    if (user?.role === 'admin') {
      fetchStats();
    }
  }, [user, loading, router]);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        const data = await res.json();
        setStats({
          totalUsers: data.totalUsers || 0,
          totalContacts: data.totalContacts || 0,
          totalDocuments: data.totalDocuments || 0,
          totalDownloads: data.totalDownloads || 0,
        });
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="p-8 bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">
          Welcome back, <span className="font-semibold text-yellow-400">{user.name}</span>
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          icon="👥"
          gradient="from-blue-500 to-blue-700"
          trend={{ value: '12%', isPositive: true }}
        />
        <StatCard
          title="Documents Generated"
          value={stats.totalDocuments}
          icon="📄"
          gradient="from-green-500 to-green-700"
          trend={{ value: '8%', isPositive: true }}
        />
        <StatCard
          title="PDF Downloads"
          value={stats.totalDownloads}
          icon="⬇️"
          gradient="from-purple-500 to-purple-700"
          trend={{ value: '15%', isPositive: true }}
        />
        <StatCard
          title="Contact Messages"
          value={stats.totalContacts}
          icon="📧"
          gradient="from-orange-500 to-orange-700"
          trend={{ value: '5%', isPositive: false }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Link href="/admin/users">
                <div className="bg-gray-700 hover:bg-gray-600 p-6 rounded-lg cursor-pointer transition-all hover:scale-105 text-center">
                  <div className="text-4xl mb-3">👥</div>
                  <h3 className="font-semibold text-white text-sm">Users</h3>
                </div>
              </Link>
              <Link href="/admin/documents">
                <div className="bg-gray-700 hover:bg-gray-600 p-6 rounded-lg cursor-pointer transition-all hover:scale-105 text-center">
                  <div className="text-4xl mb-3">📄</div>
                  <h3 className="font-semibold text-white text-sm">Documents</h3>
                </div>
              </Link>
              <Link href="/admin/blogs">
                <div className="bg-gray-700 hover:bg-gray-600 p-6 rounded-lg cursor-pointer transition-all hover:scale-105 text-center">
                  <div className="text-4xl mb-3">✍️</div>
                  <h3 className="font-semibold text-white text-sm">Blogs</h3>
                </div>
              </Link>
              <Link href="/admin/contacts">
                <div className="bg-gray-700 hover:bg-gray-600 p-6 rounded-lg cursor-pointer transition-all hover:scale-105 text-center">
                  <div className="text-4xl mb-3">📧</div>
                  <h3 className="font-semibold text-white text-sm">Messages</h3>
                </div>
              </Link>
            </div>
          </div>

          {/* Chart Placeholder */}
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 mt-6">
            <h2 className="text-2xl font-bold text-white mb-4">Analytics Overview</h2>
            <div className="bg-gray-700/50 h-64 rounded-lg flex items-center justify-center">
              <p className="text-gray-400">Chart visualization coming soon</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-1">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 sticky top-8">
            <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>
            <ActivityFeed activities={recentActivity} />
          </div>
        </div>
      </div>
    </div>
  );
}