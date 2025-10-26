import { getArticle, getArticles } from '../../../lib/directus';

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const article = await getArticle(params.slug);

  if (!article) {
    return <div className="container">記事が見つかりません</div>;
  }

  return (
    <div className="container">
      <article className="content">
        <h1 data-directus={`collection:articles;item:${article.id};fields:title`}>
          {article.title}
        </h1>
        {article.publish_date && (
          <time className="publish-date">{new Date(article.publish_date).toLocaleDateString('ja-JP')}</time>
        )}
        {article.excerpt && (
          <p
            className="excerpt"
            data-directus={`collection:articles;item:${article.id};fields:excerpt`}
          >
            {article.excerpt}
          </p>
        )}
        <div
          data-directus={`collection:articles;item:${article.id};fields:content`}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>
    </div>
  );
}
