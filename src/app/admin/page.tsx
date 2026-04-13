'use client';

import { useEffect, useState } from 'react';
import { Users, School, Megaphone, Image, TrendingUp } from 'lucide-react';
import { staffApi, announcementApi, activityApi, contentApi } from '@/src/lib/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    staff: 0,
    announcements: 0,
    activities: 0,
    students: '0',
  });
  const [recentAnnouncements, setRecentAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [staff, announcements, activities, content] = await Promise.all([
          staffApi.getAll(),
          announcementApi.getAll(),
          activityApi.getAll(),
          contentApi.getAll(),
        ]);

        const studentsStat = content.find((c: any) => c.key === 'total_students');

        setStats({
          staff: staff.length,
          announcements: announcements.length,
          activities: activities.length,
          students: studentsStat?.value || '0',
        });
        setRecentAnnouncements(announcements.slice(0, 5));
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Students',
      value: stats.students,
      icon: Users,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
    },
    {
      label: 'Staff Members',
      value: stats.staff,
      icon: School,
      color: 'bg-green-500',
      textColor: 'text-green-600',
    },
    {
      label: 'Announcements',
      value: stats.announcements,
      icon: Megaphone,
      color: 'bg-orange-500',
      textColor: 'text-orange-600',
    },
    {
      label: 'Activities',
      value: stats.activities,
      icon: Image,
      color: 'bg-purple-500',
      textColor: 'text-purple-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here&apos;s what&apos;s happening with your school.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className={`text-3xl font-bold ${stat.textColor}`}>{stat.value}</p>
              </div>
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-white`}>
                <stat.icon size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-sm text-gray-500">
              <TrendingUp size={14} />
              <span>Updated just now</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Announcements */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Announcements</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {recentAnnouncements.length > 0 ? (
            recentAnnouncements.map((announcement) => (
              <div key={announcement.id} className="px-6 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-gray-900 truncate">{announcement.title}</h3>
                      {announcement.isFeatured && (
                        <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                          Featured
                        </span>
                      )}
                      {announcement.priority === 'urgent' && (
                        <span className="px-2 py-0.5 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                          Urgent
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">{announcement.content}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(announcement.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full shrink-0 ${
                      announcement.type === 'event'
                        ? 'bg-blue-100 text-blue-800'
                        : announcement.type === 'alert'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {announcement.type}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-12 text-center text-gray-500">
              No announcements yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
