"use client";

import { useAuth } from '@/src/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminTemplatesPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/');
    }
  }, [user, router]);

  const templates = [
    { name: 'Privacy Policy', file: 'privacyPolicy.tsx', status: 'Active' },
    { name: 'Terms & Conditions', file: 'termsTemplate.ts', status: 'Active' },
    { name: 'Disclaimer', file: 'disclaimerTemplate.ts', status: 'Active' },
    { name: 'Refund Policy', file: 'refundTemplate.ts', status: 'Active' },
  ];

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-6">Legal Templates</h1>

      <div className="grid gap-4">
        {templates.map((template) => (
          <div key={template.name} className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold mb-1">{template.name}</h2>
                <p className="text-sm text-gray-400">File: {template.file}</p>
              </div>
              <div className="flex gap-2">
                <span className="bg-green-600 px-3 py-1 rounded text-sm">{template.status}</span>
                <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-sm">
                  Edit Template
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gray-800 p-6 rounded-lg border border-gray-700">
        <h2 className="text-xl font-semibold mb-4">Template Variables</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-400">Available placeholders:</p>
            <ul className="mt-2 space-y-1 text-blue-400">
              <li>{'{{companyName}}'}</li>
              <li>{'{{websiteURL}}'}</li>
              <li>{'{{contactEmail}}'}</li>
              <li>{'{{jurisdiction}}'}</li>
            </ul>
          </div>
          <div>
            <p className="text-gray-400">Conditional sections:</p>
            <ul className="mt-2 space-y-1 text-green-400">
              <li>{'{{#sectionName}}...{{/sectionName}}'}</li>
              <li>Used for optional content blocks</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}