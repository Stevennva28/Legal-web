import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { ArticleGrid } from '@/components/blog/ArticleGrid';
import { getPostsByCategory } from '@/lib/blog';
import { CATEGORIES } from '@/lib/constants';
import { Category } from '@/lib/types';

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.value,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const categoryInfo = CATEGORIES.find((c) => c.value === params.category);

  if (!categoryInfo) {
    return { title: 'Danh mục không tồn tại' };
  }

  return {
    title: categoryInfo.label,
    description: categoryInfo.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const categoryInfo = CATEGORIES.find((c) => c.value === params.category);

  if (!categoryInfo) {
    notFound();
  }

  const posts = await getPostsByCategory(params.category);

  return (
    <Container className="py-12">
      <Breadcrumb
        items={[
          { label: 'Bài viết', href: '/blog' },
          { label: categoryInfo.label },
        ]}
      />

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-charcoal-900 mb-4">
          {categoryInfo.label}
        </h1>
        <p className="text-lg text-charcoal-700">
          {categoryInfo.description} - {posts.length} bài viết
        </p>
      </div>

      <ArticleGrid posts={posts} />
    </Container>
  );
}
