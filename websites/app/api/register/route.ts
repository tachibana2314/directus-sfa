import { NextResponse } from 'next/server';

const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL || 'http://directus:8055';
const ADMIN_EMAIL = process.env.DIRECTUS_ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.DIRECTUS_ADMIN_PASSWORD || 'password';

// Admin認証トークンを取得
async function getAdminToken() {
  try {
    const authResponse = await fetch(`${DIRECTUS_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
      }),
    });

    if (!authResponse.ok) {
      throw new Error('Admin authentication failed');
    }

    const authData = await authResponse.json();
    return authData.data.access_token;
  } catch (error) {
    console.error('Admin authentication error:', error);
    throw error;
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Admin認証トークンを取得
    const adminToken = await getAdminToken();

    // Directusのcandidatesコレクションにデータを送信
    const response = await fetch(`${DIRECTUS_URL}/items/candidates`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        last_name: body.lastName,
        first_name: body.firstName,
        email: body.email,
        phone: body.phone,
        current_company: body.currentCompany,
        current_position: body.currentPosition,
        desired_salary: body.desiredSalary ? parseInt(body.desiredSalary) : null,
        skills: body.skills,
        status: 'new',
        source: 'web',
        notes: body.message,
        work_experience_years: body.experienceYears ? parseInt(body.experienceYears) : null,
        availability: body.availability,
        motivation: body.motivation,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Directus API Error:', error);
      return NextResponse.json(
        { error: '登録に失敗しました。もう一度お試しください。' },
        { status: 500 }
      );
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      message: '登録が完了しました。担当者より24時間以内にご連絡いたします。',
      candidateId: data.data.id,
    });
  } catch (error) {
    console.error('Registration Error:', error);
    return NextResponse.json(
      { error: '登録中にエラーが発生しました。' },
      { status: 500 }
    );
  }
}

