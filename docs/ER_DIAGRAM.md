# 📊 ER図（エンティティリレーション図）

## 全体構成図（Mermaid）

```mermaid
erDiagram
    %% 基本エンティティ
    Companies ||--o{ Contacts : "has"
    Companies ||--o{ Job_Openings : "has"
    Companies ||--o{ Activities : "related_to"
    
    Candidates ||--o{ Candidate_Skills : "has"
    Candidates ||--o{ Applications : "applies"
    Candidates ||--o{ Activities : "related_to"
    
    Job_Openings ||--o{ Job_Requirements : "requires"
    Job_Openings ||--o{ Applications : "receives"
    Job_Openings ||--o{ Activities : "related_to"
    
    Applications ||--o{ Interviews : "has"
    Applications ||--o{ Placements : "results_in"
    Applications ||--o{ Process_History : "tracks"
    Applications ||--o{ Matching_Scores : "scored_by"
    
    Interviews ||--o{ Interview_Notes : "has"
    
    Skills ||--o{ Candidate_Skills : "categorizes"
    Skills ||--o{ Job_Requirements : "specifies"
    
    Sales_Stages ||--o{ Process_History : "defines"
    Sales_Stages ||--o{ Action_Checklists : "requires"
    
    %% ユーザー関連
    directus_users ||--o{ Companies : "assigned_to"
    directus_users ||--o{ Candidates : "assigned_to"
    directus_users ||--o{ Job_Openings : "assigned_to"
    directus_users ||--o{ Tasks : "assigned_to"
    directus_users ||--o{ Sales_Targets : "sets_for"
    
    %% プロセス管理
    Candidates ||--o{ Process_History : "tracked_in"
    Companies ||--o{ Process_History : "tracked_in"
    Candidates ||--o{ Dormant_Management : "managed_in"
    Companies ||--o{ Dormant_Management : "managed_in"
    
    Applications ||--o{ SLA_Alerts : "monitors"
    Tasks ||--o{ SLA_Alerts : "monitors"
    
    %% コミュニケーション
    Candidates ||--o{ Email_History : "related_to"
    Companies ||--o{ Email_History : "related_to"
    Applications ||--o{ Email_History : "related_to"
```

## データフロー図

```mermaid
flowchart TD
    A[企業登録] --> B[求人登録]
    C[候補者登録] --> D[スキル登録]
    
    B --> E[マッチングスコア計算]
    D --> E
    
    E --> F[応募作成]
    
    F --> G[面接調整]
    G --> H[面接実施]
    H --> I[面接メモ作成]
    
    I --> J{結果}
    J -->|合格| K[次の面接]
    J -->|内定| L[成約]
    J -->|不合格| M[別の求人を提案]
    
    K --> G
    M --> E
    
    L --> N[入社]
    N --> O[入金確認]
    
    F --> P[プロセス履歴]
    G --> P
    H --> P
    L --> P
    
    P --> Q[SLAアラート生成]
    
    F --> R[アクションチェックリスト]
    G --> R
    H --> R
    
    style A fill:#e1f5ff
    style C fill:#fff4e1
    style F fill:#e8f5e9
    style L fill:#f3e5f5
```

## カーディナリティ一覧

| 親エンティティ | 子エンティティ | 関係 | 説明 |
|--------------|--------------|------|------|
| Companies | Contacts | 1:N | 企業は複数の担当者を持つ |
| Companies | Job_Openings | 1:N | 企業は複数の求人を持つ |
| Candidates | Applications | 1:N | 候補者は複数の応募ができる |
| Job_Openings | Applications | 1:N | 求人は複数の応募を受ける |
| Applications | Interviews | 1:N | 応募には複数の面接がある |
| Applications | Placements | 1:1 | 応募は1つの成約になる |
| Candidates | Candidate_Skills | 1:N | 候補者は複数のスキルを持つ |
| Skills | Candidate_Skills | 1:N | スキルは複数の候補者に関連 |
| Job_Openings | Job_Requirements | 1:N | 求人は複数の要件を持つ |
| Skills | Job_Requirements | 1:N | スキルは複数の求人要件に使用 |

---

**ファイル**: `/Users/user/directus-recruiting-sfa/docs/ER_DIAGRAM.md`  
**更新日**: 2025-10-25
