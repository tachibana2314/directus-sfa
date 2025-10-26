#!/usr/bin/env node
/**
 * SFA完全セットアップスクリプト（MCP版）
 * 
 * 実行方法: npm run setup:sfa
 * 
 * このスクリプトは以下を実行します：
 * 1. SFAコレクションの確認
 * 2. コレクションのグループ化
 * 3. 基本設定の適用
 */

// 環境変数
const DIRECTUS_URL = process.env.DIRECTUS_URL || 'http://localhost:8056';
const DIRECTUS_TOKEN = process.env.DIRECTUS_ADMIN_TOKEN || 'admin-token';

// フェッチヘルパー
async function directusRequest(endpoint, options = {}) {
  const url = `${DIRECTUS_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${DIRECTUS_TOKEN}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Request failed: ${response.status} ${error}`);
  }

  return response.json();
}

// メイン処理
async function main() {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   🚀 SFA セットアップスクリプト（MCP版）                      ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
  `);

  try {
    // SFAコレクションリスト
    const sfaCollections = [
      'companies',
      'contacts',
      'job_openings',
      'candidates',
      'applications',
      'interviews',
      'interview_notes',
      'activities',
      'placements',
      'tasks',
      'sales_targets',
      'skills',
      'candidate_skills',
      'job_requirements',
      'matching_scores',
      'email_history',
      'sales_stages',
      'process_history',
      'action_checklists',
      'dormant_management',
      'sla_alerts',
      'revenue_forecasts',
    ];

    console.log('\n📦 1. SFAコレクションを確認中...');
    console.log(`  確認対象: ${sfaCollections.length}件`);

    // 2. SFAグループの作成
    console.log('\n📦 2. SFA グループ作成中...');
    try {
      // 既存のgroup_sfaを削除（もしあれば）
      try {
        await directusRequest('/collections/group_sfa', {
          method: 'DELETE',
        });
        console.log('  🗑️  古いgroup_sfaを削除しました');
      } catch (error) {
        // 存在しない場合は無視
      }

      // 新しいsfaグループを作成
      await directusRequest('/collections', {
        method: 'POST',
        body: JSON.stringify({
          collection: 'sfa',
          meta: {
            collection: 'sfa',
            icon: 'business_center',
            note: 'Sales Force Automation - 営業支援システム',
            color: '#2196F3',
            hidden: false,
            singleton: false,
            translations: [
              {
                language: 'ja-JP',
                translation: 'SFA',
                singular: 'SFA',
                plural: 'SFA'
              }
            ]
          },
          schema: null
        }),
      });
      console.log('  ✅ SFA グループを作成しました');
    } catch (error) {
      if (error.message.includes('already exists')) {
        console.log('  ⚠️  SFA グループは既に存在します');
      } else {
        throw error;
      }
    }

    // 3. 各コレクションをSFAグループに割り当て
    console.log('\n📦 3. コレクションをSFAグループに割り当て中...');
    let assignedCount = 0;
    for (const collectionName of sfaCollections) {
      try {
        await directusRequest(`/collections/${collectionName}`, {
          method: 'PATCH',
          body: JSON.stringify({
            meta: {
              group: 'sfa'
            }
          }),
        });
        console.log(`  ✅ ${collectionName} → SFA`);
        assignedCount++;
      } catch (error) {
        if (error.message.includes('doesn\'t exist')) {
          console.log(`  ⚠️  ${collectionName} は存在しません（スキップ）`);
        } else {
          console.error(`  ❌ ${collectionName} の割り当てに失敗:`, error.message);
        }
      }
    }

    console.log(`\n  📊 ${assignedCount}/${sfaCollections.length} コレクションを割り当てました`);

    // 4. SLA設定（オプション）
    console.log('\n📦 4. SLA設定を確認中...');
    try {
      // Sales Stagesコレクションの確認
      const stagesResponse = await directusRequest('/items/sales_stages?limit=1');
      if (stagesResponse.data && stagesResponse.data.length > 0) {
        console.log('  ✅ Sales Stages が設定されています');
      } else {
        console.log('  ⚠️  Sales Stages にデータがありません。npm run seed:sfa でデータを投入してください');
      }
    } catch (error) {
      console.log('  ⚠️  Sales Stages の確認に失敗:', error.message);
    }

    console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   ✅ セットアップ完了！                                       ║
║                                                              ║
║   次のステップ:                                              ║
║   1. npm run seed:sfa でサンプルデータ投入                   ║
║   2. http://localhost:8056 でDirectus管理画面                ║
║                                                              ║
║   📋 SFAコレクション（${String(assignedCount).padStart(2)}件）:                          ║
║   • Companies（企業管理）                                     ║
║   • Contacts（担当者管理）                                    ║
║   • Job Openings（求人管理）                                 ║
║   • Candidates（候補者管理）                                 ║
║   • Applications（応募管理）                                 ║
║   • Interviews（面談管理）                                   ║
║   • Activities（活動記録）                                   ║
║   • Placements（成約管理）                                   ║
║   • Tasks（タスク管理）                                      ║
║   • その他 営業プロセス管理コレクション                       ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
    `);

  } catch (error) {
    console.error('❌ セットアップエラー:', error);
    process.exit(1);
  }
}

main();
