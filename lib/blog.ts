import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';
import { Post, ArchiveGroup } from './types';
import { getReadingTime } from './utils';

const postsDirectory = path.join(process.cwd(), 'content/blog');

export async function getAllPosts(): Promise<Post[]> {
  try {
    // Check if directory exists
    if (!fs.existsSync(postsDirectory)) {
      return [];
    }

    const fileNames = fs.readdirSync(postsDirectory);
    const allPostsData = await Promise.all(
      fileNames
        .filter((fileName) => fileName.endsWith('.md'))
        .map(async (fileName) => {
          const slug = fileName.replace(/\.md$/, '');
          return await getPostBySlug(slug);
        })
    );

    // Filter out null values and sort by date
    return allPostsData
      .filter((post): post is Post => post !== null)
      .sort((a, b) => {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });
  } catch (error) {
    console.error('Error getting all posts:', error);
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.md`);

    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    // Process markdown to HTML
    const processedContent = await remark()
      .use(gfm)
      .use(html, { sanitize: false })
      .process(content);
    const contentHtml = processedContent.toString();

    const readingTime = getReadingTime(content);

    return {
      slug,
      title: data.title || '',
      excerpt: data.excerpt || '',
      date: data.date || new Date().toISOString(),
      updated: data.updated,
      category: data.category || 'career',
      tags: data.tags || [],
      featuredImage: data.featuredImage || '/images/placeholder.jpg',
      featuredImageAlt: data.featuredImageAlt || data.title,
      content: contentHtml,
      status: data.status || 'published',
      featured: data.featured || false,
      seo: data.seo,
      author: data.author || {
        name: 'Admin',
        email: '',
        avatar: '',
        bio: '',
      },
      advanced: data.advanced || {
        comments: true,
        showTOC: true,
        showShare: true,
        showRelated: true,
      },
      readingTime,
    };
  } catch (error) {
    console.error(`Error getting post ${slug}:`, error);
    return null;
  }
}

export async function getPublishedPosts(): Promise<Post[]> {
  const allPosts = await getAllPosts();
  return allPosts.filter((post) => post.status === 'published');
}

export async function getFeaturedPosts(limit: number = 3): Promise<Post[]> {
  const publishedPosts = await getPublishedPosts();
  return publishedPosts.filter((post) => post.featured).slice(0, limit);
}

export async function getPostsByCategory(category: string): Promise<Post[]> {
  const publishedPosts = await getPublishedPosts();
  return publishedPosts.filter((post) => post.category === category);
}

export async function getPostsByTag(tag: string): Promise<Post[]> {
  const publishedPosts = await getPublishedPosts();
  return publishedPosts.filter((post) => post.tags.includes(tag));
}

export function getRelatedPosts(currentPost: Post, allPosts: Post[], limit: number = 3): Post[] {
  return allPosts
    .filter((post) => post.slug !== currentPost.slug && post.status === 'published')
    .map((post) => {
      let score = 0;

      // Same category = +3 points
      if (post.category === currentPost.category) score += 3;

      // Shared tags = +1 per tag
      const sharedTags = post.tags.filter((tag) => currentPost.tags.includes(tag));
      score += sharedTags.length;

      return { post, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.post);
}

export async function getAllTags(): Promise<string[]> {
  const allPosts = await getPublishedPosts();
  const tagsSet = new Set<string>();

  allPosts.forEach((post) => {
    post.tags.forEach((tag) => tagsSet.add(tag));
  });

  return Array.from(tagsSet).sort();
}

export async function getArchive(): Promise<ArchiveGroup> {
  const publishedPosts = await getPublishedPosts();

  return publishedPosts.reduce((acc: ArchiveGroup, post) => {
    const date = new Date(post.date);
    const year = date.getFullYear();
    const month = date.getMonth();

    if (!acc[year]) acc[year] = {};
    if (!acc[year][month]) acc[year][month] = [];

    acc[year][month].push(post);
    return acc;
  }, {});
}

export async function getPostsByYearMonth(year: number, month?: number): Promise<Post[]> {
  const publishedPosts = await getPublishedPosts();

  return publishedPosts.filter((post) => {
    const postDate = new Date(post.date);
    const postYear = postDate.getFullYear();
    const postMonth = postDate.getMonth();

    if (month !== undefined) {
      return postYear === year && postMonth === month;
    }
    return postYear === year;
  });
}

export async function getAllSlugs(): Promise<string[]> {
  try {
    if (!fs.existsSync(postsDirectory)) {
      return [];
    }

    const fileNames = fs.readdirSync(postsDirectory);
    return fileNames
      .filter((fileName) => fileName.endsWith('.md'))
      .map((fileName) => fileName.replace(/\.md$/, ''));
  } catch (error) {
    console.error('Error getting all slugs:', error);
    return [];
  }
}
