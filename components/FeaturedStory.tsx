import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/data/articles';

export default function FeaturedStory({ article, id }: { article: Article; id?: string }) {
  return (
    <section id={id} className="max-w-editorial mx-auto px-6 md:px-10 py-20 md:py-28">
      <p className="eyebrow text-gold mb-8">Featured Story</p>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <Link href={`/journal/${article.slug}`} className="lg:col-span-7 block img-zoom relative aspect-[4/3]">
          <Image
            src={article.heroImage}
            alt={article.title}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        </Link>
        <div className="lg:col-span-5">
          <p className="eyebrow text-stone mb-4">
            {article.category} &middot; {new Date(article.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
          <h3 className="font-display text-4xl sm:text-5xl leading-[1.05] text-ink mb-6">
            <Link href={`/journal/${article.slug}`} className="hover:text-gold transition-colors duration-300">
              {article.title}
            </Link>
          </h3>
          <p className="font-body text-stone text-lg mb-8">{article.dek}</p>
          <Link href={`/journal/${article.slug}`} className="eyebrow link-reveal text-ink">
            Read Story &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
