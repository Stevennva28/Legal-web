import Link from 'next/link';
import { Post } from '@/lib/types';
import { ArticleCard } from '@/components/blog/ArticleCard';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

interface FeaturedPostsProps {
  posts: Post[];
}

export function FeaturedPosts({ posts }: FeaturedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section className="py-16 bg-white">
      <Container>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-charcoal-900">Bài viết nổi bật</h2>
          <Button href="/blog" variant="outline">
            Xem tất cả
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </section>
  );
}
