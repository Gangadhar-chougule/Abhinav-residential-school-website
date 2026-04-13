'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { School, ArrowLeft, Calendar } from 'lucide-react';
import { announcementApi, contentApi } from '@/src/lib/api';

export default function PublicAnnouncements() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [content, setContent] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    async function loadData() {
      try {
        const [announcementsData, contentData] = await Promise.all([
          announcementApi.getAll(true),
          contentApi.getAll(),
        ]);
        setAnnouncements(announcementsData);
        setContent(contentData);
      } catch (error) {
        console.error('Error loading announcements:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const getContent = (key: string) => content.find((c) => c.key === key)?.value || '';

  const types = ['all', 'notice', 'event', 'alert', 'poster'];
  const filteredAnnouncements =
    filter === 'all' ? announcements : announcements.filter((a) => a.type === filter);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'event':
        return 'bg-purple-100 text-purple-800';
      case 'notice':
        return 'bg-blue-100 text-blue-800';
      case 'alert':
        return 'bg-red-100 text-red-800';
      case 'poster':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white">
                <School size={24} />
              </div>
              <span className="font-bold text-xl text-on-surface">{getContent('school_name') || 'School Name'}</span>
            </Link>
            <Link href="/" className="text-on-surface-variant hover:text-primary font-medium transition-colors inline-flex items-center gap-2">
              <ArrowLeft size={18} /> Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-on-surface mb-4">Announcements</h1>
          <p className="text-lg text-on-surface-variant max-w-2xl">
            Stay updated with the latest news, events, and important notices
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                  filter === type
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type === 'all' ? 'All' : type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {filteredAnnouncements.length > 0 ? (
              filteredAnnouncements.map((announcement, i) => (
                <motion.div
                  key={announcement.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="flex flex-col md:flex-row">
                    {announcement.imageUrl && (
                      <div className="md:w-1/3 h-64 md:h-auto">
                        <img
                          src={announcement.imageUrl}
                          alt={announcement.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                    <div className="flex-1 p-6">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${getTypeColor(announcement.type)}`}>
                          {announcement.type}
                        </span>
                        {announcement.isFeatured && (
                          <span className="px-3 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                            Featured
                          </span>
                        )}
                        {announcement.priority === 'urgent' && (
                          <span className="px-3 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                            Urgent
                          </span>
                        )}
                      </div>
                      <h2 className="text-2xl font-bold text-on-surface mb-3">{announcement.title}</h2>
                      <p className="text-on-surface-variant leading-relaxed whitespace-pre-line">
                        {announcement.content}
                      </p>
                      <div className="flex items-center gap-4 mt-6 pt-4 border-t border-gray-100 text-sm text-on-surface-variant">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span>
                            {new Date(announcement.startDate).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                        {announcement.endDate && (
                          <span>
                            to{' '}
                            {new Date(announcement.endDate).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <p className="text-on-surface-variant text-lg">No announcements found</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
