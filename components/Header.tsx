'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import MobileMenu from './MobileMenu';

const NAV = [
  { label: 'Journal', href: '/journal' },
  { label: 'The Rift', href: '/the-rift' },
  { label: 'Decoded', href: '/decoded' },
  { label: 'Studio', href: '/studio' },
  { label: 'Vault', href: '/vault' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' }
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-ivory/95 backdrop-blur-sm border-b border-hairline' : 'bg-transparent'
      }`}
    >
      <div className="max-w-editorial mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-20 md:h-24">
          <Link href="/" className="font-display text-2xl md:text-[1.7rem] tracking-wide text-ink">
            LORD IMRAN
          </Link>

          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="eyebrow link-reveal text-charcoal"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="lg:hidden eyebrow text-ink border border-hairline px-4 py-2"
            aria-haspopup="true"
            aria-expanded={menuOpen}
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} items={NAV} />
    </header>
  );
}
