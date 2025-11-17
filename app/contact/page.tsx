'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(data.message);
        setFormData({ name: '', email: '', subject: '', message: '' });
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <Container className="py-12">
      <Breadcrumb items={[{ label: 'Liên hệ' }]} />

      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-charcoal-900 mb-4">Liên hệ với chúng tôi</h1>
          <p className="text-lg text-charcoal-700">
            Bạn có câu hỏi, góp ý hay muốn hợp tác? Hãy liên hệ với chúng tôi!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="text-center p-6 bg-whisper rounded-lg">
            <div className="w-12 h-12 bg-teal-900 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-charcoal-900 mb-2">Email</h3>
            <p className="text-charcoal-700">contact@legalhub.vn</p>
          </div>

          <div className="text-center p-6 bg-whisper rounded-lg">
            <div className="w-12 h-12 bg-teal-900 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-charcoal-900 mb-2">Điện thoại</h3>
            <p className="text-charcoal-700">+84 123 456 789</p>
          </div>

          <div className="text-center p-6 bg-whisper rounded-lg">
            <div className="w-12 h-12 bg-teal-900 rounded-lg flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-charcoal-900 mb-2">Địa chỉ</h3>
            <p className="text-charcoal-700">Hà Nội, Việt Nam</p>
          </div>
        </div>

        <div className="card p-8">
          <h2 className="text-2xl font-bold text-charcoal-900 mb-6">Gửi tin nhắn</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Họ và tên"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Nguyễn Văn A"
              />

              <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="email@example.com"
              />
            </div>

            <Input
              label="Chủ đề"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Chủ đề tin nhắn"
            />

            <div>
              <label className="block text-sm font-medium text-charcoal-900 mb-2">
                Nội dung
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="input resize-none"
                placeholder="Nội dung tin nhắn của bạn..."
              />
            </div>

            {message && (
              <div
                className={`p-4 rounded-lg ${
                  status === 'success'
                    ? 'bg-success/10 text-success'
                    : 'bg-error/10 text-error'
                }`}
              >
                {message}
              </div>
            )}

            <Button type="submit" size="lg" disabled={status === 'loading'}>
              {status === 'loading' ? 'Đang gửi...' : 'Gửi tin nhắn'}
            </Button>
          </form>
        </div>
      </div>
    </Container>
  );
}
