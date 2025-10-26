'use client';

import { useEffect } from 'react';
import { apply } from '@directus/visual-editing';

// ブラウザからアクセス可能なDirectus URL（クライアントサイド用）
const DIRECTUS_EXTERNAL_URL = process.env.NEXT_PUBLIC_DIRECTUS_EXTERNAL_URL || 'http://localhost:8056';

export default function DirectusVisualEditing() {
  useEffect(() => {
    // Visual Editorを常に有効化（Directus内のiframeで表示される場合に対応）
    try {
      console.log('🚀 Initializing Directus Visual Editing...', {
        directusUrl: DIRECTUS_EXTERNAL_URL,
        href: window.location.href,
        searchParams: window.location.search
      });

      // Directus Visual Editingを適用
      apply({
        directusUrl: DIRECTUS_EXTERNAL_URL,
        onSaved: () => {
          console.log('✅ Content saved, reloading page...');
          // 保存後にページをリロード
          window.location.reload();
        },
      });

      console.log('✅ Directus Visual Editing enabled successfully');
    } catch (error) {
      console.error('❌ Error enabling Directus Visual Editing:', error);
    }
  }, []);

  return null;
}
