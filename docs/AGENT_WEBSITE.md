# 🌐 エージェントサイト機能

エージェント向けの公開Webサイトを管理するための機能です。DirectusをヘッドレスCMSとして活用し、求職者や企業向けのWebサイトを構築できます。

## 📋 目次

- [概要](#概要)
- [コレクション一覧](#コレクション一覧)
- [セットアップ](#セットアップ)
- [使い方](#使い方)
- [フロントエンド連携](#フロントエンド連携)

---

## 概要

### 機能

- ✅ **ページ管理** - 各種Webページの作成・編集・公開
- ✅ **サイト設定** - サイト名、ロゴ、SNSリンクなどの一元管理
- ✅ **ナビゲーション** - メニューの動的管理
- ✅ **コンテンツブロック** - 再利用可能なコンテンツセクション
- ✅ **ブログ/記事** - コンテンツマーケティング用の記事管理
- ✅ **FAQ** - よくある質問の管理

### 利用シーン

- 人材紹介エージェントの公式サイト
- 求職者向け情報サイト
- 企業向け採用支援サイト
- ブログ・メディアサイト

---

## コレクション一覧

### 1. 📋 Site Settings（サイト設定）

サイト全体の設定を一元管理するシングルトンコレクション。

| フィールド | 説明 | 例 |
|-----------|------|-----|
| `site_name` | サイト名 | 人材紹介エージェンシー |
| `site_tagline` | キャッチフレーズ | あなたのキャリアを次のステージへ |
| `site_logo` | サイトロゴ（画像） | - |
| `site_favicon` | ファビコン（画像） | - |
| `contact_email` | 問い合わせメール | info@example.com |
| `contact_phone` | 電話番号 | 03-1234-5678 |
| `company_address` | 会社住所 | 東京都... |
| `business_hours` | 営業時間 | 平日 9:00-18:00 |
| `social_facebook` | Facebook URL | - |
| `social_twitter` | Twitter URL | - |
| `social_linkedin` | LinkedIn URL | - |
| `social_instagram` | Instagram URL | - |
| `google_analytics_id` | GA ID | UA-XXXXX-X |
| `meta_description` | サイト説明（SEO） | - |
| `meta_keywords` | キーワード（SEO） | - |

---

### 2. 📄 Pages（ページ）

個別のWebページを管理。

| フィールド | 説明 | 例 |
|-----------|------|-----|
| `status` | ステータス | draft / published / archived |
| `title` | ページタイトル | 会社概要 |
| `slug` | URL | about-us |
| `template` | テンプレート種類 | standard / home / services / about / contact |
| `hero_image` | ヒーロー画像 | - |
| `hero_title` | ヒーローセクションタイトル | - |
| `hero_subtitle` | ヒーローセクションサブタイトル | - |
| `content` | ページコンテンツ（HTML） | - |
| `excerpt` | 抜粋 | - |
| `meta_title` | SEOタイトル | - |
| `meta_description` | SEO説明文 | - |
| `featured` | 注目ページフラグ | true / false |
| `published_date` | 公開日時 | - |

**テンプレート種類:**
- `standard` - 標準ページ
- `home` - トップページ
- `services` - サービス紹介
- `about` - 会社概要
- `contact` - お問い合わせ

---

### 3. 🧭 Navigation（ナビゲーション）

サイトメニューを動的に管理。

| フィールド | 説明 | 例 |
|-----------|------|-----|
| `title` | メニュー表示名 | サービス |
| `url` | リンク先URL | /services |
| `page_id` | リンク先ページ | - |
| `parent_id` | 親メニュー（サブメニュー用） | - |
| `location` | 表示位置 | header / footer / mobile |
| `target` | リンクの開き方 | _self / _blank |
| `is_active` | 表示フラグ | true / false |
| `sort` | 並び順 | 1, 2, 3... |

**location種類:**
- `header` - ヘッダーメニュー
- `footer` - フッターメニュー
- `mobile` - モバイルメニュー

---

### 4. 📦 Content Blocks（コンテンツブロック）

再利用可能なコンテンツブロック。

| フィールド | 説明 | 例 |
|-----------|------|-----|
| `title` | ブロック名（管理用） | トップページヒーロー |
| `identifier` | 識別子 | home-hero |
| `block_type` | ブロックタイプ | hero / text / image_text / three_column / cta / testimonial / faq |
| `heading` | 見出し | - |
| `subheading` | サブ見出し | - |
| `content` | コンテンツ（HTML） | - |
| `image` | 画像 | - |
| `button_text` | ボタンテキスト | 無料相談はこちら |
| `button_url` | ボタンリンク先 | /contact |
| `background_color` | 背景色 | #0066cc |
| `is_active` | 有効フラグ | true / false |

**block_type種類:**
- `hero` - ヒーローセクション
- `text` - テキストブロック
- `image_text` - 画像+テキスト
- `three_column` - 3カラム
- `cta` - Call to Action
- `testimonial` - お客様の声
- `faq` - FAQ

---

### 5. 📰 Articles（記事/ブログ）

記事・ブログの管理。

| フィールド | 説明 | 例 |
|-----------|------|-----|
| `status` | ステータス | draft / published / archived |
| `title` | 記事タイトル | 転職活動の始め方 |
| `slug` | URL | how-to-start-job-search |
| `category` | カテゴリー | jobs / career_tips / industry_news / company_news / interview |
| `featured_image` | アイキャッチ画像 | - |
| `excerpt` | 抜粋 | - |
| `content` | 記事本文（HTML） | - |
| `author` | 著者 | - |
| `tags` | タグ | ["転職", "初心者"] |
| `meta_title` | SEOタイトル | - |
| `meta_description` | SEO説明文 | - |
| `featured` | 注目記事フラグ | true / false |
| `published_date` | 公開日時 | - |

**category種類:**
- `jobs` - 求人情報
- `career_tips` - 転職ノウハウ
- `industry_news` - 業界動向
- `company_news` - 会社ニュース
- `interview` - インタビュー

---

### 6. ❓ FAQ（よくある質問）

よくある質問の管理。

| フィールド | 説明 | 例 |
|-----------|------|-----|
| `category` | カテゴリー | job_seeker / employer / service / pricing / other |
| `question` | 質問 | サービスの利用に料金はかかりますか？ |
| `answer` | 回答（HTML） | 求職者の方は完全無料でご利用いただけます。 |
| `is_active` | 表示フラグ | true / false |
| `sort` | 並び順 | 1, 2, 3... |

**category種類:**
- `job_seeker` - 求職者向け
- `employer` - 企業向け
- `service` - サービスについて
- `pricing` - 料金について
- `other` - その他

---

## セットアップ

### 1. コレクション作成

```bash
# エージェントサイト用コレクションを作成
npm run setup:website
```

**作成されるコレクション:**
- Site Settings（サイト設定）
- Pages（ページ）
- Navigation（ナビゲーション）
- Content Blocks（コンテンツブロック）
- Articles（記事/ブログ）
- FAQ（よくある質問）

### 2. サンプルデータ投入

```bash
# サンプルデータを投入
npm run seed:website
```

**投入されるデータ:**
- サイト設定: 1件
- ページ: 5件（トップ、会社概要、サービス、お問い合わせ、プライバシーポリシー）
- ナビゲーション: 8件（ヘッダー×4、フッター×4）
- コンテンツブロック: 3件
- 記事: 3件
- FAQ: 10件

### 3. 一括セットアップ（推奨）

```bash
# すべてのコレクション＋サンプルデータを一括投入
npm run setup:all
npm run seed:all
```

---

## 使い方

### 1. サイト設定の編集

1. Directus管理画面にアクセス: http://localhost:8056
2. 左メニューから **Site Settings** を選択
3. サイト名、ロゴ、連絡先などを編集
4. 保存

### 2. ページの作成

1. 左メニューから **Pages** を選択
2. 右上の **「+」ボタン** をクリック
3. 以下の情報を入力:
   - ステータス: `published`（公開）
   - タイトル: ページタイトル
   - スラッグ: URL（例：about-us）
   - コンテンツ: HTMLエディタでコンテンツを作成
4. 保存

### 3. ナビゲーションメニューの設定

1. 左メニューから **Navigation** を選択
2. 新しいメニュー項目を追加:
   - タイトル: メニュー表示名
   - URL: リンク先URL
   - 表示位置: header（ヘッダー）
   - 表示する: ON
3. ドラッグ&ドロップで並び順を変更
4. 保存

### 4. 記事の投稿

1. 左メニューから **Articles** を選択
2. 新しい記事を作成:
   - ステータス: `published`
   - タイトル: 記事タイトル
   - スラッグ: URL
   - カテゴリー: 適切なカテゴリーを選択
   - コンテンツ: 記事本文を作成
   - アイキャッチ画像: 画像をアップロード
5. 保存

### 5. FAQの追加

1. 左メニューから **FAQ** を選択
2. 新しいFAQを追加:
   - カテゴリー: 適切なカテゴリーを選択
   - 質問: 質問内容
   - 回答: 回答内容（HTMLエディタ）
   - 表示する: ON
3. 保存

---

## フロントエンド連携

DirectusはヘッドレスCMSとして動作するため、フロントエンドフレームワークと組み合わせて使用します。

### Directus API

Directusは自動的にREST APIとGraphQL APIを生成します。

**REST API エンドポイント:**
```
GET /items/pages              # ページ一覧
GET /items/pages/:id          # 個別ページ
GET /items/articles           # 記事一覧
GET /items/navigation         # ナビゲーション
GET /items/site_settings      # サイト設定
GET /items/faq                # FAQ一覧
```

### Next.js連携例

```bash
# Next.jsプロジェクト作成
npx create-next-app@latest my-agent-site

# Directus SDKインストール
npm install @directus/sdk
```

**lib/directus.js:**
```javascript
import { createDirectus, rest } from '@directus/sdk';

const directus = createDirectus('http://localhost:8056').with(rest());

export default directus;
```

**pages/index.js（トップページ）:**
```javascript
import directus from '../lib/directus';
import { readItems, readSingleton } from '@directus/sdk';

export async function getStaticProps() {
  // サイト設定取得
  const settings = await directus.request(
    readSingleton('site_settings')
  );

  // トップページ取得
  const page = await directus.request(
    readItems('pages', {
      filter: { slug: { _eq: 'home' } },
      limit: 1,
    })
  );

  // 注目記事取得
  const articles = await directus.request(
    readItems('articles', {
      filter: { featured: { _eq: true } },
      limit: 3,
    })
  );

  return {
    props: { settings, page: page[0], articles },
    revalidate: 60, // ISR: 60秒ごとに再生成
  };
}

export default function Home({ settings, page, articles }) {
  return (
    <div>
      <header>
        <h1>{settings.site_name}</h1>
        <p>{settings.site_tagline}</p>
      </header>
      
      <main>
        <div dangerouslySetInnerHTML={{ __html: page.content }} />
        
        <section>
          <h2>注目記事</h2>
          {articles.map((article) => (
            <article key={article.id}>
              <h3>{article.title}</h3>
              <p>{article.excerpt}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
```

### Nuxt.js連携例

```bash
# Nuxt.jsプロジェクト作成
npx nuxi init my-agent-site

# Directus SDKインストール
npm install @directus/sdk
```

**composables/useDirectus.js:**
```javascript
import { createDirectus, rest } from '@directus/sdk';

export default function useDirectus() {
  const directus = createDirectus('http://localhost:8056').with(rest());
  return directus;
}
```

**pages/index.vue:**
```vue
<script setup>
import { readItems, readSingleton } from '@directus/sdk';

const directus = useDirectus();

// データ取得
const { data: settings } = await useAsyncData('settings', () =>
  directus.request(readSingleton('site_settings'))
);

const { data: articles } = await useAsyncData('articles', () =>
  directus.request(
    readItems('articles', {
      filter: { featured: { _eq: true } },
      limit: 3,
    })
  )
);
</script>

<template>
  <div>
    <header>
      <h1>{{ settings.site_name }}</h1>
      <p>{{ settings.site_tagline }}</p>
    </header>
    
    <main>
      <section>
        <h2>注目記事</h2>
        <article v-for="article in articles" :key="article.id">
          <h3>{{ article.title }}</h3>
          <p>{{ article.excerpt }}</p>
        </article>
      </section>
    </main>
  </div>
</template>
```

---

## まとめ

### できること

✅ Webサイトのページを管理画面から編集  
✅ ナビゲーションメニューを動的に変更  
✅ ブログ記事を簡単に投稿  
✅ FAQを一元管理  
✅ SEO対策（メタタグ設定）  
✅ 画像管理  
✅ 複数人での編集（権限管理）

### 次のステップ

1. ✅ コレクションをセットアップ
2. ✅ サンプルデータを確認
3. 🚀 フロントエンドアプリケーションを構築
4. 🎨 デザインをカスタマイズ
5. 📱 レスポンシブ対応
6. 🔍 SEO最適化

---

## 参考リンク

- [Directus公式ドキュメント](https://docs.directus.io/)
- [Directus SDK](https://docs.directus.io/guides/sdk/getting-started.html)
- [Next.js + Directus](https://docs.directus.io/guides/headless-cms/live-preview/nextjs.html)
- [Nuxt + Directus](https://docs.directus.io/guides/headless-cms/live-preview/nuxt.html)

---

**作成日**: 2025-10-25  
**バージョン**: 1.0

