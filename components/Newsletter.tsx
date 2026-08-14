'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle');

  return (
    <section className="border-t border-b border-hairline">
      <div className="max-w-editorial mx-auto px-6 md:px-10 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6">
          <h2 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
            One dispatch. Every fortnight.
          </h2>
          <p className="font-body text-stone mt-3 max-w-md">
            The Journal, Decoded and field notes from The Rift — delivered without noise.
          </p>
        </div>
        <div className="lg:col-span-6">
          {status === 'idle' ? (
            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                setStatus('submitted');
              }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Your email address"
                className="flex-1 bg-transparent border-b border-charcoal py-3 font-body text-ink placeholder:text-stone focus:outline-none focus-visible:border-gold"
              />
              <button
                type="submit"
                className="eyebrow shrink-0 border border-ink px-7 py-3 text-ink hover:bg-ink hover:text-ivory transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          ) : (
            <p className="font-body text-ink">You&rsquo;re on the list. First dispatch arrives soon.</p>
          )}
        </div>
      </div>
    </section>
  );
}
