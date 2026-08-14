'use client';

import Link from 'next/link';
import { useEffect } from 'react';

type NavItem = { label: string; href: string };

export default function MobileMenu({
  open,
  onClose,
  items
}: {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className={`fixed inset-0 z-[60] bg-ink text-ivory transition-opacity duration-500 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-between px-6 h-20">
        <span className="font-display text-2xl">LORD IMRAN</span>
        <button
          type="button"
          onClick={onClose}
          className="eyebrow border border-ivory/30 px-4 py-2"
          aria-label="Close menu"
        >
          Close
        </button>
      </div>
      <nav className="px-6 mt-10 flex flex-col gap-2" aria-label="Mobile primary">
        {items.map((item, i) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="font-display text-4xl sm:text-5xl py-3 border-b border-ivory/15 text-ivory/90 hover:text-gold-soft transition-colors duration-300"
            style={{ transitionDelay: `${i * 30}ms` }}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <p className="eyebrow text-ivory/40 px-6 mt-12">I observe. I decode. I tell the story.</p>
    </div>
  );
}
