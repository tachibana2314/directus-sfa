import type { Metadata } from 'next';
import './globals.css';
import DirectusVisualEditing from './components/DirectusVisualEditing';
import { getSiteSettings, getNavigation } from '../lib/directus';

export const metadata: Metadata = {
  title: 'リクルートエージェント',
  description: '転職支援実績No.1の転職エージェント',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteSettings = await getSiteSettings();
  const navigation = await getNavigation();

  return (
    <html lang="ja">
      <body>
        <header className="header">
          <div className="container">
            <div className="logo">
              <a href="/">{siteSettings?.site_name || 'リクルートエージェント'}</a>
            </div>
            <nav className="nav">
              {navigation.map((item) => (
                <a key={item.id} href={item.url} target={item.is_external ? '_blank' : undefined} rel={item.is_external ? 'noopener noreferrer' : undefined}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="footer">
          <div className="container">
            {siteSettings?.footer_text && (
              <div dangerouslySetInnerHTML={{ __html: siteSettings.footer_text }} />
            )}
          </div>
        </footer>

        <DirectusVisualEditing />
      </body>
    </html>
  );
}
