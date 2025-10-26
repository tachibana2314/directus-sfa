# 📋 スキーマクイックリファレンス

## 📊 コレクション一覧（22個）

| # | コレクション | 日本語名 | 領域 | 主要フィールド数 |
|---|-------------|----------|------|----------------|
| 1 | Companies | 顧客企業 | 🏢 RA | 17 |
| 2 | Contacts | 担当者 | 📞 基本 | 12 |
| 3 | Job_Openings | 求人 | 📋 RA | 18 |
| 4 | Candidates | 候補者 | 👤 CA | **90+** |
| 5 | Applications | 応募 | 🤝 マッチング | 11 |
| 6 | Interviews | 面談 | 🗣️ マッチング | 10 |
| 7 | Activities | 活動記録 | 📞 営業 | 13 |
| 8 | Placements | 成約 | ✅ 営業 | 12 |
| 9 | Tasks | タスク | ✓ 営業 | 13 |
| 10 | Sales_Targets | 売上目標 | 🎯 営業 | 11 |
| 11 | Skills | スキルマスタ | 🛠️ 拡張 | 6 |
| 12 | Candidate_Skills | 候補者スキル | 🎓 拡張 | 8 |
| 13 | Interview_Notes | 面接メモ | 📝 拡張 | 13 |
| 14 | Job_Requirements | 求人要件 | 📋 拡張 | 9 |
| 15 | Matching_Scores | マッチングスコア | 🎯 拡張 | 12 |
| 16 | Revenue_Forecasts | 売上予測 | 📊 拡張 | 9 |
| 17 | Email_History | メール履歴 | 📧 拡張 | 15 |
| 18 | Sales_Stages | 営業ステージ | 🔄 プロセス | 9 |
| 19 | Process_History | プロセス履歴 | 📈 プロセス | 9 |
| 20 | Action_Checklists | アクションチェックリスト | ✅ プロセス | 12 |
| 21 | Dormant_Management | 休眠管理 | 😴 プロセス | 12 |
| 22 | SLA_Alerts | SLAアラート | ⚠️ プロセス | 13 |

## 🔗 主要リレーション

### 基本フロー
```
Companies → Job_Openings → Applications ← Candidates
             ↓                    ↓
    Job_Requirements    Interviews → Placements
```

### スキル管理
```
Skills → Candidate_Skills → Candidates
   ↓
Job_Requirements → Job_Openings
```

### プロセス管理
```
Sales_Stages → Process_History → Candidates/Companies/Applications
            → Action_Checklists
```

## 📁 ファイル構成

| ファイル | 行数 | 作成コレクション |
|---------|------|-----------------|
| `setup-sfa-schema.js` | 1,714 | 基本10コレクション |
| `enhance-sfa-schema.js` | 817 | 拡張7コレクション |
| `enhance-candidates.js` | 587 | Candidates拡張（70+項目） |
| `enhance-sales-process.js` | 834 | プロセス5コレクション |
| `setup-relations.js` | 486 | リレーション設定 |

## ⚡ よく使うフィールド

### ステータスフィールド
- Companies.status: `lead/negotiating/active/dormant/lost`
- Candidates.status: `active/interviewing/placed/inactive`
- Job_Openings.status: `draft/active/filled/closed`
- Applications.status: `screening/interview1/interview2/interview3/offer/accepted/rejected`
- Tasks.status: `pending/in_progress/completed/cancelled`

### 優先度フィールド
- Companies.priority: `emergency/high/medium/low`
- Job_Openings.priority: `emergency/high/medium/low`
- Tasks.priority: `emergency/high/medium/low`

### 獲得チャネル
- Companies.source: `web/cold_call/referral/event/ad/other`
- Candidates.source: `web/referral/scout/event/sns/ad/other`

## 🎯 重要な計算フィールド

| フィールド | 計算式 | 用途 |
|-----------|--------|------|
| Applications.expected_commission | salary × commission_rate × probability | パイプライン予測 |
| Placements.commission_amount | annual_salary × commission_rate | 実績売上 |
| Sales_Targets.achievement_rate | actual_revenue / target_revenue × 100 | 目標達成率 |
| Process_History.days_in_previous_stage | changed_at - 前回changed_at | ステージ滞在日数 |

## 📊 集計・分析クエリ例

### 月次売上実績
```sql
SELECT SUM(commission_amount) as monthly_revenue
FROM placements
WHERE placement_date >= '2025-10-01'
  AND placement_date < '2025-11-01';
```

### パイプライン金額
```sql
SELECT SUM(expected_commission) as pipeline_amount
FROM applications
WHERE status NOT IN ('rejected', 'accepted');
```

### チャネル別候補者数
```sql
SELECT source, COUNT(*) as count
FROM candidates
GROUP BY source
ORDER BY count DESC;
```

### ステージ滞在日数
```sql
SELECT 
  related_to_type,
  AVG(days_in_previous_stage) as avg_days
FROM process_history
GROUP BY related_to_type, to_stage_id;
```

## 🔍 検索・フィルター例

### 優先度の高い未完了タスク
```
Filter: priority IN ['emergency', 'high'] 
        AND status != 'completed'
Sort: due_date ASC
```

### 成約確率70%以上の応募
```
Filter: probability >= 70 
        AND status NOT IN ['rejected', 'accepted']
Sort: probability DESC
```

### 未解決のSLAアラート
```
Filter: is_resolved = false
Sort: severity DESC, due_date ASC
```

### 休眠候補者（再活性化予定）
```
Filter: is_reactivated = false 
        AND next_contact_date <= TODAY + 7 days
Sort: next_contact_date ASC
```

## 🎨 アイコン一覧

| コレクション | Directusアイコン | 絵文字 |
|-------------|-----------------|--------|
| Companies | business | 🏢 |
| Contacts | account_circle | 👤 |
| Job_Openings | work | 📋 |
| Candidates | person | 👤 |
| Applications | assignment | 📝 |
| Interviews | forum | 🗣️ |
| Activities | phone | 📞 |
| Placements | check_circle | ✅ |
| Tasks | check_box | ✓ |
| Sales_Targets | flag | 🎯 |
| Skills | build | 🛠️ |
| Candidate_Skills | school | 🎓 |
| Interview_Notes | note | 📝 |
| Job_Requirements | checklist | 📋 |
| Matching_Scores | analytics | 🎯 |
| Revenue_Forecasts | trending_up | 📊 |
| Email_History | email | 📧 |
| Sales_Stages | sync | 🔄 |
| Process_History | timeline | 📈 |
| Action_Checklists | playlist_add_check | ✅ |
| Dormant_Management | bedtime | 😴 |
| SLA_Alerts | warning | ⚠️ |

## 📝 セットアップコマンド

```bash
# 基本（必須）
npm run setup                    # 10コレクション

# 拡張（推奨）
npm run setup:enhance            # 7コレクション
npm run setup:sales              # 5コレクション

# リレーション（推奨）
npm run setup:relations          # リレーション設定

# 一括実行
npm run setup:all                # 全て
```

## 📈 データ投入コマンド

```bash
# 基本データ
npm run seed                     # 基本サンプルデータ

# 拡張データ
npm run seed:enhance             # スキル、マッチング等
npm run seed:sales-stages        # 営業ステージマスタ
npm run seed:sales-data          # プロセス履歴等

# 一括投入
npm run seed:all                 # 全て
```

## 📚 ドキュメント

| ドキュメント | 内容 |
|-------------|------|
| `SCHEMA.md` | 全コレクション詳細定義 |
| `docs/ER_DIAGRAM.md` | ERマリカルダイアグラム |
| `docs/SCHEMA_QUICK_REFERENCE.md` | このファイル |
| `README.md` | プロジェクト概要 |
| `scripts/README.md` | スクリプト一覧 |

---

**更新日**: 2025-10-25  
**バージョン**: 1.0

