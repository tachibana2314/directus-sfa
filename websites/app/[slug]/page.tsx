import { getPage, getPages } from '../../lib/directus';

export async function generateStaticParams() {
  const pages = await getPages();
  return pages.map((page) => ({
    slug: page.slug,
  }));
}

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function Page({ params }: PageProps) {
  const page = await getPage(params.slug);

  if (!page) {
    return <div className="container">ページが見つかりません</div>;
  }

  return (
    <>
      {page.hero_title && (
        <section className="hero">
          <div className="container">
            <h1 data-directus={`collection:pages;item:${page.id};fields:hero_title`}>
              {page.hero_title}
            </h1>
            {page.hero_subtitle && (
              <p data-directus={`collection:pages;item:${page.id};fields:hero_subtitle`}>
                {page.hero_subtitle}
              </p>
            )}
          </div>
        </section>
      )}

      <div className="container">
        <article className="content">
          <h1 data-directus={`collection:pages;item:${page.id};fields:title`}>
            {page.title}
          </h1>
          {page.excerpt && (
            <p
              className="excerpt"
              data-directus={`collection:pages;item:${page.id};fields:excerpt`}
            >
              {page.excerpt}
            </p>
          )}
          <div
            data-directus={`collection:pages;item:${page.id};fields:content`}
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        </article>
      </div>
    </>
  );
}
