import Link from 'next/link';
import Image from 'next/image';
import { Clock, Calendar } from 'lucide-react';
import { Post } from '@/lib/types';
import { CategoryTag } from './CategoryTag';
import { formatDate } from '@/lib/utils';

interface ArticleCardProps {
  post: Post;
}

export function ArticleCard({ post }: ArticleCardProps) {
  return (
    <article className="card group">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="aspect-video relative overflow-hidden bg-gray-200">
          <Image
            src={post.featuredImage}
            alt={post.featuredImageAlt || post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      <div className="p-6">
        <CategoryTag category={post.category} />

        <Link href={`/blog/${post.slug}`}>
          <h3 className="text-xl font-semibold text-charcoal-900 mt-3 mb-2 hover:text-teal-900 transition line-clamp-2 group-hover:text-teal-900">
            {post.title}
          </h3>
        </Link>

        <p className="text-charcoal-700 line-clamp-2 mb-4">{post.excerpt}</p>

        <div className="flex items-center justify-between text-sm text-charcoal-500">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </div>
            {post.readingTime && (
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{post.readingTime}</span>
              </div>
            )}
          </div>
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              <Link
                key={tag}
                href={`/blog/tag/${tag}`}
                className="text-xs text-charcoal-500 hover:text-teal-900 transition"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
