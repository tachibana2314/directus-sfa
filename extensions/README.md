# Directus Extensions（拡張機能）

このディレクトリはDirectusのカスタム拡張機能を管理するためのものです。

## 📦 拡張機能の種類

Directusでは以下の拡張機能をGit管理できます：

### 1. **Interfaces（インターフェース）**
フィールドの入力UIをカスタマイズ
```
extensions/interfaces/my-custom-input/
```

### 2. **Displays（ディスプレイ）**
フィールドの表示方法をカスタマイズ
```
extensions/displays/my-custom-display/
```

### 3. **Layouts（レイアウト）**
コレクションの表示レイアウトをカスタマイズ
```
extensions/layouts/my-custom-layout/
```

### 4. **Modules（モジュール）**
サイドバーに新しいモジュールを追加
```
extensions/modules/my-custom-module/
```

### 5. **Panels（パネル）**
ダッシュボードのパネルをカスタマイズ
```
extensions/panels/my-custom-panel/
```

### 6. **Hooks（フック）**
イベント駆動のサーバーサイドロジック
```
extensions/hooks/my-custom-hook/
```

### 7. **Endpoints（エンドポイント）**
カスタムAPIエンドポイントを追加
```
extensions/endpoints/my-custom-endpoint/
```

### 8. **Operations（オペレーション）**
Flowsで使用できるカスタムオペレーション
```
extensions/operations/my-custom-operation/
```

### 9. **Bundles（バンドル）**
複数の拡張機能をまとめて管理
```
extensions/bundles/my-bundle/
```

## 🚀 使い方

### 拡張機能の作成

```bash
# Directus CLIを使用して新しい拡張機能を作成
npx create-directus-extension@latest

# または手動で作成
mkdir -p extensions/hooks/log-activity
```

### 拡張機能の有効化

1. 拡張機能をこのディレクトリに配置
2. Dockerコンテナを再起動
```bash
docker compose restart directus
```

## 📋 サンプル: カスタムフック

```javascript
// extensions/hooks/log-activity/index.js
export default ({ filter, action }) => {
  filter('items.create', (input, { collection }) => {
    console.log(`New item created in ${collection}`);
    return input;
  });

  action('items.create', ({ collection, key }) => {
    console.log(`Item ${key} created in ${collection}`);
  });
};
```

## 📋 サンプル: カスタムエンドポイント

```javascript
// extensions/endpoints/health-check/index.js
export default (router) => {
  router.get('/', (req, res) => {
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
    });
  });
};
```

## 🔧 TypeScript対応

```typescript
// extensions/hooks/my-hook/index.ts
import { defineHook } from '@directus/extensions-sdk';

export default defineHook(({ filter, action }) => {
  filter('items.create', (input) => {
    // カスタムロジック
    return input;
  });
});
```

## 📚 参考リンク

- [Directus Extensions 公式ドキュメント](https://docs.directus.io/extensions/)
- [Extension SDK](https://docs.directus.io/extensions/creating-extensions.html)
- [Community Extensions](https://github.com/directus-community/awesome-directus)

## 💡 ヒント

### Hot Reload
開発時は`EXTENSIONS_AUTO_RELOAD=true`を環境変数に設定すると、拡張機能の変更が自動的に反映されます。

### デバッグ
```bash
# Directusログを確認
docker compose logs -f directus
```

### パッケージの管理
拡張機能に依存パッケージがある場合：
```bash
cd extensions/hooks/my-hook
npm install
```

