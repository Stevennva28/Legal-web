import Link from 'next/link';
import Image from 'next/image';
import { Post } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { Clock } from 'lucide-react';

interface RelatedPostsProps {
  posts: Post[];
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section className="mt-12 pt-12 border-t border-gray-200">
      <h2 className="text-2xl font-bold text-charcoal-900 mb-6">Bài viết liên quan</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article key={post.slug} className="card group">
            <Link href={`/blog/${post.slug}`}>
              <div className="aspect-video relative overflow-hidden bg-gray-200">
                <Image
                  src={post.featuredImage}
                  alt={post.featuredImageAlt || post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>

            <div className="p-4">
              <Link href={`/blog/${post.slug}`}>
                <h3 className="font-semibold text-charcoal-900 hover:text-teal-900 transition line-clamp-2 mb-2 group-hover:text-teal-900">
                  {post.title}
                </h3>
              </Link>

              <div className="flex items-center gap-3 text-xs text-charcoal-500">
                <time>{formatDate(post.date)}</time>
                {post.readingTime && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{post.readingTime}</span>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
