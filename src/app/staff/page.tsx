'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { School, ArrowLeft, Mail, Phone } from 'lucide-react';
import { staffApi, contentApi } from '@/src/lib/api';

export default function PublicStaff() {
  const [staff, setStaff] = useState<any[]>([]);
  const [content, setContent] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    async function loadData() {
      try {
        const [staffData, contentData] = await Promise.all([
          staffApi.getAll(),
          contentApi.getAll(),
        ]);
        setStaff(staffData);
        setContent(contentData);
      } catch (error) {
        console.error('Error loading staff:', error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const getContent = (key: string) => content.find((c) => c.key === key)?.value || '';

  const departments = ['all', ...Array.from(new Set(staff.map((s) => s.department)))];
  const filteredStaff = filter === 'all' ? staff : staff.filter((s) => s.department === filter);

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
          <h1 className="text-4xl font-bold text-on-surface mb-4">Our Team</h1>
          <p className="text-lg text-on-surface-variant max-w-2xl">
            Meet our dedicated staff members committed to providing excellence in education
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setFilter(dept)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === dept
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {dept === 'all' ? 'All Departments' : dept}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Staff Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredStaff.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-56 bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center">
                  {member.imageUrl ? (
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-primary-fixed flex items-center justify-center text-primary text-3xl font-bold">
                      {member.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  {member.isFeatured && (
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full mb-2 inline-block">
                      Featured
                    </span>
                  )}
                  <h3 className="font-semibold text-lg text-on-surface">{member.name}</h3>
                  <p className="text-primary font-medium text-sm mt-1">{member.position}</p>
                  <p className="text-on-surface-variant text-sm mt-1">{member.department}</p>
                  {member.bio && (
                    <p className="text-sm text-on-surface-variant mt-3 line-clamp-2">{member.bio}</p>
                  )}
                  <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                      <Mail size={14} />
                      <span className="truncate">{member.email}</span>
                    </div>
                    {member.phone && (
                      <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                        <Phone size={14} />
                        <span>{member.phone}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-3">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${
                        member.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {member.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
