'use client';

import { useState } from 'react';
import './register.css';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    email: '',
    phone: '',
    currentCompany: '',
    currentPosition: '',
    desiredSalary: '',
    experienceYears: '',
    skills: '',
    availability: 'negotiable',
    motivation: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: data.message || '登録が完了しました。',
        });
        // フォームをリセット
        setFormData({
          lastName: '',
          firstName: '',
          email: '',
          phone: '',
          currentCompany: '',
          currentPosition: '',
          desiredSalary: '',
          experienceYears: '',
          skills: '',
          availability: 'negotiable',
          motivation: '',
          message: '',
        });
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || '登録に失敗しました。',
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'ネットワークエラーが発生しました。',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="register-hero">
        <div className="container">
          <h1>人材登録フォーム</h1>
          <p>あなたのキャリアの可能性を広げる第一歩</p>
        </div>
      </section>

      <div className="container">
        <div className="register-content">
          <div className="register-intro">
            <h2>登録の流れ</h2>
            <div className="flow-steps">
              <div className="flow-step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>フォーム入力</h3>
                  <p>下記フォームに必要事項を入力</p>
                </div>
              </div>
              <div className="flow-step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>担当者連絡</h3>
                  <p>24時間以内に担当者からご連絡</p>
                </div>
              </div>
              <div className="flow-step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>カウンセリング</h3>
                  <p>キャリアアドバイザーと面談</p>
                </div>
              </div>
            </div>
          </div>

          {submitStatus.type && (
            <div className={`alert alert-${submitStatus.type}`}>
              {submitStatus.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="register-form">
            <h2>基本情報</h2>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="lastName">
                  姓 <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="firstName">
                  名 <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">
                  メールアドレス <span className="required">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">
                  電話番号 <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="090-1234-5678"
                  required
                />
              </div>
            </div>

            <h2>現在の状況</h2>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="currentCompany">現在の勤務先</label>
                <input
                  type="text"
                  id="currentCompany"
                  name="currentCompany"
                  value={formData.currentCompany}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="currentPosition">現在の役職</label>
                <input
                  type="text"
                  id="currentPosition"
                  name="currentPosition"
                  value={formData.currentPosition}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="experienceYears">実務経験年数</label>
                <input
                  type="number"
                  id="experienceYears"
                  name="experienceYears"
                  value={formData.experienceYears}
                  onChange={handleChange}
                  placeholder="5"
                  min="0"
                />
              </div>

              <div className="form-group">
                <label htmlFor="desiredSalary">希望年収（万円）</label>
                <input
                  type="number"
                  id="desiredSalary"
                  name="desiredSalary"
                  value={formData.desiredSalary}
                  onChange={handleChange}
                  placeholder="600"
                  min="0"
                  step="50"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="skills">
                スキル・経験 <span className="required">*</span>
              </label>
              <textarea
                id="skills"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                rows={4}
                placeholder="例: React, TypeScript, Node.js, AWS等"
                required
              />
            </div>

            <h2>希望条件</h2>

            <div className="form-group">
              <label htmlFor="availability">入社可能時期</label>
              <select
                id="availability"
                name="availability"
                value={formData.availability}
                onChange={handleChange}
              >
                <option value="immediate">即日可能</option>
                <option value="within_month">1ヶ月以内</option>
                <option value="within_2months">2ヶ月以内</option>
                <option value="within_3months">3ヶ月以内</option>
                <option value="negotiable">要相談</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="motivation">転職動機・キャリア目標</label>
              <textarea
                id="motivation"
                name="motivation"
                value={formData.motivation}
                onChange={handleChange}
                rows={4}
                placeholder="転職を考えている理由や、今後のキャリアで実現したいことをお聞かせください"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">その他・ご要望</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="その他、ご質問やご要望があればお聞かせください"
              />
            </div>

            <div className="form-privacy">
              <p>
                <small>
                  ご入力いただいた個人情報は、転職支援サービスの提供のみに使用し、
                  お客様の同意なく第三者に提供することはございません。
                </small>
              </p>
            </div>

            <div className="form-submit">
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? '送信中...' : '登録する'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

