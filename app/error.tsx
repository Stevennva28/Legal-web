'use client';

import { useEffect } from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Error:', error);
  }, [error]);

  return (
    <Container className="py-20">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-error/10 rounded-full mb-6">
            <AlertCircle className="w-10 h-10 text-error" />
          </div>
          <h1 className="text-3xl font-bold text-charcoal-900 mb-4">Có lỗi xảy ra</h1>
          <p className="text-lg text-charcoal-700">
            Rất tiếc, đã xảy ra lỗi khi tải trang này. Vui lòng thử lại sau.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={reset} className="inline-flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Thử lại
          </Button>
          <Button href="/" variant="outline" className="inline-flex items-center gap-2">
            <Home className="w-4 h-4" />
            Về trang chủ
          </Button>
        </div>
      </div>
    </Container>
  );
}
