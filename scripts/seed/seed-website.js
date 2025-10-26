#!/usr/bin/env node
/**
 * Webサイトデータシードスクリプト（MCP版）
 * 
 * 実行方法: npm run seed:website
 * 
 * このスクリプトは以下のサンプルデータを投入します：
 * 1. ホームページ
 * 2. 会社概要ページ
 * 3. サービスページ
 * 4. お問い合わせページ
 * 5. サンプル記事
 * 6. ナビゲーション
 * 7. サイト設定
 * 8. FAQ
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

// アイテム作成
async function createItem(collection, item) {
  try {
    console.log(`  ✨ Creating ${collection} item...`);
    const result = await directusRequest(`/items/${collection}`, {
      method: 'POST',
      body: JSON.stringify(item),
    });
    console.log(`  ✅ Created: ${item.title || item.name || item.label || result.data.id}`);
    return result.data;
  } catch (error) {
    console.error(`  ❌ Failed to create ${collection} item:`, error.message);
    throw error;
  }
}

// メイン処理
async function main() {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   🌱 Webサイトデータシード（MCP版）                          ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
  `);

  try {
    // 1. サイト設定
    console.log('\n📦 1. サイト設定を作成中...');
    await createItem('site_settings', {
      id: 1,
      site_name: 'リクルートエージェント',
      site_description: '転職支援実績No.1の転職エージェント',
      contact_email: 'contact@r-agent.com',
      contact_phone: '0120-123-456',
      social_twitter: 'https://twitter.com/r_agent',
      social_facebook: 'https://facebook.com/r.agent',
      social_linkedin: 'https://linkedin.com/company/r-agent',
      footer_text: '<p>&copy; 2025 リクルートエージェント All rights reserved.</p>',
    });

    // 2. ページ作成
    console.log('\n📦 2. ページを作成中...');
    
    // ホームページ
    await createItem('pages', {
      status: 'published',
      title: 'ホーム',
      slug: 'home',
      is_homepage: true,
      show_in_navigation: false,
      hero_title: '理想のキャリアを、ここから',
      hero_subtitle: '転職支援実績No.1のリクルートエージェントが、あなたの転職を成功に導きます',
      content: `
        <section class="features">
          <h2>選ばれる理由</h2>
          <div class="feature-grid">
            <div class="feature">
              <h3>🏆 業界最大級の求人数</h3>
              <p>常時10万件以上の求人から、あなたにぴったりの仕事を見つけます</p>
            </div>
            <div class="feature">
              <h3>👨‍💼 専任アドバイザー</h3>
              <p>業界専門のキャリアアドバイザーが、あなたの転職を徹底サポート</p>
            </div>
            <div class="feature">
              <h3>📈 高い内定実績</h3>
              <p>年間40万人以上の転職支援実績。確かなノウハウで内定へ導きます</p>
            </div>
          </div>
        </section>
      `,
      workflow_stage: 'published',
    });

    // 会社概要
    await createItem('pages', {
      status: 'published',
      title: '会社概要',
      slug: 'about',
      show_in_navigation: true,
      hero_title: '私たちについて',
      hero_subtitle: '転職市場のリーディングカンパニーとして、多くの方々のキャリアを支援してきました',
      content: `
        <h2>会社概要</h2>
        <table class="info-table">
          <tr>
            <th>会社名</th>
            <td>株式会社リクルートエージェント</td>
          </tr>
          <tr>
            <th>設立</th>
            <td>1977年11月</td>
          </tr>
          <tr>
            <th>代表取締役社長</th>
            <td>山田 太郎</td>
          </tr>
          <tr>
            <th>従業員数</th>
            <td>5,000名</td>
          </tr>
          <tr>
            <th>事業内容</th>
            <td>人材紹介事業、キャリアコンサルティング事業</td>
          </tr>
        </table>

        <h2>企業理念</h2>
        <p>私たちは、「個人と企業の最適なマッチング」を追求し、社会に貢献します。</p>
      `,
      workflow_stage: 'published',
    });

    // サービス
    await createItem('pages', {
      status: 'published',
      title: 'サービス',
      slug: 'services',
      show_in_navigation: true,
      hero_title: '私たちのサービス',
      hero_subtitle: '転職のあらゆるステージで、プロフェッショナルがサポートします',
      content: `
        <h2>転職支援サービス</h2>
        
        <div class="service">
          <h3>キャリアカウンセリング</h3>
          <p>専任のキャリアアドバイザーが、あなたの経験やスキル、希望条件を丁寧にヒアリングし、最適なキャリアプランをご提案します。</p>
        </div>

        <div class="service">
          <h3>求人紹介</h3>
          <p>業界最大級の求人データベースから、あなたにマッチする求人を厳選してご紹介。非公開求人も多数保有しています。</p>
        </div>

        <div class="service">
          <h3>書類添削・面接対策</h3>
          <p>履歴書・職務経歴書の添削から、模擬面接まで。選考通過率を高めるサポートを提供します。</p>
        </div>

        <div class="service">
          <h3>条件交渉代行</h3>
          <p>年収や入社日など、言いにくい条件交渉もアドバイザーが代行。あなたの希望を最大限実現します。</p>
        </div>
      `,
      workflow_stage: 'published',
    });

    // お問い合わせ
    await createItem('pages', {
      status: 'published',
      title: 'お問い合わせ',
      slug: 'contact',
      show_in_navigation: true,
      hero_title: 'お問い合わせ',
      hero_subtitle: 'まずはお気軽にご相談ください',
      content: `
        <p>転職に関するご相談、サービスに関するお問い合わせなど、お気軽にご連絡ください。</p>
        
        <h3>お電話でのお問い合わせ</h3>
        <p class="phone-number">📞 0120-123-456</p>
        <p>受付時間: 平日 9:00〜20:00 / 土日祝 10:00〜18:00</p>

        <h3>メールでのお問い合わせ</h3>
        <p>📧 contact@r-agent.com</p>
        <p>24時間受付。翌営業日中にご返信いたします。</p>

        <h3>オフィス</h3>
        <p>〒100-0005<br>
        東京都千代田区丸の内1-9-2<br>
        グラントウキョウサウスタワー</p>
      `,
      workflow_stage: 'published',
    });

    // 3. 記事作成
    console.log('\n📦 3. 記事を作成中...');
    await createItem('articles', {
      status: 'published',
      title: '転職成功のための5つのポイント',
      slug: 'five-tips-for-successful-career-change',
      excerpt: '転職を成功させるために押さえておきたい重要なポイントをご紹介します。',
      content: `
        <p>転職は人生の大きな決断です。ここでは、転職を成功させるために押さえておきたい5つのポイントをご紹介します。</p>

        <h2>1. 自己分析を徹底する</h2>
        <p>まずは自分の強み、弱み、価値観を明確にしましょう。キャリアの棚卸しをすることで、次のステップが見えてきます。</p>

        <h2>2. 市場価値を把握する</h2>
        <p>自分のスキルや経験が、転職市場でどのように評価されるかを理解することが重要です。</p>

        <h2>3. 転職の軸を明確にする</h2>
        <p>給与、ワークライフバランス、キャリアアップなど、何を優先するのかを決めておきましょう。</p>

        <h2>4. 計画的に進める</h2>
        <p>転職活動には平均3〜6ヶ月かかります。焦らず、計画的に進めることが成功の鍵です。</p>

        <h2>5. プロのサポートを活用する</h2>
        <p>転職エージェントを活用することで、効率的に転職活動を進められます。</p>
      `,
      publish_date: new Date().toISOString().split('T')[0],
    });

    await createItem('articles', {
      status: 'published',
      title: '初めての転職、何から始める？',
      slug: 'first-time-job-change-guide',
      excerpt: '初めての転職で不安な方へ。転職活動の基本的な流れを解説します。',
      content: `
        <p>初めての転職は不安なものです。ここでは、転職活動の基本的な流れをご紹介します。</p>

        <h2>転職活動の流れ</h2>
        <ol>
          <li><strong>自己分析</strong> - 自分のキャリアを振り返り、次のステップを考える</li>
          <li><strong>情報収集</strong> - 業界や企業の情報を集める</li>
          <li><strong>書類作成</strong> - 履歴書・職務経歴書を作成</li>
          <li><strong>応募</strong> - 気になる求人に応募</li>
          <li><strong>面接</strong> - 企業との面接</li>
          <li><strong>内定・退職</strong> - 内定獲得後、円満退職</li>
        </ol>

        <h2>転職エージェントを活用しよう</h2>
        <p>初めての転職なら、プロのサポートを受けることをおすすめします。リクルートエージェントでは、専任のアドバイザーが転職活動の全プロセスをサポートします。</p>
      `,
      publish_date: new Date().toISOString().split('T')[0],
    });

    // 4. ナビゲーション作成
    console.log('\n📦 4. ナビゲーションを作成中...');
    await createItem('navigation', {
      sort: 1,
      label: 'ホーム',
      url: '/',
      is_external: false,
    });

    await createItem('navigation', {
      sort: 2,
      label: 'サービス',
      url: '/services',
      is_external: false,
    });

    await createItem('navigation', {
      sort: 3,
      label: '会社概要',
      url: '/about',
      is_external: false,
    });

    await createItem('navigation', {
      sort: 4,
      label: 'お問い合わせ',
      url: '/contact',
      is_external: false,
    });

    // 5. FAQ作成
    console.log('\n📦 5. FAQを作成中...');
    await createItem('faq', {
      sort: 1,
      question: '登録料・利用料はかかりますか？',
      answer: '<p>いいえ、登録料・利用料は一切かかりません。すべて無料でご利用いただけます。</p>',
      category: 'general',
    });

    await createItem('faq', {
      sort: 2,
      question: 'どのようなサポートが受けられますか？',
      answer: '<p>キャリアカウンセリング、求人紹介、書類添削、面接対策、条件交渉代行など、転職活動のすべてをサポートします。</p>',
      category: 'service',
    });

    await createItem('faq', {
      sort: 3,
      question: '地方在住でも利用できますか？',
      answer: '<p>はい、全国の求人を取り扱っており、オンライン面談も可能です。お住まいの地域に関わらずご利用いただけます。</p>',
      category: 'general',
    });

    await createItem('faq', {
      sort: 4,
      question: '転職活動にどのくらいの期間がかかりますか？',
      answer: '<p>平均的には3〜6ヶ月程度です。ただし、個人の状況や希望条件によって異なります。</p>',
      category: 'general',
    });

    console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   ✅ データ投入完了！                                         ║
║                                                              ║
║   作成したデータ:                                            ║
║   • ページ: 4件                                              ║
║   • 記事: 2件                                                ║
║   • ナビゲーション: 4件                                      ║
║   • FAQ: 4件                                                 ║
║   • サイト設定: 1件                                          ║
║                                                              ║
║   次のステップ:                                              ║
║   http://localhost:3000 でサイト確認                         ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
    `);

  } catch (error) {
    console.error('❌ データ投入エラー:', error);
    process.exit(1);
  }
}

main();
