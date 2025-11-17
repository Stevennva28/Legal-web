import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <Container className="py-20">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-teal-900">404</h1>
          <h2 className="text-3xl font-bold text-charcoal-900 mt-4 mb-4">
            Không tìm thấy trang
          </h2>
          <p className="text-lg text-charcoal-700">
            Rất tiếc, trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/" className="inline-flex items-center gap-2">
            <Home className="w-4 h-4" />
            Về trang chủ
          </Button>
          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại
          </Button>
        </div>

        <div className="mt-12">
          <p className="text-charcoal-700 mb-4">Có thể bạn đang tìm:</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/blog"
              className="text-teal-900 hover:text-teal-700 underline transition"
            >
              Tất cả bài viết
            </Link>
            <Link
              href="/about"
              className="text-teal-900 hover:text-teal-700 underline transition"
            >
              Về chúng tôi
            </Link>
            <Link
              href="/contact"
              className="text-teal-900 hover:text-teal-700 underline transition"
            >
              Liên hệ
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}
