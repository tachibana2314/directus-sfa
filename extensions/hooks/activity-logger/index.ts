import { defineHook } from '@directus/extensions-sdk';

/**
 * Activity Logger Hook（サンプル拡張機能）
 * 
 * このフックは、候補者や企業の作成・更新時にログを出力します。
 * 実際の運用では、監査ログやSlack通知などに活用できます。
 */

interface CandidateInput {
  last_name: string;
  first_name: string;
  email: string;
}

interface CompanyInput {
  name: string;
  industry?: string;
}

interface ApplicationPayload {
  probability?: number;
  expected_commission?: number;
}

export default defineHook(({ filter, action }) => {
  // 候補者が作成される前にログ出力
  filter('candidates.items.create', (input: CandidateInput) => {
    console.log('🆕 新しい候補者が登録されます:', {
      name: `${input.last_name} ${input.first_name}`,
      email: input.email,
      timestamp: new Date().toISOString()
    });
    return input;
  });

  // 候補者が作成された後にログ出力
  action('candidates.items.create', ({ payload, key }: any) => {
    console.log('✅ 候補者が登録されました:', {
      id: key,
      name: `${payload.last_name} ${payload.first_name}`,
      timestamp: new Date().toISOString()
    });
  });

  // 企業が作成される前にログ出力
  filter('companies.items.create', (input: CompanyInput) => {
    console.log('🏢 新しい企業が登録されます:', {
      name: input.name,
      industry: input.industry,
      timestamp: new Date().toISOString()
    });
    return input;
  });

  // 企業が作成された後にログ出力
  action('companies.items.create', ({ payload, key }: any) => {
    console.log('✅ 企業が登録されました:', {
      id: key,
      name: payload.name,
      timestamp: new Date().toISOString()
    });
  });

  // 応募が作成された時の通知（成約可能性の高いケース）
  action('applications.items.create', ({ payload }: { payload: ApplicationPayload }) => {
    if (payload.probability && payload.probability >= 70) {
      console.log('🎯 高確率案件が発生しました!', {
        probability: payload.probability,
        expected_commission: payload.expected_commission,
        timestamp: new Date().toISOString()
      });
      // ここでSlack通知やメール送信などを実装可能
    }
  });
});

