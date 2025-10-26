# 人材紹介エージェントサイト - Next.js + TypeScript

DirectusからデータをfetchしてWebサイトを生成するNext.jsプロジェクトです。

## 🚀 クイックスタート

### 1. 依存関係をインストール

```bash
npm install
```

### 2. 開発サーバーを起動

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開く

### 3. 静的サイトをビルド

```bash
npm run build
```

ビルドされたファイルは `out/` ディレクトリに生成されます。

## 📁 プロジェクト構成

```
site-generator/
├── app/
│   ├── layout.tsx          # レイアウト（ヘッダー・フッター）
│   ├── page.tsx            # トップページ
│   ├── [slug]/
│   │   └── page.tsx        # 動的ページ（会社概要、サービスなど）
│   ├── articles/
│   │   └── [slug]/
│   │       └── page.tsx    # 記事詳細ページ
│   └── globals.css         # グローバルCSS
├── lib/
│   └── directus.ts         # Directus API関数
├── types/
│   └── directus.ts         # TypeScript型定義
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🎯 機能

### 実装済み

✅ TypeScript完全対応  
✅ Directus APIからデータ取得  
✅ 静的サイト生成（SSG）  
✅ 動的ルーティング  
✅ レスポンシブデザイン  
✅ SEO対応  

### 対応ページ

- **トップページ** (`/`)
- **静的ページ** (`/about`, `/services`, `/contact`, etc.)
- **記事詳細** (`/articles/[slug]`)

## 🔧 環境変数

`.env.local` を作成して設定:

```bash
DIRECTUS_URL=http://localhost:8056
```

## 📝 開発の流れ

### 1. Directusでコンテンツを編集

```
http://localhost:8056
```

### 2. 開発サーバーで確認

```bash
npm run dev
# → http://localhost:3000
```

### 3. 静的サイトをビルド

```bash
npm run build
```

## 📦 デプロイ

### Vercel（推奨）

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# out/ ディレクトリをNetlifyにデプロイ
```

### その他のホスティング

`out/` ディレクトリの内容を任意のWebサーバーにアップロード

## 🎨 カスタマイズ

### スタイルを変更

`app/globals.css` を編集

### 新しいページを追加

1. Directusで新しいページを作成
2. スラッグを設定（例：`company`）
3. 自動的に `/company` でアクセス可能

### 型定義を追加

`types/directus.ts` に追加

## 📚 技術スタック

- **Next.js 14** - Reactフレームワーク
- **TypeScript** - 型安全性
- **Directus** - ヘッドレスCMS
- **CSS** - スタイリング

## 🐛 トラブルシューティング

### データが取得できない

1. Directusが起動しているか確認
   ```bash
   curl http://localhost:8056/items/pages
   ```

2. Directusのパブリック権限を確認
   - Settings → Roles & Permissions → Public
   - Pages, Articles, Navigation, Site Settingsに読み取り権限を付与

### ビルドエラー

```bash
# キャッシュをクリア
rm -rf .next
npm run build
```

## 📖 参考リンク

- [Next.js Documentation](https://nextjs.org/docs)
- [Directus Documentation](https://docs.directus.io/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

