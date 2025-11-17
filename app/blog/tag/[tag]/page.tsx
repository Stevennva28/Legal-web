import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { ArticleGrid } from '@/components/blog/ArticleGrid';
import { getPostsByTag } from '@/lib/blog';

interface TagPageProps {
  params: {
    tag: string;
  };
}

export async function generateMetadata({ params }: TagPageProps) {
  const decodedTag = decodeURIComponent(params.tag);

  return {
    title: `Tag: ${decodedTag}`,
    description: `Tất cả bài viết với tag "${decodedTag}"`,
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const decodedTag = decodeURIComponent(params.tag);
  const posts = await getPostsByTag(decodedTag);

  return (
    <Container className="py-12">
      <Breadcrumb
        items={[
          { label: 'Bài viết', href: '/blog' },
          { label: `Tag: ${decodedTag}` },
        ]}
      />

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-charcoal-900 mb-4">
          Tag: {decodedTag}
        </h1>
        <p className="text-lg text-charcoal-700">{posts.length} bài viết</p>
      </div>

      <ArticleGrid posts={posts} />
    </Container>
  );
}
