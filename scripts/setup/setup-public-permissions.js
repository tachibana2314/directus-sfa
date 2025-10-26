/**
 * Public Role Permissions Setup
 * Webフォームからの候補者登録を許可するための権限設定
 */

const DIRECTUS_URL = process.env.DIRECTUS_URL || 'http://localhost:8056';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'password';

async function setupPublicPermissions() {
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

    // 2. Public roleのIDを取得
    const rolesResponse = await fetch(`${DIRECTUS_URL}/roles?filter[name][_eq]=Public`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const rolesData = await rolesResponse.json();
    let publicRole = rolesData.data[0];

    if (!publicRole) {
      console.log('⚠️  Public roleが見つかりません。作成します...');
      
      const createRoleResponse = await fetch(`${DIRECTUS_URL}/roles`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: 'Public',
          icon: 'public',
          description: 'Public access role for web forms',
          admin_access: false,
          app_access: false,
        }),
      });

      const newRoleData = await createRoleResponse.json();
      publicRole = newRoleData.data;
    }

    console.log(`✅ Public role ID: ${publicRole.id}`);

    // 3. Candidatesコレクションへの作成権限を付与
    console.log('📝 Candidatesコレクションへの権限を設定中...');

    // 既存の権限を削除してから再作成
    const permissionsResponse = await fetch(
      `${DIRECTUS_URL}/permissions?filter[role][_eq]=${publicRole.id}&filter[collection][_eq]=candidates`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const permissionsData = await permissionsResponse.json();

    // 既存の権限があれば削除
    if (permissionsData.data && permissionsData.data.length > 0) {
      console.log('🗑️  既存の権限を削除中...');
      for (const permission of permissionsData.data) {
        await fetch(`${DIRECTUS_URL}/permissions/${permission.id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    }

    // 新規に権限を作成
    console.log('✨ 新規に権限を作成中...');

    const createPermResponse = await fetch(`${DIRECTUS_URL}/permissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        action: 'create',
        collection: 'candidates',
        role: publicRole.id,
        fields: ['*'],
      }),
    });

    if (!createPermResponse.ok) {
      const errorData = await createPermResponse.json();
      console.error('権限作成エラー:', errorData);
      throw new Error('権限の作成に失敗しました');
    }

    console.log('✅ Candidatesへの作成権限を設定しました');

    // 4. PUBLIC_ROLEを環境変数に設定（docker-compose.ymlで設定済みの場合は不要）
    console.log('\n📋 環境変数の設定確認:');
    console.log(`   PUBLIC_ROLE=${publicRole.id}`);
    console.log('   ※ docker-compose.ymlで設定されているか確認してください\n');

    console.log('╔══════════════════════════════════════════════════════════════╗');
    console.log('║                                                              ║');
    console.log('║   ✅ Public権限の設定が完了しました！                         ║');
    console.log('║                                                              ║');
    console.log('╚══════════════════════════════════════════════════════════════╝');
    console.log('\n🎉 Webフォームから候補者登録が可能になりました！');
    console.log('🔗 登録フォーム: http://localhost:3000/register\n');

  } catch (error) {
    console.error('❌ エラーが発生しました:', error.message);
    process.exit(1);
  }
}

setupPublicPermissions();

