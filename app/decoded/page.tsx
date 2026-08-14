import type { Metadata } from 'next';
import Link from 'next/link';
import { decodedTopics } from '@/data/decoded';
import { articles } from '@/data/articles';

export const metadata: Metadata = {
  title: 'Decoded',
  description: 'Power, politics, media and narrative — decoded.'
};

export default function DecodedPage() {
  return (
    <div className="bg-charcoal text-ivory">
      <div className="max-w-editorial mx-auto px-6 md:px-10 py-16 md:py-24">
        <header className="mb-16 md:mb-24 max-w-3xl">
          <p className="eyebrow text-gold-soft mb-5">Decoded</p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.98]">
            Nothing is ever just what it seems.
          </h1>
          <p className="font-body text-ivory/60 text-lg mt-8">
            An ongoing analysis of how power actually moves — through media, institutions,
            language and the quiet arrangements that never make the headline.
          </p>
        </header>

        <div className="border-t border-ivory/15">
          {decodedTopics.map((topic) => {
            const related = articles.filter((a) => a.category.toLowerCase() === topic.title.toLowerCase());
            return (
              <div key={topic.slug} className="grid grid-cols-1 sm:grid-cols-[6rem_1fr_auto] gap-4 sm:gap-10 items-start py-10 border-b border-ivory/15">
                <span className="eyebrow text-ivory/40">{topic.number}</span>
                <div>
                  <h2 className="font-display text-3xl sm:text-4xl mb-2">{topic.title}</h2>
                  <p className="font-body text-ivory/60 max-w-lg">{topic.dek}</p>
                </div>
                <div className="sm:text-right">
                  {related[0] ? (
                    <Link href={`/journal/${related[0].slug}`} className="eyebrow link-reveal text-gold-soft">
                      Read Analysis &rarr;
                    </Link>
                  ) : (
                    <span className="eyebrow text-ivory/30">Coming Soon</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
