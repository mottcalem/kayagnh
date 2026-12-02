export default function LocalGuideOpener({ locale = 'en' }) {
  const isTr = locale === 'tr';
  return (
    <section className="local-guide-opener" aria-label="Local Guide introduction">
      <div className="container local-guide-opener-grid">
        <figure className="local-guide-opener-media reveal">
          <img
            src="/img/basic/local-guide-opener.webp"
            alt={isTr ? 'Thames kıyısından London Eye manzarasını izleyen çift' : 'Couple enjoying a view of the London Eye from the Thames'}
            loading="eager"
            fetchPriority="high"
          />
        </figure>
        <div className="local-guide-opener-copy-wrap reveal">
          <p className="local-guide-opener-eyebrow">
            <span>{isTr ? 'Unutulmaz bir seyahate dönüştürün' : 'Make it a trip to remember'}</span>
          </p>
          <p className="local-guide-opener-copy">
            {isTr ? <>İster <strong>çok özel bir hafta sonu kaçamağı</strong> planlıyor ister{' '}
            <strong>Londra&apos;yı ilk kez ziyaret ediyor</strong> olun, başkentin dört bir yanından özenle seçtiğimiz önerilerle size ilham verelim. <strong>Yerel hazineleri keşfediyor</strong>, hem bizim hem de <strong>Londra&apos;nın en sevilen turistik noktalarını</strong> sizin için öne çıkarıyoruz.</> : <>Whether you&apos;re planning an <strong>extra special weekend away</strong> or{' '}
            <strong>visiting London for the first time</strong>, let us inspire you with our cherry-picked
            delights from around the capital. We <strong>uncover local gems</strong> and highlight some of{' '}
            <strong>our favourite, and London&apos;s finest, attractions.</strong></>}
          </p>
        </div>
      </div>
    </section>
  );
}
