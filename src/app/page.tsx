'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { School, Users, Trophy, Calendar, ArrowRight, BookOpen, Phone, Mail, MapPin } from 'lucide-react';
import { contentApi, staffApi, announcementApi, activityApi } from '@/src/lib/api';

export default function PublicHome() {
  const [content, setContent] = useState<any[]>([]);
  const [staff, setStaff] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [contentData, staffData, announcementsData, activitiesData] = await Promise.all([
          contentApi.getAll(),
          staffApi.getAll(),
          announcementApi.getAll(true),
          activityApi.getAll(),
        ]);
        setContent(contentData);
        setStaff(staffData.filter((s: any) => s.isFeatured || s.status === 'active').slice(0, 4));
        setAnnouncements(announcementsData.filter((a: any) => a.isFeatured).slice(0, 3));
        setActivities(activitiesData.slice(0, 6));
      } catch (error) {
        console.error('Error loading homepage data:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const getContent = (key: string) => content.find((c) => c.key === key)?.value || '';

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white">
                <School size={24} />
              </div>
              <span className="font-bold text-xl text-on-surface">{getContent('school_name') || 'School Name'}</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-on-surface-variant hover:text-primary font-medium transition-colors">
                Home
              </Link>
              <Link href="/staff" className="text-on-surface-variant hover:text-primary font-medium transition-colors">
                Staff
              </Link>
              <Link href="/announcements" className="text-on-surface-variant hover:text-primary font-medium transition-colors">
                Announcements
              </Link>
              <Link href="/activities" className="text-on-surface-variant hover:text-primary font-medium transition-colors">
                Activities
              </Link>
              <Link
                href="/login"
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 font-medium transition-colors"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[600px] flex items-center">
        {/* Hero Image Background */}
        {getContent('hero_image') && (
          <div className="absolute inset-0 z-0">
            <img
              src={getContent('hero_image')}
              alt="Hero"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/80"></div>
          </div>
        )}
        {!getContent('hero_image') && (
          <div className="absolute inset-0 z-0 editorial-gradient"></div>
        )}
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center text-white"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              {getContent('school_tagline') || 'Empowering Minds, Building Futures'}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Welcome to {getContent('school_name') || 'our school'} - where excellence meets compassion
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/announcements"
                className="px-6 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
              >
                Latest News <ArrowRight size={18} />
              </Link>
              <Link
                href="/staff"
                className="px-6 py-3 bg-white/20 text-white rounded-lg font-semibold hover:bg-white/30 transition-colors border-2 border-white/50"
              >
                Meet Our Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Students', value: getContent('total_students'), icon: Users, color: 'text-blue-600' },
              { label: 'Teachers', value: getContent('total_teachers'), icon: School, color: 'text-green-600' },
              { label: 'Activities', value: getContent('total_activities'), icon: Trophy, color: 'text-orange-600' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gray-100 ${stat.color} mb-4`}>
                  <stat.icon size={32} />
                </div>
                <div className="text-4xl font-bold text-on-surface mb-2">{stat.value}</div>
                <div className="text-on-surface-variant font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements Section */}
      {announcements.length > 0 && (
        <section className="py-16 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-on-surface">Latest Announcements</h2>
              <Link href="/announcements" className="text-primary font-semibold hover:underline inline-flex items-center gap-2">
                View All <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {announcements.map((announcement, i) => (
                <motion.div
                  key={announcement.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {announcement.imageUrl && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={announcement.imageUrl}
                        alt={announcement.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        announcement.type === 'event' ? 'bg-purple-100 text-purple-800' :
                        announcement.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {announcement.type}
                      </span>
                      {announcement.isFeatured && (
                        <span className="px-3 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-on-surface mb-2">{announcement.title}</h3>
                    <p className="text-on-surface-variant line-clamp-3">{announcement.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Staff Section */}
      {staff.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-on-surface">Our Team</h2>
              <Link href="/staff" className="text-primary font-semibold hover:underline inline-flex items-center gap-2">
                Meet All <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {staff.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-surface rounded-xl border border-gray-200 p-6 text-center hover:shadow-md transition-shadow"
                >
                  {member.imageUrl ? (
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-white shadow-md"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-primary-fixed flex items-center justify-center text-primary text-2xl font-bold mx-auto mb-4">
                      {member.name.charAt(0)}
                    </div>
                  )}
                  <h3 className="font-semibold text-on-surface">{member.name}</h3>
                  <p className="text-sm text-on-surface-variant mt-1">{member.position}</p>
                  <p className="text-xs text-outline mt-2">{member.department}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Activities Section */}
      {activities.length > 0 && (
        <section className="py-16 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-on-surface">Recent Activities</h2>
              <Link href="/activities" className="text-primary font-semibold hover:underline inline-flex items-center gap-2">
                View Gallery <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((activity, i) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group"
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={activity.imageUrl}
                      alt={activity.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                        {activity.category}
                      </span>
                      {activity.isFeatured && (
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-on-surface mb-1">{activity.title}</h3>
                    <p className="text-sm text-on-surface-variant">
                      {new Date(activity.eventDate).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-on-surface text-center mb-12">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Mail, label: 'Email', value: getContent('contact_email') || 'info@school.edu' },
              { icon: Phone, label: 'Phone', value: getContent('contact_phone') || '+1 (555) 123-4567' },
              { icon: MapPin, label: 'Address', value: getContent('contact_address') || '123 Education Lane' },
            ].map((contact, i) => (
              <motion.div
                key={contact.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-surface rounded-xl border border-gray-200"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-lg mb-4">
                  <contact.icon size={24} />
                </div>
                <h3 className="font-semibold text-on-surface mb-2">{contact.label}</h3>
                <p className="text-on-surface-variant">{contact.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-on-surface text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <School size={24} />
                </div>
                <span className="font-bold text-xl">{getContent('school_name') || 'School Name'}</span>
              </div>
              <p className="text-white/70 max-w-md">
                Dedicated to providing exceptional education and nurturing the leaders of tomorrow.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-white/70">
                <li><Link href="/staff" className="hover:text-white transition-colors">Our Team</Link></li>
                <li><Link href="/announcements" className="hover:text-white transition-colors">Announcements</Link></li>
                <li><Link href="/activities" className="hover:text-white transition-colors">Activities</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Admin</h3>
              <ul className="space-y-2 text-white/70">
                <li><Link href="/login" className="hover:text-white transition-colors">Admin Login</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-white/50 text-sm">
            © {new Date().getFullYear()} {getContent('school_name') || 'School Name'}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
