import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SITE_TAGLINE } from '@/lib/constants';

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-whisper to-white py-20 md:py-32">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal-900 mb-6 text-balance">
            {SITE_TAGLINE}
          </h1>
          <p className="text-xl md:text-2xl text-charcoal-700 mb-8">
            Kinh nghiệm, kiến thức và góc nhìn từ cộng đồng luật Việt Nam
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/blog" size="lg">
              Khám phá bài viết
            </Button>
            <Button href="/about" variant="outline" size="lg">
              Về chúng tôi
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
