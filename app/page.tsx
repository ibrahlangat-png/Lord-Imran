import Image from 'next/image';
import Link from 'next/link';
import Hero from '@/components/Hero';
import FeaturedStory from '@/components/FeaturedStory';
import SectionHeader from '@/components/SectionHeader';
import Reveal from '@/components/Reveal';
import RealRiftStrip from '@/components/RealRiftStrip';
import Observer from '@/components/Observer';
import ArticleCard from '@/components/ArticleCard';
import { articles } from '@/data/articles';
import { decodedTopics } from '@/data/decoded';
import { services } from '@/data/studio';
import { vaultItems } from '@/data/vault';

export default function HomePage() {
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a.slug !== featured.slug);

  return (
    <>
      <Hero />

      <FeaturedStory article={featured} id="featured-story" />

      {/* THREE-COLUMN EDITORIAL INTRODUCTION */}
      <section className="max-w-editorial mx-auto px-6 md:px-10 py-16 md:py-24 border-t border-hairline">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-10">
          {[
            { label: 'The Journal', dek: 'Politics, culture, society and opinion.', href: '/journal' },
            { label: 'The Rift', dek: "People, places and stories from Kenya's Rift Valley.", href: '/the-rift' },
            { label: 'Decoded', dek: 'Ideas, power, media and narratives explained.', href: '/decoded' }
          ].map((col, i) => (
            <Reveal key={col.label} delay={i * 100}>
              <Link href={col.href} className="group block">
                <p className="eyebrow text-gold mb-4">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-display text-3xl sm:text-4xl text-ink mb-3 group-hover:text-gold transition-colors duration-300">
                  {col.label}
                </h3>
                <p className="font-body text-stone mb-5">{col.dek}</p>
                <span className="eyebrow link-reveal text-ink">Explore &rarr;</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <RealRiftStrip />

      {/* LATEST FROM THE JOURNAL */}
      <section className="max-w-editorial mx-auto px-6 md:px-10 py-20 md:py-28">
        <Reveal>
          <div className="flex items-end justify-between mb-14 gap-6">
            <SectionHeader eyebrow="From The Journal" title="Recent Dispatches" />
            <Link href="/journal" className="eyebrow link-reveal text-ink hidden sm:inline-block shrink-0">
              View All &rarr;
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-16">
          {rest.slice(0, 3).map((article, i) => (
            <Reveal key={article.slug} delay={i * 80}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* DECODED */}
      <section className="bg-charcoal text-ivory">
        <div className="max-w-editorial mx-auto px-6 md:px-10 py-20 md:py-28">
          <Reveal>
            <p className="eyebrow text-gold-soft mb-4">Decoded</p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] max-w-3xl mb-16">
              Nothing is ever just what it seems.
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
            {decodedTopics.map((topic, i) => (
              <Reveal key={topic.slug} delay={i * 60}>
                <Link href="/decoded" className="group block border-t border-ivory/20 pt-5">
                  <span className="eyebrow text-ivory/40">{topic.number}</span>
                  <h3 className="font-display text-2xl mt-3 mb-2 group-hover:text-gold-soft transition-colors duration-300">
                    {topic.title}
                  </h3>
                  <p className="font-body text-ivory/50 text-sm">{topic.dek}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* IMRAN STUDIO */}
      <section className="max-w-editorial mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-gold mb-4">Imran Studio</p>
              <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] text-ink mb-6">
                Narrative. Strategy. Influence.
              </h2>
              <p className="font-body text-stone mb-8 max-w-sm">
                A communications practice for leaders, institutions and brands that need their story told with discipline.
              </p>
              <Link href="/studio" className="eyebrow link-reveal text-ink">
                Enter The Studio &rarr;
              </Link>
            </Reveal>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 gap-x-8 gap-y-6">
            {services.slice(0, 8).map((s, i) => (
              <Reveal key={s.title} delay={i * 40}>
                <p className="font-display text-lg sm:text-xl text-ink border-t border-hairline pt-4">{s.title}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* THE VAULT */}
      <section className="bg-ink text-ivory">
        <div className="max-w-editorial mx-auto px-6 md:px-10 py-20 md:py-28">
          <Reveal>
            <div className="flex items-end justify-between gap-6 mb-14">
              <div>
                <p className="eyebrow text-gold-soft mb-4">The Vault</p>
                <h2 className="font-display text-4xl sm:text-5xl leading-[1.05] max-w-xl">
                  A curated archive of images, essays and unreleased work.
                </h2>
              </div>
              <Link href="/vault" className="eyebrow link-reveal text-ivory hidden sm:inline-block shrink-0">
                Open The Vault &rarr;
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {vaultItems.slice(0, 4).map((item, i) => (
              <Reveal key={item.title} delay={i * 60} className="img-zoom relative aspect-[3/4]">
                <Image src={item.image} alt={item.title} fill className="object-cover" sizes="(min-width: 768px) 24vw, 45vw" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* THE OBSERVER */}
      <Observer />

      {/* CLOSING CTA */}
      <section className="bg-gold/10 border-t border-hairline">
        <div className="max-w-editorial mx-auto px-6 md:px-10 py-20 md:py-24 text-center">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-ink mb-8">Let&rsquo;s build the story.</h2>
          <Link
            href="/contact"
            className="eyebrow inline-block border border-ink px-8 py-4 text-ink hover:bg-ink hover:text-ivory transition-colors duration-300"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
