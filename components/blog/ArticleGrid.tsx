import { Post } from '@/lib/types';
import { ArticleCard } from './ArticleCard';

interface ArticleGridProps {
  posts: Post[];
}

export function ArticleGrid({ posts }: ArticleGridProps) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-charcoal-500 text-lg">Không tìm thấy bài viết nào.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <ArticleCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
