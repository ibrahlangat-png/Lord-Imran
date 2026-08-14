'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle');

  if (status === 'submitted') {
    return (
      <div className="border border-hairline p-10">
        <p className="font-display text-2xl text-ink mb-2">Message received.</p>
        <p className="font-body text-stone">Thank you for reaching out — a reply will follow shortly.</p>
      </div>
    );
  }

  return (
    <form
      className="space-y-8"
      onSubmit={(e) => {
        e.preventDefault();
        setStatus('submitted');
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label htmlFor="name" className="eyebrow text-stone block mb-2">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full bg-transparent border-b border-charcoal py-3 font-body text-ink focus:outline-none focus-visible:border-gold"
          />
        </div>
        <div>
          <label htmlFor="email" className="eyebrow text-stone block mb-2">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full bg-transparent border-b border-charcoal py-3 font-body text-ink focus:outline-none focus-visible:border-gold"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="eyebrow text-stone block mb-2">Subject</label>
        <select
          id="subject"
          name="subject"
          className="w-full bg-transparent border-b border-charcoal py-3 font-body text-ink focus:outline-none focus-visible:border-gold"
        >
          <option>Editorial Inquiry</option>
          <option>Imran Studio Engagement</option>
          <option>Speaking Request</option>
          <option>Press &amp; Media</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="eyebrow text-stone block mb-2">Message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          className="w-full bg-transparent border-b border-charcoal py-3 font-body text-ink focus:outline-none focus-visible:border-gold resize-none"
        />
      </div>

      <button
        type="submit"
        className="eyebrow border border-ink px-8 py-4 text-ink hover:bg-ink hover:text-ivory transition-colors duration-300"
      >
        Send Message
      </button>
    </form>
  );
}
