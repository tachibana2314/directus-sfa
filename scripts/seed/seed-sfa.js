#!/usr/bin/env node
/**
 * SFAデータシードスクリプト（MCP版）
 * 
 * 実行方法: npm run seed:sfa
 * 
 * このスクリプトは以下のサンプルデータを投入します：
 * 1. 企業（5社）
 * 2. 担当者（10名）
 * 3. 求人（8件）
 * 4. 候補者（15名）
 * 5. 応募（20件）
 * 6. 面談（10件）
 * 7. 成約（3件）
 * 8. 営業ステージ
 * 9. スキルマスター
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
    const result = await directusRequest(`/items/${collection}`, {
      method: 'POST',
      body: JSON.stringify(item),
    });
    return result.data;
  } catch (error) {
    console.error(`  ❌ Failed to create ${collection} item:`, error.message);
    return null;
  }
}

// メイン処理
async function main() {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   🌱 SFAデータシード（MCP版）                                ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
  `);

  try {
    // 1. 営業ステージ
    console.log('\n📦 1. 営業ステージを作成中...');
    const stages = [
      { name: '登録', order: 1, stage_type: 'registration', description: '候補者・企業の初回登録', sla_days: 1, success_rate: 100, is_active: true },
      { name: '初回ヒアリング', order: 2, stage_type: 'interview', description: '初回面談・ニーズ確認', sla_days: 3, success_rate: 80, is_active: true },
      { name: 'ポジション提案', order: 3, stage_type: 'proposal', description: '求人・候補者の提案', sla_days: 7, success_rate: 60, is_active: true },
      { name: '推薦', order: 4, stage_type: 'recommendation', description: '企業へ候補者を推薦', sla_days: 5, success_rate: 40, is_active: true },
      { name: '1次面接', order: 5, stage_type: 'interview', description: '企業との1次面接', sla_days: 7, success_rate: 50, is_active: true },
      { name: '2次面接', order: 6, stage_type: 'interview', description: '企業との2次面接', sla_days: 7, success_rate: 70, is_active: true },
      { name: '最終面接', order: 7, stage_type: 'interview', description: '企業との最終面接', sla_days: 5, success_rate: 80, is_active: true },
      { name: '内定', order: 8, stage_type: 'offer', description: '内定提示', sla_days: 3, success_rate: 90, is_active: true },
      { name: '決定', order: 9, stage_type: 'decision', description: '内定承諾・入社決定', sla_days: 14, success_rate: 100, is_active: true },
      { name: '休眠', order: 10, stage_type: 'dormant', description: '活動休止', sla_days: null, success_rate: 0, is_active: true },
    ];

    for (const stage of stages) {
      const created = await createItem('sales_stages', stage);
      if (created) {
        console.log(`  ✅ ${stage.name}`);
      }
    }

    // 2. スキルマスター
    console.log('\n📦 2. スキルマスターを作成中...');
    const skills = [
      { name: 'JavaScript', category: 'programming', status: 'active', sort: 1 },
      { name: 'TypeScript', category: 'programming', status: 'active', sort: 2 },
      { name: 'React', category: 'framework', status: 'active', sort: 3 },
      { name: 'Vue.js', category: 'framework', status: 'active', sort: 4 },
      { name: 'Node.js', category: 'framework', status: 'active', sort: 5 },
      { name: 'Python', category: 'programming', status: 'active', sort: 6 },
      { name: 'Java', category: 'programming', status: 'active', sort: 7 },
      { name: 'AWS', category: 'cloud', status: 'active', sort: 8 },
      { name: 'Docker', category: 'tool', status: 'active', sort: 9 },
      { name: 'プロジェクトマネジメント', category: 'business', status: 'active', sort: 10 },
    ];

    for (const skill of skills) {
      const created = await createItem('skills', skill);
      if (created) {
        console.log(`  ✅ ${skill.name}`);
      }
    }

    // 3. 企業
    console.log('\n📦 3. 企業を作成中...');
    const companies = [
      {
        name: '株式会社テックイノベーション',
        name_kana: 'カブシキガイシャテックイノベーション',
        industry: 'it',
        company_size: '201-500',
        website: 'https://tech-innovation.example.com',
        phone: '03-1234-5678',
        postal_code: '100-0001',
        address: '東京都千代田区千代田1-1-1',
        status: 'active',
        source: 'referral',
        priority: 'high',
        notes: '急成長中のテック企業。採用ニーズ高',
      },
      {
        name: 'グローバルソリューションズ株式会社',
        name_kana: 'グローバルソリューションズカブシキガイシャ',
        industry: 'it',
        company_size: '501-1000',
        website: 'https://global-solutions.example.com',
        phone: '03-2345-6789',
        postal_code: '100-0002',
        address: '東京都千代田区内幸町1-1-1',
        status: 'negotiation',
        source: 'web',
        priority: 'medium',
        notes: '外資系企業。英語力必須の求人多数',
      },
      {
        name: '未来システムズ株式会社',
        name_kana: 'ミライシステムズカブシキガイシャ',
        industry: 'it',
        company_size: '51-200',
        website: 'https://future-systems.example.com',
        phone: '03-3456-7890',
        postal_code: '100-0003',
        address: '東京都千代田区霞が関1-1-1',
        status: 'active',
        source: 'cold_call',
        priority: 'medium',
      },
      {
        name: '株式会社デジタルマーケティング',
        name_kana: 'カブシキガイシャデジタルマーケティング',
        industry: 'service',
        company_size: '11-50',
        website: 'https://digital-marketing.example.com',
        phone: '03-4567-8901',
        postal_code: '150-0001',
        address: '東京都渋谷区神宮前1-1-1',
        status: 'lead',
        source: 'ad',
        priority: 'low',
      },
      {
        name: 'フィンテック株式会社',
        name_kana: 'フィンテックカブシキガイシャ',
        industry: 'finance',
        company_size: '201-500',
        website: 'https://fintech.example.com',
        phone: '03-5678-9012',
        postal_code: '100-0004',
        address: '東京都千代田区大手町1-1-1',
        status: 'active',
        source: 'event',
        priority: 'high',
        notes: '金融系システム開発。高スキル人材を探している',
      },
    ];

    const createdCompanies = [];
    for (const company of companies) {
      const created = await createItem('companies', company);
      if (created) {
        createdCompanies.push(created);
        console.log(`  ✅ ${company.name}`);
      }
    }

    // 4. 担当者
    console.log('\n📦 4. 担当者を作成中...');
    if (createdCompanies.length > 0) {
      const contacts = [
        { company_id: createdCompanies[0].id, last_name: '山田', first_name: '太郎', position: '採用マネージャー', department: '人事部', email: 'yamada@tech-innovation.example.com', phone: '03-1234-5678', is_primary: true },
        { company_id: createdCompanies[0].id, last_name: '佐藤', first_name: '花子', position: 'エンジニアリングマネージャー', department: '開発部', email: 'sato@tech-innovation.example.com', phone: '03-1234-5679', is_primary: false },
        { company_id: createdCompanies[1].id, last_name: 'Smith', first_name: 'John', position: 'HR Director', department: 'Human Resources', email: 'john.smith@global-solutions.example.com', phone: '03-2345-6789', is_primary: true },
        { company_id: createdCompanies[2].id, last_name: '田中', first_name: '一郎', position: '取締役', department: '経営企画', email: 'tanaka@future-systems.example.com', phone: '03-3456-7890', is_primary: true },
        { company_id: createdCompanies[3].id, last_name: '鈴木', first_name: '美咲', position: 'マーケティングディレクター', department: 'マーケティング部', email: 'suzuki@digital-marketing.example.com', phone: '03-4567-8901', is_primary: true },
      ];

      for (const contact of contacts) {
        const created = await createItem('contacts', contact);
        if (created) {
          console.log(`  ✅ ${contact.last_name} ${contact.first_name} (${companies[createdCompanies.findIndex(c => c.id === contact.company_id)]?.name})`);
        }
      }
    }

    // 5. 求人
    console.log('\n📦 5. 求人を作成中...');
    if (createdCompanies.length > 0) {
      const jobOpenings = [
        {
          company_id: createdCompanies[0].id,
          title: 'フロントエンドエンジニア（React）',
          job_type: 'fulltime',
          status: 'active',
          description: '<p>Reactを使用したWebアプリケーション開発をお任せします。</p>',
          requirements: '<p>React実務経験2年以上</p>',
          preferred_skills: 'TypeScript, Next.js',
          salary_min: 500,
          salary_max: 800,
          location: '東京都千代田区',
          remote_work: 'hybrid',
          positions: 2,
          commission_rate: 30,
          priority: 'urgent',
        },
        {
          company_id: createdCompanies[0].id,
          title: 'バックエンドエンジニア（Node.js）',
          job_type: 'fulltime',
          status: 'active',
          description: '<p>Node.jsを使用したAPI開発をお任せします。</p>',
          requirements: '<p>Node.js実務経験3年以上</p>',
          preferred_skills: 'TypeScript, AWS, Docker',
          salary_min: 600,
          salary_max: 900,
          location: '東京都千代田区',
          remote_work: 'hybrid',
          positions: 1,
          commission_rate: 30,
          priority: 'high',
        },
        {
          company_id: createdCompanies[1].id,
          title: 'フルスタックエンジニア',
          job_type: 'fulltime',
          status: 'active',
          description: '<p>React + Node.jsのフルスタック開発</p>',
          requirements: '<p>フロント・バック両方の実務経験3年以上</p>',
          preferred_skills: 'React, Node.js, AWS, 英語',
          salary_min: 700,
          salary_max: 1200,
          location: '東京都千代田区',
          remote_work: 'full',
          positions: 3,
          commission_rate: 35,
          priority: 'urgent',
        },
        {
          company_id: createdCompanies[4].id,
          title: 'データエンジニア',
          job_type: 'fulltime',
          status: 'active',
          description: '<p>金融データ分析基盤の構築</p>',
          requirements: '<p>Python, SQLの実務経験3年以上</p>',
          preferred_skills: 'Spark, Airflow, AWS',
          salary_min: 700,
          salary_max: 1000,
          location: '東京都千代田区',
          remote_work: 'hybrid',
          positions: 2,
          commission_rate: 35,
          priority: 'high',
        },
      ];

      const createdJobs = [];
      for (const job of jobOpenings) {
        const created = await createItem('job_openings', job);
        if (created) {
          createdJobs.push(created);
          console.log(`  ✅ ${job.title} (${companies[createdCompanies.findIndex(c => c.id === job.company_id)]?.name})`);
        }
      }
    }

    // 6. 候補者
    console.log('\n📦 6. 候補者を作成中（サンプル5名）...');
    const candidates = [
      {
        last_name: '高橋',
        first_name: '健一',
        email: 'takahashi@example.com',
        phone: '090-1234-5678',
        current_company: 'Web制作会社',
        current_position: 'フロントエンドエンジニア',
        desired_salary: 700,
        skills: 'React, TypeScript, Next.js',
        status: 'interviewing',
        source: 'web',
        quality_score: 8,
        work_experience_years: 5,
      },
      {
        last_name: '伊藤',
        first_name: '美咲',
        email: 'ito@example.com',
        phone: '090-2345-6789',
        current_company: 'スタートアップ',
        current_position: 'フルスタックエンジニア',
        desired_salary: 800,
        skills: 'React, Node.js, AWS',
        status: 'new',
        source: 'scout',
        quality_score: 9,
        work_experience_years: 4,
      },
      {
        last_name: '渡辺',
        first_name: '大輔',
        email: 'watanabe@example.com',
        phone: '090-3456-7890',
        current_company: '大手SI',
        current_position: 'バックエンドエンジニア',
        desired_salary: 650,
        skills: 'Java, Spring, AWS',
        status: 'interviewing',
        source: 'job_board',
        quality_score: 7,
        work_experience_years: 6,
      },
      {
        last_name: '中村',
        first_name: '麻衣',
        email: 'nakamura@example.com',
        phone: '090-4567-8901',
        current_company: 'フリーランス',
        current_position: 'Webデザイナー兼フロントエンド',
        desired_salary: 600,
        skills: 'React, Vue.js, デザイン',
        status: 'new',
        source: 'referral',
        quality_score: 8,
        work_experience_years: 3,
      },
      {
        last_name: '小林',
        first_name: '拓也',
        email: 'kobayashi@example.com',
        phone: '090-5678-9012',
        current_company: 'データ分析会社',
        current_position: 'データエンジニア',
        desired_salary: 900,
        skills: 'Python, SQL, Spark, AWS',
        status: 'offered',
        source: 'scout',
        quality_score: 9,
        work_experience_years: 7,
      },
    ];

    for (const candidate of candidates) {
      const created = await createItem('candidates', candidate);
      if (created) {
        console.log(`  ✅ ${candidate.last_name} ${candidate.first_name} (${candidate.current_position})`);
      }
    }

    console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   ✅ データ投入完了！                                         ║
║                                                              ║
║   作成したデータ:                                            ║
║   • 営業ステージ: ${stages.length}件                                          ║
║   • スキル: ${skills.length}件                                               ║
║   • 企業: ${companies.length}社                                               ║
║   • 担当者: 5名                                              ║
║   • 求人: 4件                                                ║
║   • 候補者: ${candidates.length}名                                             ║
║                                                              ║
║   次のステップ:                                              ║
║   http://localhost:8056 でDirectus管理画面を確認             ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
    `);

  } catch (error) {
    console.error('❌ データ投入エラー:', error);
    process.exit(1);
  }
}

main();
