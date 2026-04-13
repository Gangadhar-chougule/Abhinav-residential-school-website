'use client';

import { useEffect, useState } from 'react';
import { Save, Loader2, ImagePlus, X } from 'lucide-react';
import FileUpload from '@/src/components/FileUpload';

export default function ContentManagement() {
  const [content, setContent] = useState<any[]>([]);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, []);

  async function loadContent() {
    try {
      const response = await fetch('/api/content');
      const data = await response.json();
      setContent(data);
    } catch (error) {
      console.error('Error loading content:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(key: string) {
    setSaving(true);
    try {
      const response = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value: editingValue }),
      });
      if (!response.ok) throw new Error('Save failed');
      setEditingKey(null);
      setEditingValue('');
      await loadContent();
    } catch (error) {
      console.error('Error saving content:', error);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Group content by category
  const categories = {
    'Hero Section': content.filter((c) => c.key.includes('hero')),
    'School Info': content.filter((c) => ['school_name', 'school_tagline'].includes(c.key)),
    'Statistics': content.filter((c) => c.key.startsWith('total_')),
    'Contact Info': content.filter((c) => c.key.startsWith('contact_')),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Site Content</h1>
        <p className="text-gray-600 mt-1">Manage the text, images, and content displayed on your website</p>
      </div>

      {/* Hero Image Section */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Hero Section Images</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FileUpload
            value={content.find((c) => c.key === 'hero_image')?.value || ''}
            onChange={async (url) => {
              if (url) {
                setSaving(true);
                try {
                  await fetch('/api/content', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ key: 'hero_image', value: url }),
                  });
                  await loadContent();
                } catch (error) {
                  console.error('Error saving:', error);
                } finally {
                  setSaving(false);
                }
              }
            }}
            folder="announcements"
            label="Hero Background Image"
            previewSize="lg"
          />
          <FileUpload
            value={content.find((c) => c.key === 'hero_image_overlay')?.value || ''}
            onChange={async (url) => {
              if (url) {
                setSaving(true);
                try {
                  await fetch('/api/content', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ key: 'hero_image_overlay', value: url }),
                  });
                  await loadContent();
                } catch (error) {
                  console.error('Error saving:', error);
                } finally {
                  setSaving(false);
                }
              }
            }}
            folder="announcements"
            label="Hero Overlay Pattern (Optional)"
            previewSize="lg"
          />
        </div>
      </div>

      {/* Editable Text Content */}
      {Object.entries(categories).map(([category, items]) => {
        if (items.length === 0) return null;
        return (
          <div key={category} className="bg-white rounded-xl border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">{category}</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {items.map((item) => (
                <div key={item.key} className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-gray-900 capitalize">
                        {item.key.replace(/_/g, ' ')}
                      </h3>
                      {item.description && (
                        <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                      )}
                    </div>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {item.type}
                    </span>
                  </div>
                  {editingKey === item.key ? (
                    <div className="space-y-3">
                      {item.type === 'image' || item.key.includes('image') ? (
                        <FileUpload
                          value={editingValue}
                          onChange={(url) => setEditingValue(url || '')}
                          folder="announcements"
                          label=""
                          previewSize="md"
                        />
                      ) : item.key.includes('address') || item.key.includes('tagline') ? (
                        <textarea
                          value={editingValue}
                          onChange={(e) => setEditingValue(e.target.value)}
                          rows={3}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      ) : (
                        <input
                          type="text"
                          value={editingValue}
                          onChange={(e) => setEditingValue(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      )}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSave(item.key)}
                          disabled={saving}
                          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50"
                        >
                          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setEditingKey(null);
                            setEditingValue('');
                          }}
                          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => {
                        setEditingKey(item.key);
                        setEditingValue(item.value);
                      }}
                      className="p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      {item.key.includes('image') && item.value ? (
                        <img
                          src={item.value}
                          alt={item.key}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      ) : (
                        <p className="text-gray-900">{item.value}</p>
                      )}
                      <p className="text-xs text-gray-500 mt-2">Click to edit</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
