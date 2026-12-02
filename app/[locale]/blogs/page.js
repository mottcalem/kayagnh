import Link from 'next/link';
import { getLocale } from 'next-intl/server';
import PageHero from '@/components/PageHero';
import { blogPath, getBlogListingPosts } from '@/lib/blog';
import { getSelfCanonicalMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  return getSelfCanonicalMetadata({
    path: isTr ? '/tr/bloglar/' : '/blogs/',
    title: 'Blog',
    description: isTr
      ? 'Kaya Great Northern Hotel’den King’s Cross rehberleri, mevsimsel öneriler ve hikâyeler.'
      : 'Stories, guides and seasonal inspiration from Kaya Great Northern Hotel, King’s Cross.',
  });
}

function formatPostDate(dateStr, locale) {
  if (!dateStr) return '';
  const date = new Date(dateStr.replace(' ', 'T'));
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(locale === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function excerptFromHtml(html) {
  const text = html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= 180) return text;
  return `${text.slice(0, 177).trim()}…`;
}

export default async function BlogIndexPage() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  const posts = getBlogListingPosts(locale);

  return (
    <>
      <PageHero
        image="/img/basic/gnh-hero-exterior-1600_3.webp"
        tag="Blog"
        title={isTr ? 'Tüm Yazılar' : 'All Blogs'}
        description={isTr ? 'King’s Cross’un kalbinden rehberler, mevsimsel öneriler ve hikâyeler.' : 'Guides, seasons and stories from the heart of King’s Cross.'}
      />

      <section className="section blog-index-section" aria-label="Blog posts">
        <div className="container">
          <ul className="blog-index-list">
            {posts.map((post) => (
              <li key={post.slug} className="blog-index-item reveal">
                <Link href={blogPath(post.slug, locale)} className="blog-index-card">
                  {post.featuredImage ? (
                    <span className="blog-index-media">
                      <img src={post.featuredImage} alt="" />
                    </span>
                  ) : null}
                  <span className="blog-index-body">
                    <time className="blog-index-date" dateTime={post.date}>
                      {formatPostDate(post.date, locale)}
                    </time>
                    <h2 className="blog-index-title">{post.title}</h2>
                    <p className="blog-index-excerpt">{excerptFromHtml(post.contentHtml)}</p>
                    <span className="blog-index-cta">{isTr ? 'Devamını Okuyun' : 'Read More'} &rarr;</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {!posts.length ? (
            <p className="job-empty reveal">{isTr ? 'Henüz yayımlanmış Türkçe bir blog yazısı bulunmuyor.' : 'There are no published blog posts yet.'}</p>
          ) : null}
        </div>
      </section>
    </>
  );
}
