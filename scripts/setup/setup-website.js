#!/usr/bin/env node
/**
 * Webサイト完全セットアップスクリプト（MCP版）
 * 
 * 実行方法: npm run setup:website
 * 
 * このスクリプトは以下を自動的に実行します：
 * 1. 基本コレクション（Pages, Articles, Navigation, Site Settings, FAQ）
 * 2. 拡張コレクション（Forms, Form Submissions, Redirects, Globals）
 * 3. リレーション設定
 * 4. プレビュー設定
 * 5. Visual Editor設定
 * 6. コレクションのグループ化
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

// コレクション作成
async function createCollection(collectionData) {
  try {
    console.log(`📦 Creating collection: ${collectionData.collection}`);
    await directusRequest('/collections', {
      method: 'POST',
      body: JSON.stringify(collectionData),
    });
    console.log(`✅ Collection created: ${collectionData.collection}`);
  } catch (error) {
    if (error.message.includes('already exists')) {
      console.log(`⚠️  Collection already exists: ${collectionData.collection}`);
    } else {
      throw error;
    }
  }
}

// フィールド作成
async function createField(collection, fieldData) {
  try {
    console.log(`  📝 Creating field: ${collection}.${fieldData.field}`);
    await directusRequest(`/fields/${collection}`, {
      method: 'POST',
      body: JSON.stringify(fieldData),
    });
    console.log(`  ✅ Field created: ${collection}.${fieldData.field}`);
  } catch (error) {
    if (error.message.includes('already exists')) {
      console.log(`  ⚠️  Field already exists: ${collection}.${fieldData.field}`);
    } else {
      throw error;
    }
  }
}

// メイン処理
async function main() {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   🚀 Webサイト セットアップスクリプト（MCP版）               ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
  `);

  try {
    // 1. Pagesコレクション
    console.log('\n📦 1. Pages コレクション作成中...');
    await createCollection({
      collection: 'pages',
      meta: {
        icon: 'description',
        display_template: '{{title}}',
        group: 'website',
        translations: [
          { language: 'ja-JP', translation: 'ページ' }
        ]
      },
      schema: {},
    });

    const pageFields = [
      { field: 'id', type: 'integer', meta: { hidden: true, interface: 'input', readonly: true }, schema: { is_primary_key: true, has_auto_increment: true } },
      { field: 'status', type: 'string', meta: { width: 'half', interface: 'select-dropdown', options: { choices: [{ text: '公開', value: 'published' }, { text: '下書き', value: 'draft' }, { text: 'アーカイブ', value: 'archived' }] } }, schema: { default_value: 'draft' } },
      { field: 'sort', type: 'integer', meta: { interface: 'input', hidden: true }, schema: {} },
      { field: 'title', type: 'string', meta: { width: 'full', interface: 'input', required: true, note: 'ページタイトル' }, schema: {} },
      { field: 'slug', type: 'string', meta: { width: 'half', interface: 'input', required: true, note: 'URL識別子 (例: about-us)' }, schema: {} },
      { field: 'excerpt', type: 'text', meta: { width: 'full', interface: 'input-multiline', note: 'ページの要約（SEO用）' }, schema: {} },
      { field: 'content', type: 'text', meta: { width: 'full', interface: 'input-rich-text-html', note: 'ページ本文' }, schema: {} },
      { field: 'hero_title', type: 'string', meta: { width: 'half', interface: 'input', note: 'ヒーローセクションのタイトル' }, schema: {} },
      { field: 'hero_subtitle', type: 'string', meta: { width: 'half', interface: 'input', note: 'ヒーローセクションのサブタイトル' }, schema: {} },
      { field: 'hero_image', type: 'uuid', meta: { width: 'half', interface: 'file-image', note: 'ヒーローセクションの画像' }, schema: {} },
      { field: 'seo_title', type: 'string', meta: { width: 'half', interface: 'input', note: 'SEO用タイトル' }, schema: {} },
      { field: 'seo_description', type: 'text', meta: { width: 'half', interface: 'input-multiline', note: 'SEO用説明文' }, schema: {} },
      { field: 'og_image', type: 'uuid', meta: { width: 'half', interface: 'file-image', note: 'OGP画像' }, schema: {} },
      { field: 'is_homepage', type: 'boolean', meta: { width: 'half', interface: 'boolean', note: 'ホームページとして使用' }, schema: { default_value: false } },
      { field: 'show_in_navigation', type: 'boolean', meta: { width: 'half', interface: 'boolean', note: 'ナビゲーションに表示' }, schema: { default_value: true } },
      { field: 'workflow_stage', type: 'string', meta: { width: 'half', interface: 'select-dropdown', note: 'ワークフローステージ', options: { choices: [{ text: '作成', value: 'draft' }, { text: 'レビュー待ち', value: 'review' }, { text: '承認済み', value: 'approved' }, { text: '公開', value: 'published' }] } }, schema: { default_value: 'draft' } },
      { field: 'author', type: 'uuid', meta: { width: 'half', interface: 'select-dropdown-m2o', display: 'related-values', display_options: { template: '{{first_name}} {{last_name}}' }, note: '作成者' }, schema: {} },
      { field: 'date_created', type: 'timestamp', meta: { width: 'half', interface: 'datetime', readonly: true, special: ['date-created'] }, schema: {} },
      { field: 'date_updated', type: 'timestamp', meta: { width: 'half', interface: 'datetime', readonly: true, special: ['date-updated'] }, schema: {} },
    ];

    for (const field of pageFields) {
      await createField('pages', field);
    }

    // 2. Articlesコレクション
    console.log('\n📦 2. Articles コレクション作成中...');
    await createCollection({
      collection: 'articles',
      meta: {
        icon: 'article',
        display_template: '{{title}}',
        group: 'website',
        translations: [
          { language: 'ja-JP', translation: '記事' }
        ]
      },
      schema: {},
    });

    const articleFields = [
      { field: 'id', type: 'integer', meta: { hidden: true, interface: 'input', readonly: true }, schema: { is_primary_key: true, has_auto_increment: true } },
      { field: 'status', type: 'string', meta: { width: 'half', interface: 'select-dropdown', options: { choices: [{ text: '公開', value: 'published' }, { text: '下書き', value: 'draft' }] } }, schema: { default_value: 'draft' } },
      { field: 'title', type: 'string', meta: { width: 'full', interface: 'input', required: true }, schema: {} },
      { field: 'slug', type: 'string', meta: { width: 'half', interface: 'input', required: true }, schema: {} },
      { field: 'excerpt', type: 'text', meta: { width: 'full', interface: 'input-multiline' }, schema: {} },
      { field: 'content', type: 'text', meta: { width: 'full', interface: 'input-rich-text-html' }, schema: {} },
      { field: 'featured_image', type: 'uuid', meta: { width: 'half', interface: 'file-image' }, schema: {} },
      { field: 'author', type: 'uuid', meta: { width: 'half', interface: 'select-dropdown-m2o' }, schema: {} },
      { field: 'publish_date', type: 'date', meta: { width: 'half', interface: 'datetime' }, schema: {} },
      { field: 'date_created', type: 'timestamp', meta: { width: 'half', interface: 'datetime', readonly: true, special: ['date-created'] }, schema: {} },
      { field: 'date_updated', type: 'timestamp', meta: { width: 'half', interface: 'datetime', readonly: true, special: ['date-updated'] }, schema: {} },
    ];

    for (const field of articleFields) {
      await createField('articles', field);
    }

    // 3. Navigationコレクション
    console.log('\n📦 3. Navigation コレクション作成中...');
    await createCollection({
      collection: 'navigation',
      meta: {
        icon: 'menu',
        display_template: '{{label}}',
        group: 'website',
        translations: [
          { language: 'ja-JP', translation: 'ナビゲーション' }
        ]
      },
      schema: {},
    });

    const navigationFields = [
      { field: 'id', type: 'integer', meta: { hidden: true, interface: 'input', readonly: true }, schema: { is_primary_key: true, has_auto_increment: true } },
      { field: 'sort', type: 'integer', meta: { interface: 'input' }, schema: {} },
      { field: 'label', type: 'string', meta: { width: 'half', interface: 'input', required: true }, schema: {} },
      { field: 'url', type: 'string', meta: { width: 'half', interface: 'input', required: true }, schema: {} },
      { field: 'is_external', type: 'boolean', meta: { width: 'half', interface: 'boolean' }, schema: { default_value: false } },
      { field: 'parent_id', type: 'integer', meta: { width: 'half', interface: 'select-dropdown-m2o' }, schema: {} },
    ];

    for (const field of navigationFields) {
      await createField('navigation', field);
    }

    // 4. Site Settingsコレクション
    console.log('\n📦 4. Site Settings コレクション作成中...');
    await createCollection({
      collection: 'site_settings',
      meta: {
        singleton: true,
        icon: 'settings',
        group: 'website',
        translations: [
          { language: 'ja-JP', translation: 'サイト設定' }
        ]
      },
      schema: {},
    });

    const siteSettingsFields = [
      { field: 'id', type: 'integer', meta: { hidden: true, interface: 'input', readonly: true }, schema: { is_primary_key: true, has_auto_increment: true } },
      { field: 'site_name', type: 'string', meta: { width: 'half', interface: 'input', required: true }, schema: {} },
      { field: 'site_description', type: 'text', meta: { width: 'full', interface: 'input-multiline' }, schema: {} },
      { field: 'logo', type: 'uuid', meta: { width: 'half', interface: 'file-image' }, schema: {} },
      { field: 'favicon', type: 'uuid', meta: { width: 'half', interface: 'file-image' }, schema: {} },
      { field: 'contact_email', type: 'string', meta: { width: 'half', interface: 'input' }, schema: {} },
      { field: 'contact_phone', type: 'string', meta: { width: 'half', interface: 'input' }, schema: {} },
      { field: 'social_twitter', type: 'string', meta: { width: 'half', interface: 'input' }, schema: {} },
      { field: 'social_facebook', type: 'string', meta: { width: 'half', interface: 'input' }, schema: {} },
      { field: 'social_linkedin', type: 'string', meta: { width: 'half', interface: 'input' }, schema: {} },
      { field: 'footer_text', type: 'text', meta: { width: 'full', interface: 'input-rich-text-html' }, schema: {} },
    ];

    for (const field of siteSettingsFields) {
      await createField('site_settings', field);
    }

    // 5. FAQコレクション
    console.log('\n📦 5. FAQ コレクション作成中...');
    await createCollection({
      collection: 'faq',
      meta: {
        icon: 'help',
        display_template: '{{question}}',
        group: 'website',
        translations: [
          { language: 'ja-JP', translation: 'よくある質問' }
        ]
      },
      schema: {},
    });

    const faqFields = [
      { field: 'id', type: 'integer', meta: { hidden: true, interface: 'input', readonly: true }, schema: { is_primary_key: true, has_auto_increment: true } },
      { field: 'sort', type: 'integer', meta: { interface: 'input' }, schema: {} },
      { field: 'question', type: 'string', meta: { width: 'full', interface: 'input', required: true }, schema: {} },
      { field: 'answer', type: 'text', meta: { width: 'full', interface: 'input-rich-text-html', required: true }, schema: {} },
      { field: 'category', type: 'string', meta: { width: 'half', interface: 'select-dropdown', options: { choices: [{ text: '一般', value: 'general' }, { text: 'サービス', value: 'service' }, { text: '料金', value: 'pricing' }] } }, schema: {} },
    ];

    for (const field of faqFields) {
      await createField('faq', field);
    }

    // 6. Formsコレクション
    console.log('\n📦 6. Forms コレクション作成中...');
    await createCollection({
      collection: 'forms',
      meta: {
        icon: 'ballot',
        display_template: '{{name}}',
        group: 'website',
        translations: [
          { language: 'ja-JP', translation: 'フォーム' }
        ]
      },
      schema: {},
    });

    const formFields = [
      { field: 'id', type: 'integer', meta: { hidden: true, interface: 'input', readonly: true }, schema: { is_primary_key: true, has_auto_increment: true } },
      { field: 'name', type: 'string', meta: { width: 'full', interface: 'input', required: true }, schema: {} },
      { field: 'slug', type: 'string', meta: { width: 'half', interface: 'input', required: true }, schema: {} },
      { field: 'fields', type: 'json', meta: { width: 'full', interface: 'list' }, schema: {} },
      { field: 'submit_button_text', type: 'string', meta: { width: 'half', interface: 'input' }, schema: { default_value: '送信' } },
      { field: 'success_message', type: 'text', meta: { width: 'full', interface: 'input-multiline' }, schema: {} },
      { field: 'notification_email', type: 'string', meta: { width: 'half', interface: 'input' }, schema: {} },
    ];

    for (const field of formFields) {
      await createField('forms', field);
    }

    // 7. Form Submissionsコレクション
    console.log('\n📦 7. Form Submissions コレクション作成中...');
    await createCollection({
      collection: 'form_submissions',
      meta: {
        icon: 'mail',
        display_template: '{{form_id}} - {{date_created}}',
        group: 'website',
        translations: [
          { language: 'ja-JP', translation: 'フォーム送信' }
        ]
      },
      schema: {},
    });

    const formSubmissionFields = [
      { field: 'id', type: 'integer', meta: { hidden: true, interface: 'input', readonly: true }, schema: { is_primary_key: true, has_auto_increment: true } },
      { field: 'form_id', type: 'integer', meta: { width: 'half', interface: 'select-dropdown-m2o', required: true }, schema: {} },
      { field: 'data', type: 'json', meta: { width: 'full', interface: 'code' }, schema: {} },
      { field: 'ip_address', type: 'string', meta: { width: 'half', interface: 'input' }, schema: {} },
      { field: 'user_agent', type: 'string', meta: { width: 'full', interface: 'input' }, schema: {} },
      { field: 'date_created', type: 'timestamp', meta: { width: 'half', interface: 'datetime', readonly: true, special: ['date-created'] }, schema: {} },
    ];

    for (const field of formSubmissionFields) {
      await createField('form_submissions', field);
    }

    // 8. Redirectsコレクション
    console.log('\n📦 8. Redirects コレクション作成中...');
    await createCollection({
      collection: 'redirects',
      meta: {
        icon: 'alt_route',
        display_template: '{{from_url}} → {{to_url}}',
        group: 'website',
        translations: [
          { language: 'ja-JP', translation: 'リダイレクト' }
        ]
      },
      schema: {},
    });

    const redirectFields = [
      { field: 'id', type: 'integer', meta: { hidden: true, interface: 'input', readonly: true }, schema: { is_primary_key: true, has_auto_increment: true } },
      { field: 'from_url', type: 'string', meta: { width: 'half', interface: 'input', required: true }, schema: {} },
      { field: 'to_url', type: 'string', meta: { width: 'half', interface: 'input', required: true }, schema: {} },
      { field: 'status_code', type: 'integer', meta: { width: 'half', interface: 'select-dropdown', options: { choices: [{ text: '301 - Permanent', value: 301 }, { text: '302 - Temporary', value: 302 }] } }, schema: { default_value: 301 } },
      { field: 'is_active', type: 'boolean', meta: { width: 'half', interface: 'boolean' }, schema: { default_value: true } },
    ];

    for (const field of redirectFields) {
      await createField('redirects', field);
    }

    // 9. グループ作成
    console.log('\n📦 9. Website グループ作成中...');
    try {
      await directusRequest('/collections', {
        method: 'POST',
        body: JSON.stringify({
          collection: 'website',
          meta: {
            collection: 'website',
            icon: 'public',
            note: 'Webサイト管理',
            hidden: false,
            singleton: false,
            translations: [
              {
                language: 'ja-JP',
                translation: 'Website'
              }
            ]
          },
          schema: null
        }),
      });
      console.log('✅ Website グループを作成しました');
    } catch (error) {
      if (error.message.includes('already exists')) {
        console.log('⚠️  Website グループは既に存在します');
      } else {
        throw error;
      }
    }

    // 10. プレビュー設定
    console.log('\n📦 10. プレビュー設定中...');
    try {
      await directusRequest('/collections/pages', {
        method: 'PATCH',
        body: JSON.stringify({
          meta: {
            preview_url: 'http://nextjs:3000/{{slug}}?preview=true'
          }
        }),
      });
      console.log('✅ Pages プレビュー設定完了');

      await directusRequest('/collections/articles', {
        method: 'PATCH',
        body: JSON.stringify({
          meta: {
            preview_url: 'http://nextjs:3000/articles/{{slug}}?preview=true'
          }
        }),
      });
      console.log('✅ Articles プレビュー設定完了');
    } catch (error) {
      console.warn('⚠️  プレビュー設定に失敗:', error.message);
    }

    // 11. Visual Editor設定
    console.log('\n📦 11. Visual Editor設定中...');
    try {
      await directusRequest('/settings', {
        method: 'PATCH',
        body: JSON.stringify({
          module_bar: [
            { type: 'module', id: 'content', enabled: true },
            { type: 'module', id: 'users', enabled: true },
            { type: 'module', id: 'files', enabled: true },
            { type: 'module', id: 'insights', enabled: true },
            { type: 'module', id: 'studio', enabled: true },
            { type: 'module', id: 'settings', enabled: true, locked: true }
          ]
        }),
      });
      console.log('✅ Visual Editor（Studio）を有効化しました');
    } catch (error) {
      console.warn('⚠️  Visual Editor設定に失敗:', error.message);
    }

    console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   ✅ セットアップ完了！                                       ║
║                                                              ║
║   次のステップ:                                              ║
║   1. npm run seed:website でサンプルデータ投入               ║
║   2. http://localhost:3000 でサイト確認                      ║
║   3. http://localhost:8056 でDirectus管理画面                ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
    `);

  } catch (error) {
    console.error('❌ セットアップエラー:', error);
    process.exit(1);
  }
}

main();
