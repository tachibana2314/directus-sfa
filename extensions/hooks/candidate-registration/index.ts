import { defineHook } from '@directus/extensions-sdk';

/**
 * Candidate Registration Hook
 * 
 * Webフォームからの候補者登録時に実行されるフック
 * - 登録通知
 * - 自動タスク作成
 * - ログ出力
 */

interface CandidatePayload {
  last_name: string;
  first_name: string;
  email: string;
  phone?: string;
  source?: string;
  quality_score?: number;
  skills?: string;
  created_at?: string;
}

interface TaskPayload {
  title: string;
  description: string;
  due_date: string;
  priority: 'urgent' | 'high' | 'medium' | 'low';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  related_to_type: 'company' | 'job' | 'candidate' | 'application';
  candidate_id: number | string;
}

export default defineHook(({ filter, action }, { services, database, getSchema }) => {
  // 候補者が登録される前の処理
  filter('candidates.items.create', (input: CandidatePayload) => {
    console.log('📝 新規候補者登録:', {
      name: `${input.last_name} ${input.first_name}`,
      email: input.email,
      source: input.source,
      timestamp: new Date().toISOString()
    });

    // 登録日時を自動設定
    if (!input.created_at) {
      input.created_at = new Date().toISOString();
    }

    // 品質スコアのデフォルト値
    if (!input.quality_score) {
      input.quality_score = 5; // デフォルト: 普通
    }

    return input;
  });

  // 候補者が登録された後の処理
  action('candidates.items.create', async ({ payload, key, schema }: any) => {
    console.log('✅ 候補者登録完了:', {
      id: key,
      name: `${payload.last_name} ${payload.first_name}`,
      email: payload.email,
      timestamp: new Date().toISOString()
    });

    // Webからの登録の場合、自動でタスクを作成
    if (payload.source === 'web') {
      try {
        const { ItemsService } = services;
        
        // 3日後の日付を計算
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 3);

        // タスクサービスを初期化
        const tasksService = new ItemsService('tasks', { 
          schema: await getSchema(),
          accountability: { admin: true }
        });

        // タスクを作成（初回連絡）
        const taskData: TaskPayload = {
          title: `【初回連絡】${payload.last_name} ${payload.first_name}様`,
          description: `Webフォームから登録された候補者へ初回連絡を行ってください。\n\nメール: ${payload.email}\n電話: ${payload.phone || '未登録'}`,
          due_date: dueDate.toISOString(),
          priority: 'high',
          status: 'pending',
          related_to_type: 'candidate',
          candidate_id: key,
        };

        await tasksService.createOne(taskData);

        console.log('📋 タスク自動作成:', {
          candidate_id: key,
          task: '初回連絡',
          due_date: dueDate.toISOString()
        });
      } catch (error) {
        console.error('❌ タスク作成エラー:', error);
        if (error instanceof Error) {
          console.error('エラー詳細:', error.message);
        }
      }
    }

    // 高スキル候補者の場合は通知
    if (payload.quality_score && payload.quality_score >= 8) {
      console.log('🌟 優秀な候補者が登録されました!', {
        id: key,
        name: `${payload.last_name} ${payload.first_name}`,
        quality_score: payload.quality_score,
        skills: payload.skills
      });
      // ここでSlack通知やメール送信を実装可能
    }
  });

  // 候補者情報が更新された時の処理
  action('candidates.items.update', ({ payload, keys }: any) => {
    console.log('🔄 候補者情報更新:', {
      ids: keys,
      updates: Object.keys(payload),
      timestamp: new Date().toISOString()
    });
  });
});
