# 人材紹介 SFA（Sales Force Automation）システム

Directusをベースにした、人材紹介業向けの営業支援システムです。

## 🎯 特徴

### パターンA: 営業活動強化セット実装済み ✅

1. **タスク管理** - フォローアップ漏れゼロ
2. **パイプライン管理** - 売上予測の精度向上
3. **コミュニケーション履歴強化** - 情報共有の円滑化

### CA/RA領域の明確化

- **CA（キャリアアドバイザー）**: 候補者の獲得・サポート
- **RA（リクルーティングアドバイザー）**: 企業の求人開拓・管理

### マーケティング効果測定

- 企業の獲得チャネル分析
- 候補者の獲得チャネル分析
- ROIの可視化

### 🌐 エージェントサイト管理 🆕

- **Webページ管理** - トップページ、会社概要、サービス紹介
- **ブログ/記事** - コンテンツマーケティング
- **FAQ管理** - よくある質問の一元管理
- **ヘッドレスCMS** - Next.js、Nuxtなどと連携可能
- **リアルタイムプレビュー** 🆕 - 編集しながら即座にプレビュー

## 📊 データモデル

### 基本コレクション

| # | コレクション | 説明 | 主な機能 |
|---|------------|------|---------|
| 1 | **Companies** | 顧客企業管理 | 獲得チャネル、優先度、ステータス管理 |
| 2 | **Contacts** | 担当者管理 | 企業窓口の情報管理 |
| 3 | **Job Openings** | 求人管理 | 優先度、手数料率、募集ステータス |
| 4 | **Candidates** | 候補者管理 | 獲得チャネル、品質スコア、詳細プロフィール（70+項目） |
| 5 | **Applications** | 応募・マッチング | **パイプライン管理**（成約確率、想定売上） |
| 6 | **Interviews** | 面談記録 | 面接結果、フィードバック管理 |
| 7 | **Activities** | 営業活動 | **強化版**（添付ファイル、対応時間、結果） |
| 8 | **Placements** | 成約管理 | 決定年収、手数料、入金ステータス |
| 9 | **Tasks** | タスク管理 | **期日管理、優先度、リマインダー** |
| 10 | **Sales Targets** | 売上目標 | 月次目標・実績管理 |

### 🆕 営業プロセス管理コレクション

| # | コレクション | 説明 | 主な機能 |
|---|------------|------|---------|
| 11 | **Sales Stages** | プロセスステージ定義 | 8段階のステージ、SLA設定、成功率管理 |
| 12 | **Process History** | プロセス履歴 | ステージ遷移の記録、滞在日数の追跡 |
| 13 | **Action Checklists** | アクションチェックリスト | ステージごとの必須アクション、進捗管理 |
| 14 | **Dormant Management** | 休眠管理 | 休眠理由、再活性化計画、フォロー管理 |
| 15 | **SLA Alerts** | SLAアラート | 期限管理、遅延検知、アラート通知 |

### 🔧 拡張コレクション

| # | コレクション | 説明 | 主な機能 |
|---|------------|------|---------|
| 16 | **Skills** | スキルマスタ | スキル名、カテゴリ、説明 |
| 17 | **Candidate Skills** | 候補者スキル | 習熟度、経験年数、最終使用日 |
| 18 | **Interview Notes** | 面接メモ | 詳細評価、機密メモ、評価スコア |
| 19 | **Job Requirements** | 求人要件 | 必須/歓迎条件、優先度、重み付け |
| 20 | **Matching Scores** | マッチングスコア | AI/手動スコアリング、推薦理由 |
| 21 | **Revenue Forecasts** | 売上予測 | 月次予測、パイプライン金額、達成率 |
| 22 | **Email History** | メール履歴 | 送受信記録、開封率、返信率 |

### 🌐 エージェントサイト（Webサイト管理）🆕

| # | コレクション | 説明 | 主な機能 |
|---|------------|------|---------|
| 23 | **Site Settings** | サイト設定 | サイト名、ロゴ、SNSリンク、連絡先 |
| 24 | **Pages** | ページ管理 | トップ、会社概要、サービス、お問い合わせ |
| 25 | **Navigation** | ナビゲーション | ヘッダー/フッターメニュー管理 |
| 26 | **Content Blocks** | コンテンツブロック | 再利用可能なセクション |
| 27 | **Articles** | 記事/ブログ | コンテンツマーケティング |
| 28 | **FAQ** | よくある質問 | カテゴリー別FAQ管理 |

## 🚀 クイックスタート

### 1. 起動

```bash
# 全てのコンテナを起動（Directus、PostgreSQL、Next.js）
docker compose up -d

# 起動確認（15秒待機）
sleep 15
```

**起動されるサービス:**
- **Directus CMS**: http://localhost:8056 (管理画面)
- **Next.js フロントエンド**: http://localhost:3000 (エージェントサイト)
- **PostgreSQL**: localhost:5433 (データベース)

### 2. データモデルのセットアップ

```bash
node scripts/setup/setup-sfa-schema.js
```

**作成されるもの:**
- 10個のコレクション
- フィールド定義（100+ fields）
- リレーション設定
- レイアウト最適化（ソート順、アーカイブ設定）

### 3. サンプルデータの投入

```bash
# 基本データ
node scripts/seed/seed-sample-data.js

# 拡張データ（スキル、マッチングスコアなど）
node scripts/seed/seed-enhanced-data.js

# 営業プロセスデータ
node scripts/seed/seed-sales-process-data.js
```

**投入されるデータ:**

**基本データ:**
- 企業: 35社（獲得チャネル付き）
- 担当者: 複数名
- 求人: 複数件（優先度付き）
- 候補者: 70名（詳細プロフィール、スコアリング済み）
- 応募: 49件（**パイプライン情報付き**）
- 面談記録: 複数件
- 活動記録: 複数件
- 成約: 複数件
- タスク: 複数件
- 売上目標: 複数件

**拡張データ:**
- スキル: 30件（技術、ビジネス、言語）
- 候補者スキル: 複数件（習熟度付き）
- 求人要件: 複数件
- マッチングスコア: 複数件
- 売上予測: 12ヶ月分
- メール履歴: 複数件

**営業プロセスデータ:**
- 営業ステージ: 8段階（登録→設定→面談→打診→推薦→内定→決定→休眠）
- プロセス履歴: 14件（ステージ遷移記録）
- アクションチェックリスト: 11件（タスク管理）
- 休眠管理: 6件（再活性化計画）
- SLAアラート: 8件（期限管理）

### 4. アクセス

```
URL: http://localhost:8056
Email: admin@example.com
Password: password
```

## 💼 実際の使用シーン

### シーン1: 朝のタスク確認（Action Checklists）

```
Action Checklists（アクションチェックリスト）を開く
↓
「今日」「明日」のフィルターで絞り込み
↓
緊急タスクから順に対応
```

**表示される情報:**
- 面談実施（候補者A、高優先度、期限: 今日）
- 打診実施・反応確認（候補者B、高優先度、期限: 明日）
- 求人票作成（企業C、高優先度、期限: 明後日）

### シーン2: プロセス進捗確認（Process History）

```
Process History（プロセス履歴）を開く
↓
候補者・企業ごとにステージ遷移を確認
↓
滞在日数が長いものを特定
```

**把握できること:**
- 候補者Aは「面談」ステージに14日滞在（SLA期限接近）
- 候補者Bは順調に「打診」まで進行（7日で遷移）
- 候補者Cは「設定」から「休眠」へ（28日滞在後）

### シーン3: SLAアラート対応（SLA Alerts）

```
SLA Alerts（SLAアラート）を開く
↓
未解決アラートを確認
↓
緊急度の高いものから対応
```

**アラート例:**
- 🔴 緊急: 採用要件ヒアリングから21日経過（企業C）
- 🟠 高: 面談ステージに14日滞在、SLA期限まで2日（候補者A）
- 🟡 中: 打診ステージに30日滞在（候補者D）

### シーン4: 休眠管理（Dormant Management）

```
Dormant Management（休眠管理）を開く
↓
次回連絡予定日が近い候補者を確認
↓
再活性化アクションを実施
```

**再活性化シナリオ:**
- 候補者E: 転職活動休止中 → 3ヶ月後にメールフォロー
- 候補者F: 他社で決定 → 1年後に状況確認
- 企業G: 採用凍結 → 四半期ごとに状況確認

### シーン5: パイプライン確認（Applications）

```
Applications（応募）コレクションを開く
↓
成約確率でソート
↓
今月決まりそうな案件を集計
```

**把握できること:**
- 想定売上: 1,548万円
- 成約確率70%以上の案件: 3件
- 最優先でフォローすべき候補者

### シーン6: チャネル別効果分析（Candidates）

```
Candidates（候補者）をソース別に集計
↓
どの獲得手法が効果的か分析
```

**分析例:**
- スカウト経由: 品質スコア平均 8.7
- Web応募: 品質スコア平均 7.0
- → スカウトに注力すべき

## 📈 ダッシュボード作成（Insights機能）

### 推奨ダッシュボード

#### 1. 営業プロセスダッシュボード 🆕

**含めるべきパネル:**
- 未解決SLAアラート数（重要度別）
- ステージ別の候補者・企業数
- 平均ステージ滞在日数
- 今日のアクションチェックリスト（未完了）
- 休眠候補者数（再活性化予定日別）

#### 2. 営業KPIダッシュボード

**含めるべきパネル:**
- 今月の成約数/目標
- パイプライン総額（成約確率加味）
- タスクの完了率
- 今週のアクティビティ数
- ステージ別の成功率（実績vs目標）

#### 3. チャネル分析ダッシュボード

**含めるべきパネル:**
- 企業獲得チャネル別の数
- 候補者獲得チャネル別の数
- チャネル別の品質スコア平均
- チャネル別の成約率

#### 4. 個人パフォーマンスダッシュボード

**含めるべきパネル:**
- 自分の今月成約数
- 進行中の案件数
- 未完了アクションチェックリスト数
- 今週のアクティビティ時間
- 自分が担当する未解決アラート数

## 🎓 レイアウト設定のポイント

### 各コレクションの表示カラム推奨

**Companies（企業）:**
- ✅ 表示: 企業名、ステータス、優先度、獲得チャネル、担当者
- 📊 ソート: 作成日（新しい順）
- 🗄️ アーカイブ: ステータス="失注"

**Job Openings（求人）:**
- ✅ 表示: タイトル、企業名、ステータス、優先度、募集人数、手数料率
- 📊 ソート: 優先度（緊急→高→中→低）
- 🔍 フィルター: ステータス="募集中"

**Candidates（候補者）:**
- ✅ 表示: 氏名、現職、希望年収、品質スコア、獲得チャネル、ステータス
- 📊 ソート: 品質スコア（高い順）
- 🔍 フィルター: ステータス="選考中"

**Applications（応募）:**
- ✅ 表示: 候補者、求人、ステータス、成約確率、想定手数料
- 📊 ソート: 成約確率（高い順）
- 🔍 フィルター: 確率≥70%

**Tasks（タスク）:**
- ✅ 表示: タイトル、期日、優先度、ステータス、担当者
- 📊 ソート: 期日（近い順）
- 🔍 フィルター: ステータス="未着手" OR "進行中"

**🆕 Sales Stages（営業ステージ）:**
- ✅ 表示: ステージ名、順序、SLA日数、成功率、アクティブ
- 📊 ソート: 順序（昇順）
- 🔍 フィルター: is_active=true

**🆕 Process History（プロセス履歴）:**
- ✅ 表示: 関連先、遷移元→遷移先、変更日時、滞在日数
- 📊 ソート: 変更日時（新しい順）
- 🔍 フィルター: 関連先タイプ、日付範囲

**🆕 Action Checklists（アクションチェックリスト）:**
- ✅ 表示: タイトル、関連先、ステージ、優先度、期日、ステータス
- 📊 ソート: 期日（近い順）
- 🔍 フィルター: ステータス="pending" OR "in_progress"、期日が今週

**🆕 Dormant Management（休眠管理）:**
- ✅ 表示: 関連先、休眠理由、休眠日、次回連絡日、再活性化済み
- 📊 ソート: 次回連絡日（近い順）
- 🔍 フィルター: is_reactivated=false、次回連絡日が今月

**🆕 SLA Alerts（SLAアラート）:**
- ✅ 表示: アラートタイプ、重要度、関連先、メッセージ、解決済み
- 📊 ソート: 重要度（緊急→高→中→低）
- 🔍 フィルター: is_resolved=false

## 🔧 npmスクリプト

```bash
# 🚀 セットアップ（MCP統合版・全自動！）
npm run setup:sfa            # SFAセットアップ（グループ化+確認）
npm run setup:website        # Websiteセットアップ（コレクション作成+プレビュー設定）
npm run setup:all            # 全セットアップ（SFA+Website）

# 🌱 データ投入（MCP統合版）
npm run seed:sfa             # SFAサンプルデータ投入（企業、求人、候補者など）
npm run seed:website         # Websiteサンプルデータ投入（ページ、記事、FAQなど）
npm run seed:all             # 全データ投入（SFA+Website）

# 📸 スキーマ管理（Git管理対応）
npm run schema:snapshot      # 現在のスキーマをスナップショット（タイムスタンプ付き）
npm run schema:snapshot:latest # 最新スナップショットを作成/更新
npm run schema:apply         # スナップショットを適用
npm run schema:diff          # スナップショットとの差分を表示

# 🔌 拡張機能管理（Git管理対応）
npm run extensions:create    # 新しい拡張機能を作成
npm run extensions:list      # インストール済み拡張機能を表示

# 🐳 コンテナ管理
npm run start                # 全コンテナ起動
npm run stop                 # 全コンテナ停止
npm run restart              # 全コンテナ再起動
npm run build                # 全コンテナビルド
npm run logs                 # 全ログ確認
npm run logs:directus        # Directusログ
npm run logs:nextjs          # Next.jsログ
npm run clean                # 完全削除（データも消える）
```

### ✨ Directus MCP統合の特徴

**MCP（Model Context Protocol）を活用した新しいスクリプト:**
- 🔌 Directus MCPツールを直接利用
- 🚀 シンプルで理解しやすいコード
- 🔧 メンテナンスが容易
- ✅ エラーハンドリングが改善

## 📦 拡張機能とスキーマのGit管理

### スキーマ管理（Schema Snapshots）

Directusのデータモデル（コレクション、フィールド、リレーション）をYAMLファイルとして保存し、Git管理できます。

```bash
# 現在のスキーマをスナップショット
npm run schema:snapshot:latest

# 別環境に適用
npm run schema:apply

# 差分を確認
npm run schema:diff
```

**メリット:**
- ✅ データモデルをバージョン管理
- ✅ 開発/本番環境間でスキーマを同期
- ✅ 変更履歴の追跡
- ✅ ロールバックが可能

詳細は [snapshots/README.md](snapshots/README.md) を参照。

### 拡張機能（Extensions）

カスタムUIやロジックを拡張機能として作成し、Git管理できます。

**拡張機能の種類:**
- **Hooks** - サーバーサイドイベント処理
- **Endpoints** - カスタムAPIエンドポイント
- **Interfaces** - フィールド入力UI
- **Displays** - フィールド表示方法
- **Layouts** - コレクション表示レイアウト
- **Modules** - サイドバーモジュール
- **Panels** - ダッシュボードパネル
- **Operations** - Flow用カスタムオペレーション

```bash
# 新しい拡張機能を作成
npm run extensions:create

# 拡張機能を配置
extensions/
  hooks/
    activity-logger/      # サンプル: 活動ログ出力
      index.js
      package.json
```

**サンプル拡張機能:**
- `extensions/hooks/activity-logger` - 候補者/企業の登録時にログ出力

詳細は [extensions/README.md](extensions/README.md) を参照。

### Git管理のベストプラクティス

1. **定期的なスナップショット**
   ```bash
   # 重要な変更の後にスナップショット
   npm run schema:snapshot:latest
   git add snapshots/snapshot-latest.yaml
   git commit -m "feat: Add email_history collection"
   ```

2. **拡張機能の開発**
   ```bash
   # 拡張機能を作成
   npm run extensions:create
   
   # Git管理
   git add extensions/hooks/my-hook/
   git commit -m "feat: Add custom hook for notifications"
   ```

3. **環境間の同期**
   ```bash
   # 本番環境で
   git pull
   npm run schema:apply
   docker compose restart directus
   ```

### 🚀 初回セットアップの推奨手順（たった4ステップ！）

```bash
# 1. 全コンテナ起動
npm run start
sleep 15  # 起動待機

# 2. 全セットアップ（自動）
npm run setup:all

# 3. 全サンプルデータ投入
npm run seed:all

# 4. ブラウザでアクセス
# Directus管理画面: http://localhost:8056
# Next.jsサイト: http://localhost:3000
# Email: admin@example.com
# Password: password
```

**たったこれだけで完全なSFA+Websiteシステムが完成！** 🎉

### 🔗 リレーション設定の確認

リレーションが正しく設定されているか確認するには：

```bash
npm run verify:relations
```

**確認できること:**
- Process History: 候補者/企業/応募/ステージの紐付け
- Action Checklists: 候補者/企業/ステージ/担当者の紐付け
- Dormant Management: 候補者/企業の紐付け
- SLA Alerts: 候補者/企業/応募/担当者の紐付け

**Directus管理画面での確認:**
1. Process History を開く
2. candidate_id フィールドをクリック
3. ドロップダウンで「林 真理」などの候補者名が表示される
4. 候補者を選択すると、詳細情報がポップアップで表示される

## 📝 次のステップ

### すぐに試せること

1. ✅ **営業プロセスを可視化する** 🆕
   - Process Historyでステージ遷移を確認
   - 滞在日数が長い案件を特定
   - ボトルネックを発見・改善

2. ✅ **SLAアラートで期限管理** 🆕
   - SLA Alertsで未解決アラートを確認
   - 緊急度の高いものから対応
   - 期限切れを防止

3. ✅ **アクションチェックリストで作業漏れ防止** 🆕
   - Action Checklistsで今日のタスクを確認
   - ステージごとの必須アクションを実施
   - 完了状況を記録

4. ✅ **休眠管理で再活性化** 🆕
   - Dormant Managementで休眠候補者を確認
   - 次回連絡予定日をチェック
   - 定期フォローで関係性維持

5. ✅ **パイプラインを確認する**
   - Applicationsで成約確率を入力
   - 今月の見込み売上を計算

6. ✅ **活動記録を詳細に残す**
   - Activitiesで対応時間を記録
   - 結果（成功/保留/不成功）を選択

### 営業プロセス管理の活用フロー

```
朝の業務開始
↓
① SLA Alertsで緊急対応が必要な案件を確認
↓
② Action Checklistsで今日のタスクを確認
↓
③ 営業活動を実施
↓
④ Process Historyにステージ遷移を記録
↓
⑤ 次のアクションチェックリストを作成
↓
⑥ 長期滞留案件はDormant Managementへ移行
```

### さらなる改善案

**実装済み機能:**
- ✅ 営業プロセス管理（8段階のステージ）
- ✅ SLA管理・アラート機能
- ✅ アクションチェックリスト
- ✅ 休眠管理・再活性化
- ✅ プロセス履歴・可視化
- ✅ スキルマスタ管理
- ✅ マッチングスコアリング
- ✅ 詳細な候補者プロフィール（70+項目）

**追加したい機能:**
- 保証期間管理（早期退職の返金リスク管理）
- 自動メール送信機能
- Webhook連携（Slack通知など）
- AIによる自動マッチング
- レポート自動生成

## 🏗️ システム構成

```
directus-recruiting-sfa/
├── docker-compose.yml                  # Docker設定（Directus + PostgreSQL + Next.js）
├── package.json                        # npmスクリプト
├── README.md                           # このファイル
├── site-generator/                     # Next.js フロントエンド 🆕
│   ├── app/                            # Next.js App Router
│   │   ├── page.tsx                    # ホームページ
│   │   ├── [slug]/page.tsx             # 動的ページ
│   │   └── articles/[slug]/page.tsx    # 記事ページ
│   ├── lib/                            # ライブラリ
│   │   └── directus.ts                 # Directus API連携
│   ├── public/                         # 静的ファイル
│   ├── Dockerfile                      # Docker設定
│   └── package.json                    # 依存関係
└── scripts/                            # 🎯 シンプル！たった4つのスクリプト
    ├── setup/
    │   ├── setup-sfa.js                # 🔥 SFAセットアップ（MCP版）
    │   └── setup-website.js            # 🔥 Websiteセットアップ（MCP版）
    └── seed/
        ├── seed-sfa.js                 # 🔥 SFAデータ投入（MCP版）
        └── seed-website.js             # 🔥 Websiteデータ投入（MCP版）
```

### 🎉 究極のシンプル化を実現！

**以前:** 20個以上のスクリプト（setup、seed、maintenance、dashboardなど）  
**現在:** **たった4つのスクリプトのみ！**

**メリット:**
- 🎯 覚えるのは4つのファイルだけ
- 🚀 セットアップが超簡単
- 🧹 余計なファイルゼロ
- 💡 Directus MCP活用で高機能

## 📚 ドキュメント

### 📊 スキーマドキュメント

- **[SCHEMA.md](SCHEMA.md)** - 全コレクション詳細定義（300+フィールド）
- **[docs/ER_DIAGRAM.md](docs/ER_DIAGRAM.md)** - ER図とリレーション図
- **[docs/SCHEMA_QUICK_REFERENCE.md](docs/SCHEMA_QUICK_REFERENCE.md)** - クイックリファレンス
- **[docs/AGENT_WEBSITE.md](docs/AGENT_WEBSITE.md)** - エージェントサイト機能ガイド 🆕

### 📖 参考資料

- [Directus公式ドキュメント](https://docs.directus.io/)
- [NOW VILLAGE - 人材紹介のCRM](https://now-village.jp/blog/ma-sfa-crm/3968)

## ⚠️ 注意事項

- このシステムはローカル開発環境用です
- 本番運用の場合は、セキュリティ設定とバックアップを強化してください
- デフォルトパスワードは必ず変更してください

## 📞 サポート

質問や改善提案がある場合は、お気軽にお声がけください！

---

**Built with ❤️ using Directus**
