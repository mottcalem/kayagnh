import PageHero from '@/components/PageHero';
import { getLocale } from 'next-intl/server';
import { getRouteMetadata } from '@/lib/seo-metadata';

export async function generateMetadata() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  return getRouteMetadata({
    locale,
    routeKey: 'privacy',
    title: isTr ? 'Gizlilik Politikası' : 'Privacy Policy',
    description: isTr
      ? 'Kaya Great Northern Hotel’in kişisel bilgilerinizi nasıl topladığını, kullandığını ve koruduğunu öğrenin.'
      : 'Privacy Policy for Kaya Great Northern Hotel — how we collect, use and protect your personal data across our websites and services.',
  });
}

const websites = [
  'https://kayagnhlondon.com',
  'https://gnhlondon.com',
  'https://www.railslondon.com',
  'https://gnhbar.com',
];

const providers = [
  { name: 'Oracle', role: 'Hotel reservations', url: 'https://www.oracle.com/legal/privacy/index.html' },
  { name: 'OpenTable', role: 'Restaurant reservations', url: 'https://www.opentable.co.uk/legal/privacy-policy' },
  { name: 'Mailchimp', role: 'Marketing emails', url: 'https://mailchimp.com/about/security/' },
  { name: 'Fydelia', role: 'Public access Wi-Fi', url: 'https://www.fydelia.com/privacy-policy/' },
  { name: 'D3R', role: 'Digital services', url: 'https://d3r.com/privacy-policy' },
  { name: 'Kaya Hotels & Resorts', role: null, url: 'https://kayahotels.com/en/kisisel-verilerin-korunmasi' },
];

const tr = {
  title: 'Gizlilik Politikası',
  description: 'Kişisel bilgilerinizi nasıl topladığımızı, kullandığımızı ve koruduğumuzu öğrenin.',
  registered: 'Kayıtlı adres',
  notice: 'Bu gizlilik bildirimi aşağıdaki web siteleri için geçerlidir:',
  aboutTitle: 'Bu politika hakkında',
  about: 'Kaya Great Northern Hotel, gizliliğinizi korumayı ve kişisel bilgilerinizin güvenli ve sorumlu bir şekilde işlenmesini sağlamayı taahhüt eder. Bu politika, aşağıdaki durumlar dâhil olmak üzere verilerinizi nasıl topladığımızı, kullandığımızı ve koruduğumuzu açıklar:',
  aboutItems: ['Web sitelerimizi kullandığınızda', 'Web sitemiz üzerinden rezervasyon yaptığınızda', 'Web sitemiz üzerinden bilgi talebinde bulunduğunuzda', 'Halka açık Wi-Fi hizmetimizi kullandığınızda'],
  definitionTitle: 'Kişisel Verinin Tanımı',
  definition: 'Kişisel veri, bir kişiyi doğrudan veya dolaylı olarak tanımlayan her türlü bilgidir. Kişisel verilerinizi paylaşarak bu politika doğrultusunda kullanılmasını kabul etmiş olursunuz.',
  collectedTitle: 'Toplanan Veriler',
  collected: 'Aşağıdaki durumlar gibi çeşitli yollarla bilgi toplarız:',
  collectedItems: ['Rezervasyon yaptığınızda', 'Restoranlarımızı veya barlarımızı ziyaret ettiğinizde (ör. tercihleriniz ve alerjileriniz)', 'Bilgi talebinde bulunduğunuzda', 'Pazarlama e-postalarına kaydolduğunuzda', 'Wi-Fi hizmetimizi kullandığınızda', 'Web sitelerimizde gezindiğinizde'],
  retention: 'Yasalar daha uzun süre saklamamızı gerektirmediği sürece bu verileri genellikle son ziyaretinizden itibaren en az 24 ay boyunca saklarız.',
  useTitle: 'Bilgilerinizi Nasıl Kullanıyoruz?',
  use: 'Kişisel verilerinizi yalnızca aşağıdaki meşru amaçlar doğrultusunda kullanırız:',
  useItems: ['İç kayıtların tutulması', 'Rezervasyon onaylarının ve ziyaret sonrası geri bildirim taleplerinin gönderilmesi', 'Ürün ve hizmetlerimizin geliştirilmesi', 'Onay vermiş olmanız hâlinde pazarlama iletişimlerinin gönderilmesi', 'Web sitesi içeriğinin kişiselleştirilmesi', 'Kampanyaların ve ticari girişimlerin değerlendirilmesi'],
  accessTitle: 'Bilgilerinize Kimler Erişebilir?',
  access: 'Kişisel bilgilerinizi üçüncü taraflara satmayız, dağıtmayız veya kiralamayız. Verileriniz yalnızca bizim adımıza hizmet sunan aşağıdaki sağlayıcılarla paylaşılabilir:',
  privacy: 'Gizlilik politikası',
  transfers: 'Bazı sağlayıcılar verileri ABD gibi AB dışındaki ülkelerde saklayabilir. Bu durumlarda ilgili sağlayıcılar, geçerli veri koruma çerçeveleri kapsamında sertifikalıdır veya eşdeğer sözleşmesel güvencelere tabidir.',
  cookiesTitle: 'Çerezler',
  cookies: 'Web sitelerimiz çerezleri aşağıdaki amaçlarla kullanır:',
  cookieItems: ['Oturum açma işlemlerini doğrulamak ve güvence altına almak', 'Deneyiminizi kişiselleştirmek', 'Site performansını ve kullanımını analiz etmek', 'Dolandırıcılık faaliyetlerini önlemek'],
  cookieNote: 'Tarayıcı ayarlarınız üzerinden çerezleri devre dışı bırakabilirsiniz; ancak bu durumda bazı özellikler amaçlandığı şekilde çalışmayabilir.',
  cookieConsent: 'Google Analytics 4 analiz teknolojisi ile Meta Pixel pazarlama teknolojisi yalnızca ilgili izni vermeniz hâlinde etkinleştirilir. Tercihlerinizi site altbilgisindeki “Gizlilik ayarları” bağlantısından istediğiniz zaman değiştirebilirsiniz.',
  choicesTitle: 'Tercihleriniz',
  choices: 'Pazarlama iletişimlerini yalnızca önceden onay vermiş olmanız hâlinde alırsınız. E-postalarımızdaki bağlantıyı kullanarak veya data.protection@gnhlondon.com adresinden bizimle iletişime geçerek tercihlerinizi dilediğiniz zaman değiştirebilir ya da abonelikten ayrılabilirsiniz.',
  rightsTitle: 'Haklarınız',
  rights: 'GDPR kapsamında aşağıdaki haklara sahipsiniz:',
  rightItems: ['Verilerinize erişme, verilerinizi düzeltme veya silme', 'Belirli veri işleme faaliyetlerini kısıtlama veya bunlara itiraz etme', 'Geçerli olduğu durumlarda onayınızı geri çekme'],
  rightsNote: 'Bu haklarınızı kullanmak için lütfen gm@gnhlondon.com adresine e-posta gönderin. Talebinizi işleme almadan önce kimliğinizi doğrulayacağız.',
  complaintsTitle: 'Şikâyetler',
  complaints: 'Verilerinizi işleme şeklimizle ilgili endişeleriniz varsa lütfen gm@gnhlondon.com adresinden bizimle iletişime geçin.',
  ico: 'Ayrıca Bilgi Komiserliği Ofisi ile https://ico.org.uk adresinden iletişime geçebilirsiniz.',
  updatesTitle: 'Bu Politikadaki Güncellemeler',
  updates: 'Bu Gizlilik Politikası’nı zaman zaman güncelleyebiliriz. En güncel sürüm her zaman web sitelerimizde yayımlanacaktır.',
};

export default async function PrivacyPolicyPage() {
  const locale = await getLocale();
  const isTr = locale === 'tr';
  return (
    <>
      <PageHero
        image="/img/basic/IC-SAYFA-BEYAZ-SAYFA.webp"
        tag={isTr ? 'Yasal' : 'Legal'}
        title={isTr ? tr.title : 'Privacy Policy'}
        description={isTr ? tr.description : 'How we collect, use and protect your personal information.'}
      />

      <section className="section legal-section" aria-label="Privacy Policy">
        <div className="container">
          <article className="legal-article reveal">
            <header className="legal-header">
              <h2 className="legal-title">Kaya Great Northern Hotel</h2>
              <p className="legal-text">
                <strong>{isTr ? tr.registered : 'Registered address'}:</strong> Kaya Great Northern Hotel, King&apos;s Cross St Pancras International
                Station, Pancras Road, London, England, N1C 4TB
              </p>
              <p className="legal-text">{isTr ? tr.notice : 'This privacy notice applies to the following websites:'}</p>
              <ul className="legal-bullets">
                {websites.map((url) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {url}
                    </a>
                  </li>
                ))}
              </ul>
            </header>

            <section className="legal-block">
              <h3 className="legal-block-title">{isTr ? tr.aboutTitle : 'About this policy'}</h3>
              <p className="legal-text">
                {isTr ? tr.about : 'Kaya Great Northern Hotel is committed to protecting your privacy and ensuring your personal information is handled in a safe and responsible way. This policy explains how we collect, use, and safeguard your data, including when:'}
              </p>
              <ul className="legal-bullets">
                {(isTr ? tr.aboutItems : ['You use our websites', 'You make a booking through our website', 'You make enquiries on our website', 'You use our public access Wi-Fi']).map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section className="legal-block">
              <h3 className="legal-block-title">{isTr ? tr.definitionTitle : 'Definition of Personal Data'}</h3>
              <p className="legal-text">
                {isTr ? tr.definition : 'Personal data refers to any information that identifies an individual, directly or indirectly. By providing your personal data, you agree that it may be used in accordance with this policy.'}
              </p>
            </section>

            <section className="legal-block">
              <h3 className="legal-block-title">{isTr ? tr.collectedTitle : 'Data Collected'}</h3>
              <p className="legal-text">{isTr ? tr.collected : 'We collect information in various ways, such as when:'}</p>
              <ul className="legal-bullets">
                {(isTr ? tr.collectedItems : ['You make a booking', 'You visit our restaurants or bars (e.g., preferences, allergies)', 'You make an enquiry', 'You sign up to marketing emails', 'You use our Wi-Fi', 'You browse our websites']).map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="legal-text">
                {isTr ? tr.retention : 'We generally keep this data for a minimum of 24 months after your last visit, unless we are required by law to retain it longer.'}
              </p>
            </section>

            <section className="legal-block">
              <h3 className="legal-block-title">{isTr ? tr.useTitle : 'How We Use Your Information'}</h3>
              <p className="legal-text">{isTr ? tr.use : 'We only use your personal data for legitimate purposes, such as:'}</p>
              <ul className="legal-bullets">
                {(isTr ? tr.useItems : ['Internal record keeping', 'Sending booking confirmations and post-visit feedback', 'Improving our products and services', 'Sending marketing communications (where you have opted in)', 'Customising website content', 'Evaluating promotions and business initiatives']).map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section className="legal-block">
              <h3 className="legal-block-title">{isTr ? tr.accessTitle : 'Who Has Access to Your Information'}</h3>
              <p className="legal-text">
                {isTr ? tr.access : 'We do not sell, distribute, or lease your personal information to third parties. Your data may be shared only with service providers who deliver services on our behalf, such as:'}
              </p>
              <ul className="legal-defs">
                {providers.map((p) => (
                  <li key={p.name}>
                    <strong>{p.name}</strong>
                    {p.role ? ` – ${p.role}` : ''}
                    {' · '}
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      {isTr ? tr.privacy : 'Privacy policy'}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="legal-text">
                {isTr ? tr.transfers : 'Some providers may store data outside the EU, such as in the US. In these cases, they are certified under the EU–US Privacy Shield framework or are bound by equivalent contractual safeguards.'}
              </p>
            </section>

            <section className="legal-block">
              <h3 className="legal-block-title">{isTr ? tr.cookiesTitle : 'Cookies'}</h3>
              <p className="legal-text">{isTr ? tr.cookies : 'Our websites use cookies to:'}</p>
              <ul className="legal-bullets">
                {(isTr ? tr.cookieItems : ['Verify and secure logins', 'Personalise your experience', 'Analyse site performance and usage', 'Prevent fraudulent activity']).map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="legal-text">
                {isTr ? tr.cookieNote : 'You may opt out of cookies via your browser settings, though some features may not function as intended.'}
              </p>
              <p className="legal-text">
                {isTr
                  ? tr.cookieConsent
                  : 'Google Analytics 4 analytics technology and Meta Pixel marketing technology are activated only when you grant the relevant permission. You can change your choices at any time through the “Privacy settings” link in the footer.'}
              </p>
            </section>

            <section className="legal-block">
              <h3 className="legal-block-title">{isTr ? tr.choicesTitle : 'Your Choices'}</h3>
              <p className="legal-text">
                {isTr ? tr.choices : <>You will only receive marketing communications if you have given prior consent. You can change your
                preferences or unsubscribe at any time by using the link in our emails or contacting us at{' '}
                <a href="mailto:data.protection@gnhlondon.com">data.protection@gnhlondon.com</a>.</>}
              </p>
            </section>

            <section className="legal-block">
              <h3 className="legal-block-title">{isTr ? tr.rightsTitle : 'Your Rights'}</h3>
              <p className="legal-text">{isTr ? tr.rights : 'Under GDPR, you have the right to:'}</p>
              <ul className="legal-bullets">
                {(isTr ? tr.rightItems : ['Access, correct, or delete your data', 'Restrict or object to certain processing', 'Withdraw consent where applicable']).map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="legal-text">
                {isTr ? tr.rightsNote : <>To exercise these rights, please email{' '}
                <a href="mailto:gm@gnhlondon.com">gm@gnhlondon.com</a>. We will verify your identity before processing
                any requests.</>}
              </p>
            </section>

            <section className="legal-block">
              <h3 className="legal-block-title">{isTr ? tr.complaintsTitle : 'Complaints'}</h3>
              <p className="legal-text">
                {isTr ? tr.complaints : <>If you have concerns about how we handle your data, please contact{' '}
                <a href="mailto:gm@gnhlondon.com">gm@gnhlondon.com</a>.
                </>}
              </p>
              <p className="legal-text">
                {isTr ? tr.ico : <>You can also contact the Information Commissioner&apos;s Office at{' '}
                <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
                  https://ico.org.uk
                </a>
                .</>}
              </p>
            </section>

            <section className="legal-block">
              <h3 className="legal-block-title">{isTr ? tr.updatesTitle : 'Updates to This Policy'}</h3>
              <p className="legal-text">
                {isTr ? tr.updates : 'We may update this Privacy Policy from time to time. The latest version will always be available on our websites.'}
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
