# Next.js Website用 ロール・権限設定ガイド

Next.jsサイトから安全にDirectusにアクセスするための専用ロールと権限を設定します。

## 📋 設定手順（5分で完了）

### 1. Directus管理画面にログイン

```
URL: http://localhost:8056/admin
Email: admin@example.com
Password: password
```

### 2. ロールの作成

1. 左サイドバーの **Settings（設定）** をクリック
2. **Roles & Permissions（ロールと権限）** を選択
3. 右上の **「+」ボタン** をクリック
4. 以下の情報を入力：

```
ロール名: Next.js Website
アイコン: web
説明: Role for Next.js website with limited permissions
Admin Access: OFF
App Access: OFF
```

5. **保存** をクリック

### 3. 権限の設定

作成した **Next.js Website** ロールをクリックし、以下のコレクションに権限を設定：

#### 📖 読み取り権限（Read）

以下のコレクションに **Read（読み取り）** 権限を付与：

- ✅ `pages`（ページ）
- ✅ `articles`（記事）
- ✅ `navigation`（ナビゲーション）
- ✅ `site_settings`（サイト設定）
- ✅ `faq`（よくある質問）
- ✅ `content_blocks`（コンテンツブロック）

**設定方法:**
1. 各コレクション名をクリック
2. **Read** のアイコンをクリックしてONにする
3. **Fields（フィールド）**: `All Fields` を選択
4. **Permissions**: 制限なし（空欄のまま）
5. 保存

#### ✍️ 作成権限（Create）

以下のコレクションに **Create（作成）** 権限を付与：

- ✅ `candidates`（候補者）
- ✅ `form_submissions`（フォーム送信）

**設定方法:**
1. 各コレクション名をクリック
2. **Create** のアイコンをクリックしてONにする
3. **Fields**: `All Fields` を選択
4. **Permissions**: 制限なし（空欄のまま）
5. 保存

### 4. ユーザーの作成

1. 左サイドバーの **Settings** → **Users & Roles** を開く
2. 右上の **「+ Create User」** をクリック
3. 以下の情報を入力：

```
Email: nextjs@website.example.com
Password: （自動生成または任意のパスワード）
First Name: Next.js
Last Name: Website
Role: Next.js Website（先ほど作成したロール）
Status: Active
Description: Automated user for Next.js website API access
```

4. **保存** をクリック

### 5. 静的トークンの生成

1. 作成した **nextjs@website.example.com** ユーザーをクリック
2. **Token** タブを開く
3. **Generate Token** をクリック
4. 生成されたトークンをコピー（⚠️ このトークンは一度しか表示されません）

## 🔧 Next.js環境変数の設定

### docker-compose.yml に追加

```yaml
services:
  nextjs:
    environment:
      NEXT_PUBLIC_DIRECTUS_URL: http://directus:8055
      NEXT_PUBLIC_DIRECTUS_EXTERNAL_URL: http://localhost:8056
      DIRECTUS_STATIC_TOKEN: ここに先ほどコピーしたトークンを貼り付け
```

### 環境変数ファイル（オプション）

`.env.local` を作成してトークンを管理することもできます：

```bash
# websites/.env.local
NEXT_PUBLIC_DIRECTUS_URL=http://directus:8055
NEXT_PUBLIC_DIRECTUS_EXTERNAL_URL=http://localhost:8056
DIRECTUS_STATIC_TOKEN=your_token_here
```

## 💻 Next.jsコードでの使用方法

### APIルートでの使用

```typescript
// websites/app/api/register/route.ts
import { NextResponse } from 'next/server';

const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL || 'http://directus:8055';
const DIRECTUS_TOKEN = process.env.DIRECTUS_STATIC_TOKEN;

export async function POST(request: Request) {
  const body = await request.json();

  const response = await fetch(`${DIRECTUS_URL}/items/candidates`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${DIRECTUS_TOKEN}`,
    },
    body: JSON.stringify(body),
  });

  // ...
}
```

### Server Componentでの使用

```typescript
// websites/app/page.tsx
import { fetchFromDirectus } from '@/lib/directus';

export default async function HomePage() {
  const DIRECTUS_TOKEN = process.env.DIRECTUS_STATIC_TOKEN;
  
  const pages = await fetch(`${DIRECTUS_URL}/items/pages`, {
    headers: {
      'Authorization': `Bearer ${DIRECTUS_TOKEN}`,
    },
  }).then(res => res.json());

  // ...
}
```

## ✅ 設定された権限まとめ

| コレクション | Read | Create | Update | Delete |
|------------|------|--------|--------|--------|
| pages | ✅ | ❌ | ❌ | ❌ |
| articles | ✅ | ❌ | ❌ | ❌ |
| navigation | ✅ | ❌ | ❌ | ❌ |
| site_settings | ✅ | ❌ | ❌ | ❌ |
| faq | ✅ | ❌ | ❌ | ❌ |
| content_blocks | ✅ | ❌ | ❌ | ❌ |
| **candidates** | ❌ | ✅ | ❌ | ❌ |
| **form_submissions** | ❌ | ✅ | ❌ | ❌ |

## 🔒 セキュリティのポイント

### ✅ 良い点

- 読み取り専用のコレクションには Create/Update/Delete 権限なし
- 候補者データは作成のみ可能（編集・削除不可）
- Admin Access / App Access は無効
- 専用ユーザーで権限を分離

### ⚠️ 注意事項

1. **トークンの管理**
   - トークンは環境変数で管理
   - Gitにコミットしない（.gitignoreに含める）
   - 本番環境では異なるトークンを使用

2. **定期的な見直し**
   - 不要になったロール・ユーザーは削除
   - トークンの定期的な更新を検討

3. **監査ログ**
   - Directusの監査ログで不正なアクセスを監視

## 🧪 動作確認

### 1. 登録フォームのテスト

```bash
# ブラウザで開く
http://localhost:3000/register

# フォームに必要事項を入力して送信
# 成功メッセージが表示されることを確認
```

### 2. Directusで確認

```bash
# Directus管理画面で Candidates コレクションを開く
http://localhost:8056/admin/content/candidates

# 登録したデータが表示されることを確認
```

### 3. 権限エラーのテスト

```bash
# 更新や削除を試みてエラーが返ることを確認（APIレベル）
```

## 📚 関連ドキュメント

- [Directus Roles & Permissions](https://docs.directus.io/user-guide/user-management/users-roles-permissions.html)
- [Directus Static Tokens](https://docs.directus.io/reference/authentication.html#static-tokens)
- [Next.js Environment Variables](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)

## 🆘 トラブルシューティング

### トークンが使えない

- トークンが正しくコピーされているか確認
- ユーザーのステータスが Active になっているか確認
- ロールの権限が正しく設定されているか確認

### 403 Forbidden エラー

- ロールに必要な権限が付与されているか確認
- `Authorization` ヘッダーが正しく設定されているか確認
- トークンの有効期限が切れていないか確認

### 登録フォームが動かない

- Next.jsコンテナが起動しているか確認: `docker compose ps`
- 環境変数が正しく設定されているか確認
- Directusコンテナが起動しているか確認
- ブラウザのコンソールでエラーを確認

