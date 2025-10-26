import { getPage } from '../lib/directus';

export default async function Home() {
  const page = await getPage('home');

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
          {page.content && (
            <div
              data-directus={`collection:pages;item:${page.id};fields:content`}
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
          )}
        </article>
      </div>
    </>
  );
}
