import PageHero from '@/components/PageHero';
import { getLocale } from 'next-intl/server';
import { EditorialIntro, ImageCta } from '@/components/Editorial';
import { getCareersIntro, getVacancies } from '@/lib/careers';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  return getRouteMetadata({
    locale,
    routeKey: 'careers',
    title: isTr ? 'Kariyer' : 'Careers',
    description: isTr
      ? 'King’s Cross St Pancras’ın kalbindeki lüks butik Kaya Great Northern Hotel’de kariyer fırsatlarını ve açık pozisyonları keşfedin.'
      : 'Careers at Kaya Great Northern Hotel — current vacancies at a luxury boutique hotel in the heart of King’s Cross St Pancras.',
  });
}

export default async function CareersPage() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  const careerIntro = getCareersIntro(locale);
  const [vacancy] = getVacancies(locale);
  const hasVacancy = Boolean(vacancy);

  return (
    <>
      <PageHero
        image="/img/IMG_2831.webp"
        tag={isTr ? 'Kariyer' : 'Careers'}
        title={isTr ? 'Ekibimize Katılın' : 'Join the Team'}
        description={isTr ? 'Samimi, özenli ve doğal bir yaklaşımla içten misafirperverlik.' : 'Honest, thoughtful hospitality with fun, friendly and natural charm.'}
        secondaryHref="#vacancies"
        secondaryLabel={isTr ? 'Açık Pozisyonlar' : 'Current Vacancies'}
      />

      <EditorialIntro
        tag={careerIntro.tag}
        title={careerIntro.title}
        text={careerIntro.text}
        image={careerIntro.image}
      />

      <section className="section job-section" id="vacancies" aria-label={isTr ? 'Güncel ilanlar' : 'Current vacancies'}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">{isTr ? 'Güncel İlanlar' : 'Current Vacancies'}</span>
            <h2 className="section-title">{isTr ? 'Açık Pozisyonlar' : 'Open Positions'}</h2>
            <div className="title-ornament" />
          </div>

          {hasVacancy ? (
            <>
              <article className="job-lead reveal">
                <span className="editorial-eyebrow">{vacancy.location}</span>
                <h3 className="job-title">{vacancy.title}</h3>
                <p className="job-tagline">{vacancy.tagline}</p>

                <div className="job-meta">
                  {vacancy.meta.map((item) => (
                    <div key={item.label}>
                      <span className="job-meta-label">{item.label}</span>
                      <span className="job-meta-value">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="job-intro">
                  {vacancy.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>

                <a className="btn btn-primary" href={vacancy.applyUrl} target="_blank" rel="noopener noreferrer">
                  {isTr ? 'Caterer Üzerinden Başvurun' : 'Apply via Caterer'}
                </a>
              </article>

              {vacancy.blocks.map((block, index) => (
                <div className="job-block reveal" key={block.title}>
                  <div className="job-block-label">
                    <span className="editorial-eyebrow">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{block.title}</h3>
                  </div>
                  <div className="job-block-body">
                    {block.text?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {block.items ? (
                      <ul className={`job-list${block.twoColumns ? '' : ' job-list--single'}`}>
                        {block.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    ) : null}
                  </div>
                </div>
              ))}
            </>
          ) : (
            <p className="job-empty reveal">{isTr ? 'Şu anda açık bir pozisyon bulunmuyor. Lütfen daha sonra tekrar kontrol edin.' : 'There are no open positions at the moment. Please check back soon.'}</p>
          )}
        </div>
      </section>

      {hasVacancy ? (
        <ImageCta
          image="/img/basic/gnh-hero-exterior-1600_3.webp"
          tag={isTr ? 'Ekibimize katılmaya hazır mısınız?' : 'Ready to join the team?'}
          title={isTr ? `${vacancy.title} pozisyonuna başvurun` : `Apply for the ${vacancy.title} position`}
          description={isTr ? 'Başvurular yalnızca Caterer üzerinden kabul edilmektedir.' : 'Please note that applications will only be accepted via Caterer.'}
          href={vacancy.applyUrl}
          cta={isTr ? 'Caterer Üzerinden Başvurun' : 'Apply via Caterer'}
        />
      ) : null}
    </>
  );
}
