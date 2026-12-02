const COPY = {
  en: {
    lead: "From morning coffee to late-night cocktails, GNH Bar reimagines the traditional railway bar at King's Cross",
    paragraphs: [
      "A reinvention of the traditional railway bar – where business is done, journeys pause and friendships are built. Located beside King's Cross and St Pancras stations, GNH Bar is the hotel's lively meeting point for travellers and locals alike.",
      "Blending British heritage with global influences, it's as suited to a morning coffee or quick beer as it is to cocktails and champagne, moving seamlessly from relaxed daytime spot to vibrant evening destination.",
    ],
    imageAlt: "GNH Bar terrace at King's Cross",
    hoursLabel: 'Opening hours',
    open: 'Open Daily',
    breakfast: 'Breakfast',
  },
  tr: {
    lead: "Sabah kahvesinden gece kokteyllerine, GNH Bar King's Cross'un klasik demiryolu barı geleneğini yeniden yorumluyor",
    paragraphs: [
      "İş görüşmelerinin yapıldığı, yolculuklara mola verildiği ve dostlukların kurulduğu klasik demiryolu barının çağdaş yorumu. King's Cross ve St Pancras istasyonlarının hemen yanında yer alan GNH Bar, hem yolcuların hem de Londralıların canlı buluşma noktasıdır.",
      "Britanya mirasını dünya mutfaklarından ilhamlarla buluşturan barımız; sabah kahvesi veya kısa bir bira molası için olduğu kadar kokteyl ve şampanya için de idealdir. Günün sakin atmosferinden akşamın canlı ritmine kusursuzca geçer.",
    ],
    imageAlt: "King's Cross'taki GNH Bar terası",
    hoursLabel: 'Çalışma saatleri',
    open: 'Her Gün Açık',
    breakfast: 'Kahvaltı',
  },
};

export default function GnhBarOpener({ locale = 'en' }) {
  const copy = COPY[locale] || COPY.en;
  return (
    <section className="gnh-bar-opener editorial-intro--top" aria-label="GNH Bar & Terrace">
      <div className="container">
        <h1 className="editorial-eyebrow gnh-bar-opener-title reveal">GNH Bar &amp; Terrace</h1>

        <h2 className="gnh-bar-opener-lead reveal">
          {copy.lead}
        </h2>

        <figure className="gnh-bar-opener-media reveal">
          <img
            src="/img/basic/gnh-bar-terrace-new.jpg"
            alt={copy.imageAlt}
            width={1024}
            height={682}
            loading="eager"
          />
        </figure>

        <div className="gnh-bar-opener-body reveal">
          <div className="gnh-bar-opener-prose">
            {copy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          <aside className="gnh-bar-opener-aside" aria-label={copy.hoursLabel}>
            <div className="bar-hours bar-hours--compact">
              <p>
                <span>{copy.open}</span> 8am – 11pm
              </p>
              <p>
                <span>{copy.breakfast}</span> 8am – 11am
              </p>
            </div>
            <img
              className="bar-intro-logo"
              src="/img/basic/gnh-bar-logo.webp"
              alt="GNH Bar, King's Cross"
              width={200}
              height={70}
            />
          </aside>
        </div>
      </div>
    </section>
  );
}
