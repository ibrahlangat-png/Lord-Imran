import type { Metadata } from 'next';
import Link from 'next/link';
import EditorialGrid from '@/components/EditorialGrid';
import Newsletter from '@/components/Newsletter';
import { articles, journalCategories } from '@/data/articles';

export const metadata: Metadata = {
  title: 'The Journal',
  description: 'Politics, culture, society and opinion from Lord Imran.'
};

export default function JournalPage({ searchParams }: { searchParams: { category?: string } }) {
  const active = searchParams?.category;
  const filtered = active ? articles.filter((a) => a.category === active) : articles;

  return (
    <>
    <div className="max-w-editorial mx-auto px-6 md:px-10 py-16 md:py-24">
      <header className="mb-14 md:mb-20 border-b border-hairline pb-12">
        <p className="eyebrow text-gold mb-4">The Journal</p>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.98] text-ink max-w-3xl">
          Politics, culture, society and opinion.
        </h1>
      </header>

      <nav className="flex flex-wrap gap-x-6 gap-y-3 mb-16" aria-label="Filter by category">
        <Link
          href="/journal"
          className={`eyebrow link-reveal ${!active ? 'text-ink' : 'text-stone'}`}
        >
          All
        </Link>
        {journalCategories.map((cat) => (
          <Link
            key={cat}
            href={`/journal?category=${encodeURIComponent(cat)}`}
            className={`eyebrow link-reveal ${active === cat ? 'text-ink' : 'text-stone'}`}
          >
            {cat}
          </Link>
        ))}
      </nav>

      <EditorialGrid articles={filtered} />
    </div>

    <Newsletter />
    </>
  );
}
