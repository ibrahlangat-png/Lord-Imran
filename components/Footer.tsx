import Link from 'next/link';

const NAV = [
  { label: 'Journal', href: '/journal' },
  { label: 'The Rift', href: '/the-rift' },
  { label: 'Decoded', href: '/decoded' },
  { label: 'Studio', href: '/studio' },
  { label: 'Vault', href: '/vault' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' }
];

// Replace href="#" with real profile URLs when available.
const SOCIAL = ['Instagram', 'X', 'LinkedIn', 'YouTube'];

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="max-w-editorial mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-8">
          <div>
            <p className="font-display text-3xl mb-4">LORD IMRAN</p>
            <p className="text-ivory/60 font-body max-w-xs">
              &ldquo;I observe. I decode. I tell the story.&rdquo;
            </p>
          </div>

          <div>
            <p className="eyebrow text-ivory/40 mb-5">Navigation</p>
            <ul className="space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-reveal font-body text-ivory/80">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-ivory/40 mb-5">Elsewhere</p>
            <ul className="space-y-3">
              {SOCIAL.map((s) => (
                <li key={s}>
                  <a href="#" className="link-reveal font-body text-ivory/80">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ivory/15 flex flex-col sm:flex-row justify-between gap-4 text-xs text-ivory/40 font-body">
          <p>&copy; {new Date().getFullYear()} Lord Imran. All rights reserved.</p>
          <p>Nairobi, Kenya</p>
        </div>
      </div>
    </footer>
  );
}
