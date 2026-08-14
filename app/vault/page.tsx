import type { Metadata } from 'next';
import Gallery from '@/components/Gallery';
import { vaultItems } from '@/data/vault';

export const metadata: Metadata = {
  title: 'The Vault',
  description: 'A curated archive of photography, essays, music and visual experiments.'
};

export default function VaultPage() {
  return (
    <div className="bg-ink text-ivory min-h-screen">
      <div className="max-w-editorial mx-auto px-6 md:px-10 py-16 md:py-24">
        <header className="mb-16 md:mb-20 max-w-2xl">
          <p className="eyebrow text-gold-soft mb-5">The Vault</p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.98] mb-8">
            An archive, not a portfolio.
          </h1>
          <p className="font-body text-ivory/60 text-lg">
            Photography, essays, music and unfinished thinking — kept here rather than
            polished into something they were never meant to be.
          </p>
        </header>

        <Gallery items={vaultItems} />
      </div>
    </div>
  );
}
