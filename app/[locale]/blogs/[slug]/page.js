import { notFound } from 'next/navigation';
import { getLocale } from 'next-intl/server';
import BlogPostDetail from '@/components/BlogPostDetail';
import { blogPath, getBlogPost, getBlogSlugs } from '@/lib/blog';
import { getSelfCanonicalMetadata } from '@/lib/seo-metadata';

const descriptionFromPost = (post) => {
  const text = (post.excerpt || post.contentHtml)
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > 160 ? `${text.slice(0, 157).trim()}…` : text;
};

export function generateStaticParams() {
  return [...new Set([...getBlogSlugs('en'), ...getBlogSlugs('tr')])].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const locale = await getLocale();
  const post = getBlogPost(slug, locale);

  if (!post) {
    return { title: 'Blog' };
  }

  return getSelfCanonicalMetadata({
    path: blogPath(slug, locale),
    title: post.title,
    description: descriptionFromPost(post),
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const locale = await getLocale();
  const post = getBlogPost(slug, locale);

  if (!post) {
    notFound();
  }

  return <BlogPostDetail post={post} locale={locale} />;
}
