import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { ArticleGrid } from '@/components/blog/ArticleGrid';
import { Pagination } from '@/components/ui/Pagination';
import { getPublishedPosts } from '@/lib/blog';
import { POSTS_PER_PAGE } from '@/lib/constants';

interface BlogPageProps {
  searchParams: {
    page?: string;
  };
}

export const metadata = {
  title: 'Tất cả bài viết',
  description: 'Khám phá tất cả bài viết về nghề luật, kỹ năng và kinh nghiệm',
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const currentPage = Number(searchParams.page) || 1;
  const allPosts = await getPublishedPosts();

  // Pagination
  const totalPosts = allPosts.length;
  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const posts = allPosts.slice(startIndex, endIndex);

  return (
    <Container className="py-12">
      <Breadcrumb items={[{ label: 'Bài viết' }]} />

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-charcoal-900 mb-4">Tất cả bài viết</h1>
        <p className="text-lg text-charcoal-700">
          Khám phá {totalPosts} bài viết về nghề luật, kỹ năng và kinh nghiệm
        </p>
      </div>

      <ArticleGrid posts={posts} />

      <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/blog" />
    </Container>
  );
}
