export const CAREERS_INTRO = {
  tag: 'Our Hotel',
  title: 'A small hotel with big character',
  text: 'Kaya Great Northern Hotel is a small, independent boutique hotel restored with timeless elegance — offering seriously good food and drinks, and a team that delivers honest, thoughtful hospitality with fun, friendly and natural charm.',
  image: '/img/basic/gnh-hero-exterior-1600_3.webp',
};

const TR_CAREERS_INTRO = {
  tag: 'Otelimiz',
  title: 'Büyük karaktere sahip butik bir otel',
  text: 'Kaya Great Northern Hotel, zamansız bir zarafetle restore edilmiş bağımsız bir butik oteldir. Seçkin yeme-içme deneyimleri sunan ekibimiz; samimi, özenli ve doğal bir yaklaşımla içten bir misafirperverlik sağlar.',
  image: '/img/basic/gnh-hero-exterior-1600_3.webp',
};

export function getCareersIntro(locale = 'en') {
  return locale === 'tr' ? TR_CAREERS_INTRO : CAREERS_INTRO;
}

const ALL_VACANCIES = [
  {
    id: 'sales-manager',
    published: false,
    title: 'Sales Manager',
    location: 'Kaya Great Northern Hotel · King’s Cross, London',
    tagline: 'Join One of London’s Most Iconic Boutique Hotels',
    applyUrl: 'https://www.caterer.com/job/107788288',
    meta: [
      { label: 'Department', value: 'Sales & Marketing' },
      { label: 'Reports To', value: 'Director of Sales & Marketing' },
      { label: 'Location', value: 'King’s Cross, London' },
      { label: 'Apply Via', value: 'Caterer' },
    ],
    intro: [
      'Kaya Great Northern Hotel is a luxury boutique hotel located in the heart of King’s Cross St Pancras. We are proud to offer exceptional service, stylish accommodation and long-lasting relationships with our guests and corporate partners.',
      'We are looking for an experienced, passionate and commercially driven Sales Manager to join our team.',
      'Reporting directly to the Director of Sales & Marketing, you will play a key role in growing the hotel’s corporate business, developing new client relationships and maximising room revenue.',
      'This is a proactive, client-facing role. We are looking for someone who enjoys being out of the office, meeting people, networking and winning new business.',
    ],
    blocks: [
      {
        title: 'The Role',
        text: [
          'As Sales Manager, you will be responsible for driving new corporate business while maintaining and growing our existing client portfolio.',
          'Working closely with the Director of Sales & Marketing, Revenue, Reservations and Operations teams, you will develop sales strategies, negotiate corporate agreements and identify opportunities to increase revenue across the hotel.',
          'You will also lead and support our Sales Executive, helping to prioritise daily activities and ensuring excellent service for our clients.',
          'As part of a small and collaborative commercial team, you will provide support across the Sales Office, including covering Meetings & Events enquiries during holidays and assisting with day-to-day sales operations when required.',
        ],
      },
      {
        title: 'Key Responsibilities',
        twoColumns: true,
        items: [
          'Proactively identify and secure new corporate business.',
          'Build strong relationships with local, national and international companies.',
          'Develop business with corporate clients, business travel agencies and travel management companies.',
          'Manage and grow a portfolio of existing corporate accounts.',
          'Negotiate and renew corporate agreements.',
          'Prepare and submit annual corporate RFPs.',
          'Conduct regular sales appointments, networking events and hotel show rounds.',
          'Represent the hotel at exhibitions, client events and industry functions.',
          'Work closely with the Revenue team to maximise commercial opportunities.',
          'Lead, support and motivate the Sales Executive.',
          'Maintain an active sales pipeline and accurate client records.',
          'Prepare weekly sales reports and monitor account performance.',
          'Support Meetings & Events enquiries during holiday periods.',
          'Deliver outstanding customer service and build long-term client relationships.',
        ],
      },
      {
        title: 'About You',
        text: ['We’re looking for someone who is ambitious, proactive and passionate about hotel sales.'],
        items: [
          'Previous hotel sales experience within the London market.',
          'A proven track record of winning new corporate business.',
          'Strong business development and account management experience.',
          'Experience negotiating corporate agreements and managing RFPs.',
          'Excellent communication, presentation and negotiation skills.',
          'Strong organisational and time management skills.',
          'A positive, professional and results-driven approach.',
          'The ability to build relationships quickly and confidently.',
          'Commercial awareness with a good understanding of hotel revenue management.',
        ],
      },
      {
        title: 'What We Offer',
        items: [
          'The opportunity to work at one of London’s most iconic boutique hotels.',
          'A supportive and collaborative working environment.',
          'The opportunity to make a real impact on the hotel’s commercial success.',
          'Annual performance-based bonus.',
          'Career development opportunities within Kaya Hotels & Resorts.',
          'Meals on duty, staff benefits and hotel discounts.',
          '£500 joining bonus if successful.',
        ],
      },
    ],
  },
];

/** Only vacancies with published !== false are shown on /careers. */
export const VACANCIES = ALL_VACANCIES.filter((job) => job.published !== false);
