import Link from 'next/link';

/** The page title is already the single <h1>; demote any h1 inside the imported body to h2. */
function demoteBodyHeadings(html = '') {
  return html.replace(/<h1(\s[^>]*)?>/gi, '<h2$1>').replace(/<\/h1>/gi, '</h2>');
}

function canonicalizeBodyLinks(html = '') {
  const replacements = [
    [/https?:\/\/(?:www\.)?kayagnhlondon\.com\/restaurants-and-bars\/kings-cross-bars\/?/gi, '/restaurants-and-bars/gnh-bar/'],
    [/https?:\/\/(?:www\.)?kayagnhlondon\.com\/restaurants-and-bars\/gnh-bar\/?/gi, '/restaurants-and-bars/gnh-bar/'],
    [/https?:\/\/(?:www\.)?kayagnhlondon\.com\/restaurants-and-bars\/kings-cross-restaurant\/?/gi, '/restaurants-and-bars/kings-cross-restaurant/'],
    [/https?:\/\/(?:www\.)?kayagnhlondon\.com\/our-rooms\/?/gi, '/our-rooms/'],
    [/https?:\/\/(?:www\.)?kayagnhlondon\.com\/blogs\/?/gi, '/blogs/'],
    [/https?:\/\/(?:www\.)?kayagnhlondon\.com\/?(?=["'])/gi, '/'],
    [/href="\/gnh-bar\/?"/gi, 'href="/restaurants-and-bars/gnh-bar/"'],
    [/href="\/rails-restaurant\/?"/gi, 'href="/restaurants-and-bars/kings-cross-restaurant/"'],
    [/href="\/our-rooms\/?"/gi, 'href="/our-rooms/"'],
    [/href="\/tr\/restoranlar-ve-barlar\/kaya-gnh-bar\/?"/gi, 'href="/tr/restoranlar-ve-barlar/gnh-bar/"'],
  ];
  return replacements.reduce((result, [pattern, value]) => result.replace(pattern, value), html);
}

export default function BlogPostDetail({ post, locale = 'en' }) {
  const bodyHtml = canonicalizeBodyLinks(demoteBodyHeadings(post.contentHtml));
  const backHref = locale === 'tr' ? '/tr/yerel-rehber/' : '/local-guide/';

  return (
    <article className="blog-post-detail">
      <div className="container blog-post-detail-inner">
        <header className="blog-post-detail-header">
          <Link href={backHref} className="blog-post-detail-back">
            ← {locale === 'tr' ? 'Yerel Rehber' : 'Local Guide'}
          </Link>
          <h1 className="blog-post-detail-title">{post.title}</h1>
        </header>
        {post.featuredImage ? (
          <figure className="blog-post-detail-hero">
            <img src={post.featuredImage} alt="" loading="eager" decoding="async" />
          </figure>
        ) : null}
        <div
          className="blog-post-body wp-content"
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />
      </div>
    </article>
  );
}
