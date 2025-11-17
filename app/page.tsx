import { Hero } from '@/components/sections/Hero';
import { FeaturedPosts } from '@/components/sections/FeaturedPosts';
import { Newsletter } from '@/components/sections/Newsletter';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ArticleGrid } from '@/components/blog/ArticleGrid';
import { getFeaturedPosts, getPublishedPosts } from '@/lib/blog';
import { CATEGORIES } from '@/lib/constants';

export default async function HomePage() {
  const featuredPosts = await getFeaturedPosts(3);
  const recentPosts = await getPublishedPosts();
  const latestPosts = recentPosts.slice(0, 6);

  return (
    <>
      <Hero />

      {featuredPosts.length > 0 && <FeaturedPosts posts={featuredPosts} />}

      {/* Latest Posts */}
      <section className="py-16 bg-whisper">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-charcoal-900">Bài viết mới nhất</h2>
            <Button href="/blog" variant="outline">
              Xem tất cả
            </Button>
          </div>

          <ArticleGrid posts={latestPosts} />
        </Container>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <Container>
          <h2 className="text-3xl font-bold text-charcoal-900 mb-8 text-center">
            Khám phá theo chủ đề
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => (
              <a
                key={category.value}
                href={`/blog/category/${category.value}`}
                className="card p-6 hover:shadow-xl transition-shadow group"
              >
                <div className="w-12 h-12 bg-teal-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-white text-2xl font-bold">
                    {category.label[0]}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-charcoal-900 mb-2 group-hover:text-teal-900 transition">
                  {category.label}
                </h3>
                <p className="text-charcoal-700">{category.description}</p>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <Newsletter />
    </>
  );
}
