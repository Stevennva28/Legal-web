'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(data.message);
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.error);
      }
    } catch (error) {
      setStatus('error');
      setMessage('Có lỗi xảy ra. Vui lòng thử lại.');
    }

    setTimeout(() => {
      setStatus('idle');
      setMessage('');
    }, 5000);
  };

  return (
    <section className="py-16 bg-teal-900 text-white">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-6">
            <Mail className="w-8 h-8" />
          </div>

          <h2 className="text-3xl font-bold mb-4">Đăng ký nhận bài viết mới</h2>
          <p className="text-lg mb-8 text-white/90">
            Nhận thông báo về các bài viết mới nhất về nghề luật, kinh nghiệm và kiến thức bổ ích
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email của bạn"
              required
              disabled={status === 'loading'}
              className="flex-1 px-4 py-3 rounded-lg bg-white text-charcoal-900 focus:outline-none focus:ring-2 focus:ring-white disabled:opacity-50"
            />
            <Button
              type="submit"
              variant="secondary"
              disabled={status === 'loading'}
              className="px-8"
            >
              {status === 'loading' ? 'Đang xử lý...' : 'Đăng ký'}
            </Button>
          </form>

          {message && (
            <p
              className={`mt-4 text-sm ${
                status === 'success' ? 'text-success' : 'text-error'
              }`}
            >
              {message}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
