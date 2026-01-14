"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ fullName: "", email: "", subject: "", message: "" });
      }, 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const isValid = form.fullName && form.email && form.subject && form.message;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold">Contact Us</h1>
          <p className="text-gray-400 mt-2">
            Have questions? We'd love to hear from you. Send us a message.
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          {error && (
            <div className="bg-red-600 text-white p-3 rounded mb-4 text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium mb-2">
                Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                required
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:border-blue-500 focus:outline-none"
                placeholder="John Doe"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:border-blue-500 focus:outline-none"
                placeholder="john@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-medium mb-2">
                Subject *
              </label>
              <input
                id="subject"
                type="text"
                required
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:border-blue-500 focus:outline-none"
                placeholder="How can we help?"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Message *
              </label>
              <textarea
                id="message"
                required
                rows={6}
                className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:border-blue-500 focus:outline-none resize-none"
                placeholder="Your message here..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              disabled={!isValid || loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>

            {submitted && (
              <div className="bg-green-600 text-white p-4 rounded-lg text-center">
                ✓ Message sent successfully! We'll get back to you soon.
              </div>
            )}
          </form>
        </div>

        {/* Contact Info */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h2 className="font-semibold text-xl mb-4 text-blue-400">Get In Touch</h2>
          <div className="space-y-3 text-gray-300">
            <p>
              <span className="font-semibold">Email:</span> support@legalgenerator.com
            </p>
            <p>
              <span className="font-semibold">Response Time:</span> Within 24-48 hours
            </p>
            <p className="text-sm text-gray-400">
              We're here to help with any questions about our legal document generators.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}