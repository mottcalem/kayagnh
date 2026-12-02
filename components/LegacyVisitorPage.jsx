import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { EditorialFeature, EditorialIntro, ImageCta } from '@/components/Editorial';

function RichText({ paragraphs = [], bullets = [] }) {
  return (
    <>
      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {bullets.length ? (
        <ul className="offer-benefits legacy-visitor-list">
          {bullets.map((item) => <li key={item}>{item}</li>)}
        </ul>
      ) : null}
    </>
  );
}

export default function LegacyVisitorPage({ page, locale }) {
  const isTr = locale === 'tr';
  const contactHref = isTr ? '/tr/iletisim/' : '/contact-us/';

  return (
    <>
      <PageHero
        image={page.heroImage}
        tag={page.eyebrow || 'Kaya Great Northern Hotel'}
        title={page.title}
        description={page.description}
        primaryBook={page.heroBook !== false}
        primaryHref={page.heroBook === false ? page.primaryHref : undefined}
        primaryLabel={page.primaryLabel || (isTr ? 'Rezervasyon Yapın' : 'Book a Room')}
        secondaryHref={page.secondaryHref || contactHref}
        secondaryLabel={page.secondaryLabel || (isTr ? 'Bizimle İletişime Geçin' : 'Contact Us')}
        overlayDark
      />

      <EditorialIntro
        tag={page.intro.tag}
        title={page.intro.title}
        text={page.intro.text}
        image={page.intro.image}
        imageAlt={page.intro.imageAlt || page.intro.title}
      >
        <RichText paragraphs={page.intro.paragraphs} bullets={page.intro.bullets} />
        {page.intro.href ? (
          <Link className="editorial-link" href={page.intro.href}>
            {page.intro.cta} <span aria-hidden="true">↗</span>
          </Link>
        ) : null}
      </EditorialIntro>

      {page.sections.map((section, index) => (
        <EditorialFeature
          key={`${section.title}-${index}`}
          tag={section.tag}
          title={section.title}
          text={section.text}
          image={section.image}
          imageAlt={section.imageAlt || section.title}
          href={section.href}
          cta={section.cta}
          reverse={index % 2 === 1}
          className={section.dark ? 'editorial-feature--dark' : ''}
        >
          <RichText paragraphs={section.paragraphs} bullets={section.bullets} />
        </EditorialFeature>
      ))}

      {page.finalCta ? (
        <ImageCta
          image={page.finalCta.image || page.heroImage}
          tag={page.finalCta.tag}
          title={page.finalCta.title}
          description={page.finalCta.text}
          href={page.finalCta.href || contactHref}
          cta={page.finalCta.cta || (isTr ? 'İletişime Geçin' : 'Get in Touch')}
        />
      ) : null}
    </>
  );
}
