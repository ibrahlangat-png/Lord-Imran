import type { Article } from '@/data/articles';
import ArticleCard from './ArticleCard';

export default function EditorialGrid({ articles }: { articles: Article[] }) {
  if (articles.length === 0) {
    return <p className="font-body text-stone">No stories in this category yet.</p>;
  }

  const [lead, ...rest] = articles;

  return (
    <div className="space-y-16 md:space-y-24">
      {lead && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-8">
            <ArticleCard article={lead} size="lg" />
          </div>
          {rest[0] && (
            <div className="lg:col-span-4 lg:pt-2">
              <ArticleCard article={rest[0]} size="sm" />
            </div>
          )}
        </div>
      )}

      {rest.length > 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {rest.slice(1).map((article) => (
            <ArticleCard key={article.slug} article={article} size="md" />
          ))}
        </div>
      )}
    </div>
  );
}
