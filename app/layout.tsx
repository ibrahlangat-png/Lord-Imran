import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// Typography note: this project intentionally does NOT use next/font/google.
// That loader fetches font files from Google Fonts at build time, which
// fails in offline or network-restricted environments (the site previously
// showed "Failed to download Inter from Google Fonts"). Instead, the
// editorial serif/sans pairing is built from curated native system font
// stacks defined in app/globals.css (--font-display / --font-body), so the
// site never depends on a network request to render its type. See the
// README for how to self-host the original Cormorant Garamond / Inter
// files later if an exact match is wanted.

const SITE_URL = 'https://lordimran.example.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Lord Imran — I Observe. I Decode. I Tell the Story.',
    template: '%s — Lord Imran'
  },
  description:
    'Lord Imran is a storyteller and communications strategist working across politics, media, culture and Africa. The Journal, The Rift, Decoded, Imran Studio and The Vault.',
  openGraph: {
    title: 'Lord Imran — I Observe. I Decode. I Tell the Story.',
    description:
      'A storyteller and communications strategist working across politics, media, culture and Africa.',
    url: SITE_URL,
    siteName: 'Lord Imran',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lord Imran',
    description: 'I observe. I decode. I tell the story.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
  <html lang="en">
    <body className="bg-ivory text-ink font-body antialiased">
      <Script
        src="https://pl30852481.effectivecpmnetwork.com/7a/77/c8/7a77c87943d029b7ca8d12128c29be74.js"
        strategy="beforeInteractive"
      />
      <Script
        src="https://pl30852481.effectivecpmnetwork.com/7a/77/c8/7a77c87943d029b7ca8d12128c29be74.js"
        strategy="beforeInteractive"
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:text-ivory focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
