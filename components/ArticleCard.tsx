import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/data/articles';

export default function ArticleCard({ article, size = 'md' }: { article: Article; size?: 'sm' | 'md' | 'lg' }) {
  const titleSize =
    size === 'lg' ? 'text-3xl sm:text-4xl' : size === 'sm' ? 'text-xl' : 'text-2xl sm:text-3xl';

  return (
    <article>
      <Link href={`/journal/${article.slug}`} className="block img-zoom relative aspect-[3/2] mb-5">
        <Image
          src={article.heroImage}
          alt={article.title}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 33vw, 100vw"
        />
      </Link>
      <p className="eyebrow text-gold mb-3">{article.category}</p>
      <h3 className={`font-display ${titleSize} leading-[1.1] text-ink mb-3`}>
        <Link href={`/journal/${article.slug}`} className="hover:text-gold transition-colors duration-300">
          {article.title}
        </Link>
      </h3>
      <p className="font-body text-stone text-sm">{article.dek}</p>
      <p className="eyebrow text-stone/70 mt-4">
        {new Date(article.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} &middot; {article.readingTime}
      </p>
    </article>
  );
}
