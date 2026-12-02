import posts from './blog-posts.json';

const isTurkishPost = (post) =>
  post.categories?.some((category) => ['blogs-tr', 'bloglar', 'teklifler', 'etkinlikler'].includes(category.nicename));

const isBlogPost = (post) =>
  post.categories?.some((category) => ['blogs-en', 'blogs-tr', 'bloglar'].includes(category.nicename));

/** Published WordPress posts under /blogs/[slug] */
export function getBlogPost(slug, locale = 'en') {
  return getBlogPosts(locale).find((post) => post.slug === slug) ?? null;
}

export function getBlogSlugs(locale = 'en') {
  return getBlogPosts(locale).map((post) => post.slug);
}

export function getBlogPosts(locale = 'en') {
  return posts.filter((post) => isBlogPost(post) && (locale === 'tr' ? isTurkishPost(post) : !isTurkishPost(post)));
}

/** Same order as the live /blogs index. Winter leads; newer posts are not date-sorted. */
const BLOG_LISTING_ORDER = [
  'london-autumn-winter-kings-cross-st-pancras',
  'easter-kings-cross-kaya-gnh',
  'afternoon-tea-in-london-britains-favourite-tradition',
  'things-to-do-london-spring-summer-2026',
];

/** English editorial posts for the /blogs index */
export function getBlogListingPosts(locale = 'en') {
  const listing = getBlogPosts(locale);
  const bySlug = new Map(listing.map((post) => [post.slug, post]));
  const ordered = BLOG_LISTING_ORDER.map((slug) => bySlug.get(slug)).filter(Boolean);

  for (const post of listing) {
    if (!BLOG_LISTING_ORDER.includes(post.slug)) ordered.push(post);
  }

  return ordered;
}

export function blogPath(slug, locale = 'en') {
  return locale === 'tr' ? `/tr/bloglar/${slug}/` : `/blogs-en/${slug}/`;
}
