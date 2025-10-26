/**
 * Next.js Website Role Setup
 * Next.jsサイト専用のロール・権限・APIトークンを作成
 */

const DIRECTUS_URL = process.env.DIRECTUS_URL || 'http://localhost:8056';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'password';

async function setupNextJsRole() {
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

    console.log('✅ ログイン成功');

    // 2. Next.js Website用のロールを作成
    console.log('📝 Next.js Website用のロールを作成中...');

    // 既存のロールを確認
    const rolesResponse = await fetch(
      `${DIRECTUS_URL}/roles?filter[name][_eq]=Next.js Website`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const rolesData = await rolesResponse.json();
    let websiteRole = rolesData.data?.[0];

    if (websiteRole) {
      console.log(`⚠️  ロール "Next.js Website" は既に存在します (ID: ${websiteRole.id})`);
    } else {
      const createRoleResponse = await fetch(`${DIRECTUS_URL}/roles`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: 'Next.js Website',
          icon: 'web',
          description: 'Role for Next.js website with limited permissions',
          admin_access: false,
          app_access: false,
        }),
      });

      if (!createRoleResponse.ok) {
        const error = await createRoleResponse.json();
        throw new Error(`ロール作成エラー: ${JSON.stringify(error)}`);
      }

      const newRoleData = await createRoleResponse.json();
      websiteRole = newRoleData.data;
      console.log(`✅ ロール作成完了 (ID: ${websiteRole.id})`);
    }

    // 3. 権限を設定
    console.log('\n📋 権限を設定中...');

    const permissions = [
      // Website関連コレクション（読み取り専用）
      {
        collection: 'pages',
        action: 'read',
        description: 'ページ読み取り',
      },
      {
        collection: 'articles',
        action: 'read',
        description: '記事読み取り',
      },
      {
        collection: 'navigation',
        action: 'read',
        description: 'ナビゲーション読み取り',
      },
      {
        collection: 'site_settings',
        action: 'read',
        description: 'サイト設定読み取り',
      },
      {
        collection: 'faq',
        action: 'read',
        description: 'FAQ読み取り',
      },
      {
        collection: 'content_blocks',
        action: 'read',
        description: 'コンテンツブロック読み取り',
      },
      // Candidates（作成のみ）
      {
        collection: 'candidates',
        action: 'create',
        description: '候補者作成',
      },
      // Form Submissions（作成のみ）
      {
        collection: 'form_submissions',
        action: 'create',
        description: 'フォーム送信作成',
      },
    ];

    // 既存の権限を削除
    const existingPermsResponse = await fetch(
      `${DIRECTUS_URL}/permissions?filter[role][_eq]=${websiteRole.id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const existingPerms = await existingPermsResponse.json();
    if (existingPerms.data && existingPerms.data.length > 0) {
      console.log('🗑️  既存の権限を削除中...');
      for (const perm of existingPerms.data) {
        await fetch(`${DIRECTUS_URL}/permissions/${perm.id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    }

    // 新しい権限を作成
    for (const perm of permissions) {
      try {
        const createPermResponse = await fetch(`${DIRECTUS_URL}/permissions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            role: websiteRole.id,
            collection: perm.collection,
            action: perm.action,
            fields: ['*'],
            permissions: {},
            validation: {},
          }),
        });

        if (createPermResponse.ok) {
          console.log(`  ✅ ${perm.description}`);
        } else {
          const error = await createPermResponse.json();
          console.log(`  ⚠️  ${perm.description} - ${error.errors?.[0]?.message || 'エラー'}`);
        }
      } catch (error) {
        console.log(`  ⚠️  ${perm.description} - ${error.message}`);
      }
    }

    // 4. Next.js Website用のユーザーを作成
    console.log('\n👤 Next.js Website用のユーザーを作成中...');

    // 既存のユーザーを確認
    const usersResponse = await fetch(
      `${DIRECTUS_URL}/users?filter[email][_eq]=nextjs@website.example.com`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const usersData = await usersResponse.json();
    let websiteUser = usersData.data?.[0];

    if (websiteUser) {
      console.log(`⚠️  ユーザー "nextjs@website.example.com" は既に存在します (ID: ${websiteUser.id})`);
    } else {
      const createUserResponse = await fetch(`${DIRECTUS_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          email: 'nextjs@website.example.com',
          password: Math.random().toString(36).slice(-16) + Math.random().toString(36).slice(-16), // ランダムパスワード
          role: websiteRole.id,
          status: 'active',
          first_name: 'Next.js',
          last_name: 'Website',
          description: 'Automated user for Next.js website API access',
        }),
      });

      if (!createUserResponse.ok) {
        const error = await createUserResponse.json();
        throw new Error(`ユーザー作成エラー: ${JSON.stringify(error)}`);
      }

      const newUserData = await createUserResponse.json();
      websiteUser = newUserData.data;
      console.log(`✅ ユーザー作成完了 (ID: ${websiteUser.id})`);
    }

    // 5. 静的トークンを生成
    console.log('\n🔑 静的トークンを生成中...');

    const tokenResponse = await fetch(`${DIRECTUS_URL}/users/${websiteUser.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        token: Math.random().toString(36).substring(2, 15) + 
               Math.random().toString(36).substring(2, 15) +
               Math.random().toString(36).substring(2, 15),
      }),
    });

    if (!tokenResponse.ok) {
      const error = await tokenResponse.json();
      throw new Error(`トークン生成エラー: ${JSON.stringify(error)}`);
    }

    const tokenData = await tokenResponse.json();
    const staticToken = tokenData.data.token;

    console.log('✅ 静的トークン生成完了');

    // 6. 環境変数の設定手順を表示
    console.log('\n╔══════════════════════════════════════════════════════════════╗');
    console.log('║                                                              ║');
    console.log('║   ✅ Next.js Website用のロール・権限設定完了！                ║');
    console.log('║                                                              ║');
    console.log('╚══════════════════════════════════════════════════════════════╝');

    console.log('\n📋 設定情報:');
    console.log(`\n🎭 ロール:`);
    console.log(`   名前: Next.js Website`);
    console.log(`   ID: ${websiteRole.id}`);

    console.log(`\n👤 ユーザー:`);
    console.log(`   メール: nextjs@website.example.com`);
    console.log(`   ID: ${websiteUser.id}`);

    console.log(`\n🔑 静的トークン:`);
    console.log(`   ${staticToken}`);

    console.log('\n📝 Next.js環境変数の設定:');
    console.log('\ndocker-compose.yml の nextjs サービスに以下を追加:');
    console.log('\n```yaml');
    console.log('  nextjs:');
    console.log('    environment:');
    console.log('      NEXT_PUBLIC_DIRECTUS_URL: http://directus:8055');
    console.log('      NEXT_PUBLIC_DIRECTUS_EXTERNAL_URL: http://localhost:8056');
    console.log(`      DIRECTUS_STATIC_TOKEN: ${staticToken}`);
    console.log('```');

    console.log('\n📝 Next.jsコードでの使用方法:');
    console.log('\n```typescript');
    console.log('// lib/directus.ts で使用');
    console.log('const token = process.env.DIRECTUS_STATIC_TOKEN;');
    console.log('');
    console.log('const response = await fetch(`${DIRECTUS_URL}/items/candidates`, {');
    console.log('  method: "POST",');
    console.log('  headers: {');
    console.log('    "Content-Type": "application/json",');
    console.log('    "Authorization": `Bearer ${token}`,');
    console.log('  },');
    console.log('  body: JSON.stringify(data),');
    console.log('});');
    console.log('```');

    console.log('\n✨ 設定された権限:');
    console.log('   ✅ Pages（読み取り）');
    console.log('   ✅ Articles（読み取り）');
    console.log('   ✅ Navigation（読み取り）');
    console.log('   ✅ Site Settings（読み取り）');
    console.log('   ✅ FAQ（読み取り）');
    console.log('   ✅ Content Blocks（読み取り）');
    console.log('   ✅ Candidates（作成のみ）');
    console.log('   ✅ Form Submissions（作成のみ）');

    console.log('\n🎉 これでNext.jsから安全にDirectusにアクセスできます！\n');

  } catch (error) {
    console.error('❌ エラーが発生しました:', error.message);
    process.exit(1);
  }
}

setupNextJsRole();

