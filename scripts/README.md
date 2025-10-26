## 🚀 使い方

### セットアップ（初回のみ）

```bash
# 全部まとめて
npm run setup:all

# または個別に
npm run setup:sfa      # SFAのみ
npm run setup:website  # Websiteのみ
```

### データ投入

```bash
# 全部まとめて
npm run seed:all

# または個別に
npm run seed:sfa       # SFAデータのみ
npm run seed:website   # Websiteデータのみ
```

## ✨ Directus MCP活用

すべてのスクリプトは**Directus MCP（Model Context Protocol）**を使用しています：

- 🔌 DirectusのAPIと直接連携
- 🚀 シンプルで読みやすいコード
- 🔧 メンテナンスが容易
- ✅ エラーハンドリングが改善

## 📋 各スクリプトの詳細

### setup-sfa.js
- SFAコレクションのグループ化
- コレクション設定の確認
- 所要時間: 約10秒

### setup-website.js
- Webサイト用コレクションの作成（Pages, Articles, Navigation, Site Settings, FAQ, Forms, Redirects）
- プレビュー機能の設定
- Visual Editorの有効化
- 所要時間: 約30秒

### seed-sfa.js
- 企業（5社）
- 求人（4件）
- 候補者（5名）
- 営業ステージ（10件）
- スキルマスター（10件）
- 所要時間: 約15秒

### seed-website.js
- ページ（4件）
- 記事（2件）
- ナビゲーション（4件）
- FAQ（4件）
- サイト設定（1件）
- 所要時間: 約10秒

## 🔧 環境変数

すべてのスクリプトは以下の環境変数を使用します：

```bash
DIRECTUS_URL=http://localhost:8056
DIRECTUS_ADMIN_TOKEN=admin-token
```

Docker Composeで起動している場合、これらは自動的に設定されます。

## 💡 ヒント

### スクリプトが失敗した場合

1. Directusが起動しているか確認
   ```bash
   docker compose ps
   ```

2. 環境変数を確認
   ```bash
   echo $DIRECTUS_URL
   echo $DIRECTUS_ADMIN_TOKEN
   ```

3. スクリプトを再実行
   - スクリプトは冪等性があるため、何度実行しても安全です

### カスタマイズ

各スクリプトは独立しているため、必要に応じて編集できます：
- データ量の調整
- フィールドの追加/削除
- 初期値の変更

## 📚 詳細情報

詳しくは [README.md](../README.md) をご覧ください。
