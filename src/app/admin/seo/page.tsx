'use client';

import { useState, useEffect } from 'react';
import { FiSave, FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

interface SEOData {
  _id?: string;
  page: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  canonical?: string;
  robots?: string;
}

const defaultPages = [
  { value: '/', label: 'Home' },
  { value: '/generate/privacy-policy', label: 'Privacy Policy Generator' },
  { value: '/generate/terms-and-conditions', label: 'Terms & Conditions Generator' },
  { value: '/generate/disclaimer', label: 'Disclaimer Generator' },
  { value: '/refund-policy', label: 'Refund Policy' },
  { value: '/cookies-policy', label: 'Cookies Policy' },
  { value: '/contact', label: 'Contact' },
  { value: '/blog', label: 'Blog' }
];

export default function SEOManagement() {
  const [seoData, setSeoData] = useState<SEOData[]>([]);
  const [selectedPage, setSelectedPage] = useState<string>('');
  const [formData, setFormData] = useState<SEOData>({
    page: '',
    metaTitle: '',
    metaDescription: '',
    keywords: [],
    ogTitle: '',
    ogDescription: '',
    ogImage: '',
    ogType: 'website',
    twitterCard: 'summary_large_image',
    canonical: '',
    robots: 'index, follow'
  });
  const [keywordInput, setKeywordInput] = useState('');
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    fetchSEOData();
  }, []);

  const fetchSEOData = async () => {
    const res = await fetch('/api/admin/seo');
    const data = await res.json();
    setSeoData(data.seo || []);
  };

  const handlePageSelect = (page: string) => {
    const existing = seoData.find(s => s.page === page);
    if (existing) {
      setFormData({
        ...existing,
        keywords: existing.keywords || []
      });
      setKeywordInput(existing.keywords?.join(', ') || '');
      setEditMode(true);
    } else {
      setFormData({
        page,
        metaTitle: '',
        metaDescription: '',
        keywords: [],
        ogTitle: '',
        ogDescription: '',
        ogImage: '',
        ogType: 'website',
        twitterCard: 'summary_large_image',
        canonical: '',
        robots: 'index, follow'
      });
      setKeywordInput('');
      setEditMode(false);
    }
    setSelectedPage(page);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const payload = {
      ...formData,
      keywords: keywordInput.split(',').map(k => k.trim()).filter(k => k)
    };

    if (editMode && formData._id) {
      await fetch(`/api/admin/seo/${formData._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } else {
      await fetch('/api/admin/seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    }

    fetchSEOData();
    setSelectedPage('');
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this SEO configuration?')) {
      await fetch(`/api/admin/seo/${id}`, { method: 'DELETE' });
      fetchSEOData();
      setSelectedPage('');
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">SEO Management</h1>
        <p className="text-gray-400">Manage meta tags, OpenGraph, and page-wise SEO settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h2 className="text-lg font-semibold text-white mb-4">Pages</h2>
            <div className="space-y-2">
              {defaultPages.map((page) => {
                const hasSEO = seoData.some(s => s.page === page.value);
                return (
                  <button
                    key={page.value}
                    onClick={() => handlePageSelect(page.value)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      selectedPage === page.value
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-900 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{page.label}</span>
                      {hasSEO && (
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {selectedPage ? (
            <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg p-6 border border-gray-700 space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-white">
                  {editMode ? 'Edit' : 'Add'} SEO Settings
                </h2>
                {editMode && formData._id && (
                  <button
                    type="button"
                    onClick={() => handleDelete(formData._id!)}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-gray-700 rounded"
                  >
                    <FiTrash2 size={20} />
                  </button>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Page</label>
                <input
                  type="text"
                  value={formData.page}
                  readOnly
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-gray-500"
                />
              </div>

              <div className="border-t border-gray-700 pt-4">
                <h3 className="text-lg font-semibold text-white mb-3">Basic Meta Tags</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Meta Title</label>
                    <input
                      type="text"
                      value={formData.metaTitle}
                      onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Meta Description</label>
                    <textarea
                      value={formData.metaDescription}
                      onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      rows={3}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Keywords (comma separated)</label>
                    <input
                      type="text"
                      value={keywordInput}
                      onChange={(e) => setKeywordInput(e.target.value)}
                      placeholder="legal, privacy, terms"
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-4">
                <h3 className="text-lg font-semibold text-white mb-3">OpenGraph Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">OG Title</label>
                    <input
                      type="text"
                      value={formData.ogTitle}
                      onChange={(e) => setFormData({ ...formData, ogTitle: e.target.value })}
                      placeholder="Leave empty to use meta title"
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">OG Description</label>
                    <textarea
                      value={formData.ogDescription}
                      onChange={(e) => setFormData({ ...formData, ogDescription: e.target.value })}
                      placeholder="Leave empty to use meta description"
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      rows={2}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">OG Image URL</label>
                    <input
                      type="url"
                      value={formData.ogImage}
                      onChange={(e) => setFormData({ ...formData, ogImage: e.target.value })}
                      placeholder="https://example.com/image.jpg"
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">OG Type</label>
                      <select
                        value={formData.ogType}
                        onChange={(e) => setFormData({ ...formData, ogType: e.target.value })}
                        className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      >
                        <option value="website">Website</option>
                        <option value="article">Article</option>
                        <option value="product">Product</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Twitter Card</label>
                      <select
                        value={formData.twitterCard}
                        onChange={(e) => setFormData({ ...formData, twitterCard: e.target.value })}
                        className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      >
                        <option value="summary">Summary</option>
                        <option value="summary_large_image">Summary Large Image</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-4">
                <h3 className="text-lg font-semibold text-white mb-3">Advanced Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Canonical URL</label>
                    <input
                      type="url"
                      value={formData.canonical}
                      onChange={(e) => setFormData({ ...formData, canonical: e.target.value })}
                      placeholder="https://example.com/page"
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Robots</label>
                    <select
                      value={formData.robots}
                      onChange={(e) => setFormData({ ...formData, robots: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="index, follow">Index, Follow</option>
                      <option value="noindex, follow">No Index, Follow</option>
                      <option value="index, nofollow">Index, No Follow</option>
                      <option value="noindex, nofollow">No Index, No Follow</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <FiSave /> {editMode ? 'Update' : 'Save'} SEO Settings
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPage('')}
                  className="px-6 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="bg-gray-800 rounded-lg p-12 border border-gray-700 text-center">
              <p className="text-gray-400 text-lg">Select a page to manage SEO settings</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
