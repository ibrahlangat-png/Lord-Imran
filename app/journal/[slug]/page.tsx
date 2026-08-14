import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import QuoteBlock from '@/components/QuoteBlock';
import ArticleCard from '@/components/ArticleCard';
import { articles } from '@/data/articles';

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.dek,
    openGraph: {
      title: article.title,
      description: article.dek,
      images: [{ url: article.heroImage }],
      type: 'article'
    }
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug && a.category === article.category).slice(0, 3);
  const fallbackRelated = related.length ? related : articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article>
      <header className="max-w-3xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-10 text-center">
        <p className="eyebrow text-gold mb-5">{article.category}</p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-ink mb-6">
          {article.title}
        </h1>
        <p className="font-body text-stone text-lg md:text-xl max-w-2xl mx-auto mb-8">{article.dek}</p>
        <p className="eyebrow text-stone">
          By {article.author} &middot;{' '}
          {new Date(article.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} &middot; {article.readingTime} read
        </p>
      </header>

      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] max-w-editorial mx-auto">
        <Image src={article.heroImage} alt={article.title} fill priority className="object-cover" sizes="100vw" />
      </div>

      <div className="max-w-2xl mx-auto px-6 md:px-0 py-14 md:py-20">
        {article.body.map((paragraph, i) => (
          <p key={i} className="font-body text-ink/90 text-lg leading-relaxed mb-6">
            {paragraph}
          </p>
        ))}

        {article.pullQuote && <QuoteBlock quote={article.pullQuote} />}

        <div className="flex items-center gap-6 mt-14 pt-8 border-t border-hairline">
          <span className="eyebrow text-stone">Share</span>
          <a href="#" className="eyebrow link-reveal text-ink">X</a>
          <a href="#" className="eyebrow link-reveal text-ink">LinkedIn</a>
          <a href="#" className="eyebrow link-reveal text-ink">Copy Link</a>
        </div>
      </div>

      <section className="border-t border-hairline bg-charcoal text-ivory">
        <div className="max-w-editorial mx-auto px-6 md:px-10 py-16 md:py-24">
          <p className="eyebrow text-gold-soft mb-10">Related Stories</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-14">
            {fallbackRelated.map((a) => (
              <div key={a.slug} className="[&_.text-stone]:text-ivory/60 [&_.text-ink]:text-ivory">
                <ArticleCard article={a} size="sm" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-editorial mx-auto px-6 md:px-10 py-10">
        <Link href="/journal" className="eyebrow link-reveal text-ink">&larr; Back to The Journal</Link>
      </div>
    </article>
  );
}
