import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { CategoryTag } from '@/components/blog/CategoryTag';
import { ShareButtons } from '@/components/blog/ShareButtons';
import { ReadingProgress } from '@/components/blog/ReadingProgress';
import { TableOfContents } from '@/components/blog/TableOfContents';
import { RelatedPosts } from '@/components/blog/RelatedPosts';
import { getPostBySlug, getAllSlugs, getPublishedPosts, getRelatedPosts } from '@/lib/blog';
import { formatDate } from '@/lib/utils';
import { CATEGORIES, SITE_NAME } from '@/lib/constants';
import { Clock, Calendar, User } from 'lucide-react';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return {
      title: 'Không tìm thấy bài viết',
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://legalhub.vn';

  return {
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    keywords: post.seo?.keywords || post.tags,
    authors: [{ name: post.author.name }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [post.author.name],
      images: [
        {
          url: post.featuredImage,
          alt: post.featuredImageAlt || post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.featuredImage],
    },
    alternates: {
      canonical: post.seo?.canonical || `${siteUrl}/blog/${post.slug}`,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post || post.status !== 'published') {
    notFound();
  }

  const allPosts = await getPublishedPosts();
  const relatedPosts = getRelatedPosts(post, allPosts, 3);

  const categoryInfo = CATEGORIES.find((c) => c.value === post.category);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://legalhub.vn';
  const articleUrl = `${siteUrl}/blog/${post.slug}`;

  return (
    <>
      <ReadingProgress />

      <Container className="py-12">
        <Breadcrumb
          items={[
            { label: 'Bài viết', href: '/blog' },
            { label: categoryInfo?.label || post.category, href: `/blog/category/${post.category}` },
            { label: post.title },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <article>
              {/* Header */}
              <header className="mb-8">
                <CategoryTag category={post.category} />

                <h1 className="text-4xl md:text-5xl font-bold text-charcoal-900 mt-4 mb-4">
                  {post.title}
                </h1>

                <p className="text-xl text-charcoal-700 mb-6">{post.excerpt}</p>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-charcoal-500 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{post.author.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </div>
                  {post.readingTime && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.readingTime}</span>
                    </div>
                  )}
                </div>

                {/* Featured Image */}
                <div className="aspect-video relative rounded-lg overflow-hidden bg-gray-200 mb-6">
                  <Image
                    src={post.featuredImage}
                    alt={post.featuredImageAlt || post.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Share Buttons */}
                {post.advanced?.showShare !== false && (
                  <ShareButtons url={articleUrl} title={post.title} />
                )}
              </header>

              {/* Content */}
              <div
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm font-medium text-charcoal-700">Tags:</span>
                    {post.tags.map((tag) => (
                      <a
                        key={tag}
                        href={`/blog/tag/${tag}`}
                        className="text-sm text-charcoal-500 hover:text-teal-900 transition"
                      >
                        #{tag}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {/* Related Posts */}
            {post.advanced?.showRelated !== false && <RelatedPosts posts={relatedPosts} />}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            {post.advanced?.showTOC !== false && <TableOfContents />}
          </aside>
        </div>
      </Container>
    </>
  );
}
