/**
 * SFAコレクションをサブグループごとに再整理
 * - SFA
 *   - Candidates関係
 *   - Activities関連
 *   - Jobs関係
 *   - Sales・Analytics
 */

const DIRECTUS_URL = process.env.DIRECTUS_URL || 'http://localhost:8056';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'password';

async function reorganizeSFAGroups() {
  try {
    console.log('🔐 Directusに接続中...');

    // 1. 管理者でログイン
    const authResponse = await fetch(`${DIRECTUS_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
      }),
    });

    if (!authResponse.ok) {
      throw new Error('ログインに失敗しました');
    }

    const authData = await authResponse.json();
    const token = authData.data.access_token;

    console.log('✅ ログイン成功\n');

    // 2. グループ構造の定義
    const groupStructure = {
      sfa: {
        name: 'SFA',
        icon: 'work',
        color: '#6366F1',
        subgroups: {
          sfa_candidates: {
            name: 'Candidates関係',
            icon: 'people',
            color: '#3B82F6',
            collections: [
              'candidates',
              'candidate_skills',
              'interview_notes',
            ]
          },
          sfa_activities: {
            name: 'Activities関連',
            icon: 'event_note',
            color: '#10B981',
            collections: [
              'activities',
              'tasks',
              'email_history',
            ]
          },
          sfa_jobs: {
            name: 'Jobs関係',
            icon: 'business_center',
            color: '#F59E0B',
            collections: [
              'companies',
              'contacts',
              'job_openings',
              'job_requirements',
              'applications',
              'interviews',
              'placements',
            ]
          },
          sfa_sales: {
            name: 'Sales・Analytics',
            icon: 'analytics',
            color: '#8B5CF6',
            collections: [
              'skills',
              'matching_scores',
              'sales_targets',
              'sales_stages',
              'revenue_forecasts',
              'process_history',
              'action_checklists',
              'dormant_management',
              'sla_alerts',
            ]
          }
        }
      }
    };

    // 3. 既存のグループをすべて削除
    console.log('🗑️  既存のSFAグループを削除中...');
    const collectionsResponse = await fetch(`${DIRECTUS_URL}/collections`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const collectionsData = await collectionsResponse.json();
    
    for (const collection of collectionsData.data) {
      if (collection.collection && collection.collection.startsWith('sfa')) {
        // グループコレクションを削除
        if (collection.schema === null) {
          try {
            await fetch(`${DIRECTUS_URL}/collections/${collection.collection}`, {
              method: 'DELETE',
              headers: { Authorization: `Bearer ${token}` },
            });
            console.log(`   ✓ 削除: ${collection.collection}`);
          } catch (error) {
            console.log(`   ⚠️  削除スキップ: ${collection.collection}`);
          }
        }
      }
    }

    // 4. メインSFAグループを作成
    console.log('\n📁 メインSFAグループを作成中...');
    try {
      await fetch(`${DIRECTUS_URL}/collections`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          collection: 'sfa',
          meta: {
            collection: 'sfa',
            icon: groupStructure.sfa.icon,
            color: groupStructure.sfa.color,
            display_template: null,
            hidden: false,
            singleton: false,
            translations: [
              {
                language: 'ja-JP',
                translation: groupStructure.sfa.name,
              }
            ],
            group: null,
            sort: 1,
            collapse: 'open',
          },
          schema: null,
        }),
      });
      console.log('✅ SFAグループ作成完了');
    } catch (error) {
      console.log('⚠️  SFAグループは既に存在します');
    }

    // 5. サブグループを作成
    console.log('\n📂 サブグループを作成中...');
    let subgroupSort = 1;
    
    for (const [subgroupKey, subgroupData] of Object.entries(groupStructure.sfa.subgroups)) {
      try {
        const response = await fetch(`${DIRECTUS_URL}/collections`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            collection: subgroupKey,
            meta: {
              collection: subgroupKey,
              icon: subgroupData.icon,
              color: subgroupData.color,
              display_template: null,
              hidden: false,
              singleton: false,
              translations: [
                {
                  language: 'ja-JP',
                  translation: subgroupData.name,
                }
              ],
              group: 'sfa',
              sort: subgroupSort++,
              collapse: 'open',
            },
            schema: null,
          }),
        });

        if (response.ok) {
          console.log(`   ✅ ${subgroupData.name} (${subgroupKey})`);
        }
      } catch (error) {
        console.log(`   ⚠️  ${subgroupData.name} は既に存在します`);
      }
    }

    // 6. コレクションをサブグループに配置
    console.log('\n🔗 コレクションをサブグループに配置中...');
    
    for (const [subgroupKey, subgroupData] of Object.entries(groupStructure.sfa.subgroups)) {
      console.log(`\n   📁 ${subgroupData.name}:`);
      let collectionSort = 1;
      
      for (const collectionName of subgroupData.collections) {
        try {
          const response = await fetch(`${DIRECTUS_URL}/collections/${collectionName}`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              meta: {
                group: subgroupKey,
                sort: collectionSort++,
              },
            }),
          });

          if (response.ok) {
            console.log(`      ✓ ${collectionName}`);
          } else {
            console.log(`      ⚠️  ${collectionName} (存在しない可能性)`);
          }
        } catch (error) {
          console.log(`      ⚠️  ${collectionName} (エラー)`);
        }
      }
    }

    console.log('\n╔══════════════════════════════════════════════════════════════╗');
    console.log('║                                                              ║');
    console.log('║   ✅ SFAコレクションのグループ再整理完了！                    ║');
    console.log('║                                                              ║');
    console.log('╚══════════════════════════════════════════════════════════════╝');

    console.log('\n📊 グループ構成:');
    console.log('\n🏢 SFA');
    console.log('   ├── 👥 Candidates関係');
    console.log('   │   ├── candidates');
    console.log('   │   ├── candidate_skills');
    console.log('   │   └── interview_notes');
    console.log('   │');
    console.log('   ├── 📝 Activities関連');
    console.log('   │   ├── activities');
    console.log('   │   ├── tasks');
    console.log('   │   └── email_history');
    console.log('   │');
    console.log('   ├── 💼 Jobs関係');
    console.log('   │   ├── companies');
    console.log('   │   ├── contacts');
    console.log('   │   ├── job_openings');
    console.log('   │   ├── job_requirements');
    console.log('   │   ├── applications');
    console.log('   │   ├── interviews');
    console.log('   │   └── placements');
    console.log('   │');
    console.log('   └── 📊 Sales・Analytics');
    console.log('       ├── skills');
    console.log('       ├── matching_scores');
    console.log('       ├── sales_targets');
    console.log('       ├── sales_stages');
    console.log('       ├── revenue_forecasts');
    console.log('       ├── process_history');
    console.log('       ├── action_checklists');
    console.log('       ├── dormant_management');
    console.log('       └── sla_alerts');

    console.log('\n🎉 Directus管理画面で確認してください！');
    console.log('🔗 http://localhost:8056/admin\n');

  } catch (error) {
    console.error('❌ エラーが発生しました:', error.message);
    process.exit(1);
  }
}

reorganizeSFAGroups();

