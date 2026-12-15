import { ALL_CANONICAL_ROUTES } from '@/lib/route-manifest';

const IMG = {
  exterior: '/img/basic/gnh-hero-exterior-1600_3.webp',
  aerial: '/img/basic/GNH-AerialView-1.webp',
  dining: '/img/basic/rails-interior-banquette.jpg',
  rails: '/img/basic/rails-exterior.webp',
  bar: '/img/basic/gnh-bar-terrace-new.jpg',
  tea: '/img/basic/rails-afternoon-tea-detail-new.jpg',
  room: '/img/basic/Victorian-Room-1.webp',
  couchette: '/img/basic/Couchette-Room-1.webp',
  kingsCross: '/img/basic/kings-cross-shops.jpg',
  camden: '/img/basic/camden.jpg',
  london: '/img/basic/london-favourites.jpg',
  guide: '/img/basic/local-guide-opener.webp',
  autumn: '/img/basic/local-guide-card-autumn.webp',
  spring: '/img/basic/local-guide-card-spring.webp',
  discount: '/img/basic/local-guide-card-discounts.webp',
  club: '/img/basic/KAYA-CLUB-SAYFASI-LOGO-DEGISIMI.webp',
  offer: '/img/basic/offers-website-special.webp',
  jazz: '/img/basic/jazz-wednesdays.webp',
  dj: '/img/basic/saturday-dj.webp',
};

const section = (title, text, image, extra = {}) => ({ title, text, image, ...extra });
const intro = (title, text, image, extra = {}) => ({ title, text, image, ...extra });
const cta = (title, text, href, label, image) => ({ title, text, href, cta: label, image });
const page = (title, description, introContent, sections, extra = {}) => ({
  title,
  description,
  heroImage: extra.heroImage || IMG.exterior,
  eyebrow: extra.eyebrow,
  intro: introContent,
  sections,
  finalCta: extra.finalCta,
  heroBook: extra.heroBook,
  primaryHref: extra.primaryHref,
  primaryLabel: extra.primaryLabel,
  secondaryHref: extra.secondaryHref,
  secondaryLabel: extra.secondaryLabel,
});

const EN = {
  '/restaurants-and-bars': page(
    'Restaurants & Bars',
    'From refined dining to relaxed drinks, discover three distinctive places to meet in the heart of King’s Cross.',
    intro('A table for every journey', 'RAILS Restaurant & Little Bar brings British classics and French finesse together on the hotel’s first floor, a fitting tribute to our position beside St Pancras International and Eurostar.', IMG.dining, {
      tag: 'Food & drink',
      paragraphs: ['Whether you are beginning an evening in London, meeting between trains or settling in after a day in the city, each space has its own pace and personality.'],
    }),
    [
      section('RAILS Restaurant', 'A relaxed yet refined restaurant and grill where familiar British cooking meets subtle French influence.', IMG.rails, { tag: 'Restaurant', href: '/restaurants-and-bars/kings-cross-restaurant/', cta: 'Discover RAILS' }),
      section('GNH Bar & Terrace', 'Bustling, welcoming and made for everything from a quick pre-train drink to cocktails, food and live music with friends.', IMG.bar, { tag: 'Bar & terrace', href: '/restaurants-and-bars/gnh-bar/', cta: 'Visit GNH Bar' }),
      section('Little Bar & Lounge', 'A quieter setting for conversation, fine wine, carefully made cocktails and an unhurried drink before or after dinner.', '/img/basic/rails-little-bar-interior.webp', { tag: 'Cocktail bar', href: '/restaurants-and-bars/little-bar/', cta: 'Discover Little Bar' }),
    ],
    { heroImage: IMG.dining, finalCta: cta('Plan your visit', 'Explore our dining spaces, then reserve directly with the venue for the latest availability.', '/contact-us/', 'Contact the hotel', IMG.tea) },
  ),
  '/about': page(
    'About Kaya Great Northern Hotel',
    'A London landmark since 1854, bringing Victorian character and contemporary boutique comfort together beside King’s Cross.',
    intro('A remarkable London arrival', 'Lewis Cubitt designed the hotel as part of the new railway age. Its sweeping curve of warm brick still marks the meeting point of King’s Cross and St Pancras today.', IMG.exterior, {
      tag: 'Since 1854',
      paragraphs: ['Inside, high ceilings, generous windows, curved corridors and wrought-iron staircases preserve the building’s sense of occasion while carefully considered rooms create a calm retreat from the city.'],
    }),
    [
      section('At the centre of the journey', 'Step outside for King’s Cross, St Pancras International, London Underground services and easy Eurostar access. London’s neighbourhoods and national rail connections begin moments from the door.', IMG.aerial, { tag: 'King’s Cross St Pancras' }),
      section('Heritage, thoughtfully renewed', 'The building’s original architectural character is the starting point for a distinctly modern stay: intimate rooms, welcoming dining spaces and personal service in one of London’s best-connected locations.', IMG.room, { tag: 'A boutique London stay', href: '/about/history-heritage/', cta: 'Explore our history' }),
    ],
    { finalCta: cta('Make the landmark your base', 'Stay at the point where London, the United Kingdom and continental Europe meet.', '/our-rooms/', 'Explore our rooms', IMG.exterior) },
  ),
  '/about/guest-information': page(
    'Guest Information',
    'Useful details for planning your arrival and enjoying a comfortable stay at Kaya Great Northern Hotel.',
    intro('Before you arrive', 'Check-in is from 15:00 and check-out is until 11:00. The hotel is beside King’s Cross and St Pancras International, making arrival by London Underground, national rail or Eurostar straightforward.', IMG.exterior, {
      tag: 'Plan your stay',
      paragraphs: ['If you have an accessibility requirement, a particular room request or need help coordinating your journey, please contact the hotel before arrival so the team can discuss the most suitable arrangements.'],
    }),
    [
      section('In your room', 'Guest rooms include an en-suite shower room, bath products and a hairdryer. Complimentary Wi-Fi is available throughout the hotel.', IMG.room, { tag: 'Comfort & connectivity', bullets: ['En-suite facilities', 'Complimentary Wi-Fi', 'Room categories designed for different stays'] }),
      section('Hotel assistance', 'The live hotel information lists a 24-hour front desk, concierge assistance, room service, express check-in and check-out, laundry and dry-cleaning services. Please confirm timing and charges directly with the team.', IMG.dining, { tag: 'During your stay', href: '/contact-us/', cta: 'Ask the hotel team' }),
      section('Fitness nearby', 'The hotel currently arranges complimentary gym entry and classes for guests through its local fitness partner. Classes require advance reservation through the Front Desk and remain subject to availability.', IMG.kingsCross, { tag: 'Wellbeing' }),
    ],
    { heroImage: IMG.room, finalCta: cta('Still have a question?', 'Our team can help with arrival details, accessibility requests and practical arrangements for your stay.', '/frequently-asked-questions/', 'Read frequently asked questions', IMG.exterior) },
  ),
  '/about/awards': page(
    'Awards & Recognition',
    'Recognition for a distinctive heritage hotel is shared by the people who care for its building, rooms, restaurants and guests.',
    intro('A hotel shaped by craft', 'Kaya Great Northern Hotel brings together one of London’s important railway-era buildings, thoughtful interior design and a hospitality team working across rooms, dining and events.', IMG.exterior, {
      tag: 'Recognition',
      paragraphs: ['Award lists and classifications can change. For a current, verified record for editorial or professional use, please contact the hotel’s press team rather than relying on an archived claim.'],
    }),
    [
      section('Architecture and heritage', 'The Grade II listed building, designed by Lewis Cubitt and opened in 1854, gives every stay a strong sense of place in the story of King’s Cross.', IMG.aerial, { tag: 'A London landmark' }),
      section('Hospitality in every detail', 'Recognition begins with the daily work of welcoming guests: considered rooms, characterful public spaces, food and drink, and a location that makes onward travel effortless.', IMG.dining, { tag: 'People & place' }),
    ],
    { heroBook: false, primaryHref: '/press/', primaryLabel: 'Press Enquiries', finalCta: cta('Request verified information', 'For current accolades, brand information or media assets, please contact us.', '/press/', 'Visit the press page', IMG.exterior) },
  ),
  '/about/history-heritage': page(
    'History & Heritage',
    'Discover the story of the hotel that welcomed railway travellers to King’s Cross from 1854.',
    intro('Born in the age of steam', 'When the hotel opened in 1854, passengers arrived at the centre of London’s revolutionary new railway age. It became both a glamorous destination and an elegant point of departure.', IMG.exterior, {
      tag: 'London, 1854',
      paragraphs: ['Victorian architect Lewis Cubitt shaped the slender curve of robust brick to command the approach to King’s Cross. The later Western Concourse now echoes that curve across Pancras Road.'],
    }),
    [
      section('Inside the building', 'Broad corridors and wrought-iron staircases sweep through six floors. High ceilings and tall windows bring light and space to the restored interiors while retaining the rhythm of Cubitt’s design.', IMG.room, { tag: 'Victorian character' }),
      section('A landmark renewed', 'Careful renovation returned the building to its original purpose: welcoming travellers. Today its historic calm sits at the heart of one of London’s busiest transport districts, beside national rail and Eurostar.', IMG.aerial, { tag: 'The next chapter' }),
    ],
    { heroImage: IMG.exterior, finalCta: cta('Stay within the story', 'Choose a room shaped by the character and proportions of this singular London building.', '/our-rooms/', 'Explore our rooms', IMG.room) },
  ),
  '/terms-conditions': page(
    'Terms & Conditions',
    'Important information about website use, reservations and the terms supplied with a booking or service.',
    intro('The terms that apply to you', 'The conditions for a hotel reservation, dining booking, event, offer or third-party service may differ. The binding terms are those displayed or supplied when you make that specific booking.', IMG.exterior, {
      tag: 'Please read carefully',
      paragraphs: ['Review the rate description, inclusions, payment schedule, amendment rights and cancellation conditions before confirming. Keep your confirmation as the record of the agreement made.'],
    }),
    [
      section('Website information', 'We aim to keep website content accurate and useful, but availability, menus, experiences and promotional details can change. Confirm time-sensitive information at the point of booking.', IMG.room, { tag: 'Using this website' }),
      section('Privacy and third parties', 'Personal information is handled under the privacy notice. Links to external booking, membership or partner services may be governed by the provider’s own terms and privacy practices.', IMG.kingsCross, { tag: 'Your information', href: '/privacy-notice/', cta: 'Read the privacy notice' }),
      section('Questions about a booking', 'If anything in your confirmation is unclear, contact the hotel with your booking details before travel. The team can identify the terms attached to your reservation.', IMG.dining, { tag: 'Need clarification?', href: '/contact-us/', cta: 'Contact us' }),
    ],
    { heroBook: false, primaryHref: '/contact-us/', primaryLabel: 'Contact the Hotel' },
  ),
  '/group-bookings': page(
    'Group Bookings',
    'Bring your group together in central London with rooms, dining and event spaces beside King’s Cross and St Pancras International.',
    intro('One connected London base', 'A stay beside two major stations makes joining the group simpler for guests arriving from across the UK or by Eurostar. Underground connections place the rest of London within easy reach.', IMG.aerial, {
      tag: 'Stay together',
      paragraphs: ['Share your preferred dates, approximate room numbers and the purpose of your visit. Our team can then discuss an arrangement suited to your group; availability and conditions are confirmed with each proposal.'],
    }),
    [
      section('Rooms with individual character', 'Couchette, Edwardian, Heritage and Victorian room categories offer different proportions and details within the original railway hotel.', IMG.room, { tag: 'Accommodation', href: '/our-rooms/', cta: 'Explore room types' }),
      section('Meet, dine and celebrate', 'Add a working session, private meal or welcome drink to your stay. Our meeting and dining teams can help shape the flow of your visit in the hotel.', IMG.dining, { tag: 'Gatherings', href: '/meetings-and-private-events/', cta: 'Explore meetings & events' }),
    ],
    { finalCta: cta('Tell us about your group', 'Send your dates, group size and priorities so our team can prepare a tailored response.', '/meetings-and-events-enquiry/', 'Make an enquiry', IMG.exterior) },
  ),
  '/kings-cross-hotel': page(
    'A Hotel in King’s Cross',
    'Stay between King’s Cross and St Pancras International, with London Underground, national rail and Eurostar moments away.',
    intro('London begins at the door', 'Kaya Great Northern Hotel occupies a landmark position on Pancras Road. It is an easy base for a city break, a business visit, a rail connection or a night in London before an international journey.', IMG.aerial, {
      tag: 'Exceptionally connected',
      paragraphs: ['The neighbourhood has grown into a destination of its own, with canalside walks, galleries, performance spaces, restaurants and the shops of Coal Drops Yard around the restored railway lands.'],
    }),
    [
      section('King’s Cross and beyond', 'Walk into Granary Square, Coal Drops Yard and Regent’s Canal, or use six Underground lines to explore the capital. National rail services open routes north while St Pancras offers easy Eurostar access.', IMG.kingsCross, { tag: 'The neighbourhood', href: '/local-guide/', cta: 'Open the local guide' }),
      section('A calm place to return to', 'Behind the curved Victorian façade, individually shaped rooms and welcoming bars provide a composed counterpoint to the energy of the city outside.', IMG.room, { tag: 'Your London stay', href: '/our-rooms/', cta: 'Choose your room' }),
    ],
    { finalCta: cta('Arrive, settle in, explore', 'Book directly and make this historic King’s Cross address your London base.', '/our-rooms/', 'Explore rooms', IMG.exterior) },
  ),
  '/thanks-for-dining': page(
    'Thank You for Dining With Us',
    'Thank you for choosing Kaya Great Northern Hotel. We hope your time around our table became a memorable part of your London visit.',
    intro('Until the next table', 'From RAILS Restaurant’s British and French influences to the energy of GNH Bar and the quieter mood of Little Bar, every venue offers a different reason to return.', IMG.dining, {
      tag: 'With our thanks',
      paragraphs: ['If you would like to share feedback about your visit, please contact the hotel team. Specific booking requests and future availability are best discussed directly with the venue.'],
    }),
    [
      section('Discover another setting', 'Come back for a relaxed meal, a cocktail before the train, live music or a quiet drink after a day in London.', IMG.bar, { tag: 'Restaurants & bars', href: '/restaurants-and-bars/', cta: 'Explore our venues' }),
      section('Stay a little longer', 'Our rooms place you at the meeting point of King’s Cross, St Pancras International and Eurostar, with the city ready to explore.', IMG.room, { tag: 'Make a night of it', href: '/our-rooms/', cta: 'Explore our rooms' }),
    ],
    { heroBook: false, primaryHref: '/restaurants-and-bars/', primaryLabel: 'Explore Our Venues', finalCta: cta('We look forward to welcoming you back', 'Return for another meal, drink or London stay.', '/contact-us/', 'Contact us', IMG.tea) },
  ),
  '/sustainability': page(
    'Sustainability',
    'Our approach brings environmental management into the everyday operation of a busy heritage hotel.',
    intro('A continued focus', 'Kaya Great Northern Hotel’s live sustainability statement identifies Green Key certification and a programme of practical work to reduce environmental impact while improving how the hotel measures and manages its resources.', IMG.exterior, {
      tag: 'Responsible hospitality',
      paragraphs: ['Green Key is an international environmental standard for tourism facilities, managed in England by Keep Britain Tidy. Its framework uses documented criteria and on-site audits to support continued improvement.'],
      href: 'https://www.greenkeyengland.co.uk/',
      cta: 'Learn about Green Key',
    }),
    [
      section('Water and energy', 'Current initiatives include water-saving fittings, energy-efficient lighting, insulated air-conditioning pipes and regular monitoring of energy use to identify further improvements.', IMG.room, { tag: 'Using resources carefully', bullets: ['Water-saving bathroom fittings', 'LED and energy-efficient lighting', 'Ongoing consumption monitoring'] }),
      section('Waste and responsible choices', 'The hotel separates food, general, recycling, glass and cardboard waste and uses waste audits to identify opportunities. Other choices include eco-friendly laundry bags, seasonal kitchen produce where practical and more sustainable workwear.', IMG.dining, { tag: 'Operational action' }),
      section('A plan that keeps moving', 'A Sustainability Leader oversees the annual action plan, with departmental Sustainability Champions meeting regularly to review progress and consider new initiatives.', IMG.kingsCross, { tag: 'Continuous development' }),
    ],
    { heroBook: false, primaryHref: 'https://www.greenkeyengland.co.uk/', primaryLabel: 'Green Key England', finalCta: cta('Travel thoughtfully', 'Choose rail where it works for your journey; King’s Cross, St Pancras and Eurostar are just outside.', '/contact-us/', 'Ask us a question', IMG.aerial) },
  ),
  '/press': page(
    'Press & Media',
    'Information for journalists, editors, producers and creative teams covering Kaya Great Northern Hotel.',
    intro('A London story since 1854', 'The hotel offers a distinctive editorial setting: a Lewis Cubitt landmark from the railway age, carefully renewed as a boutique hotel at the meeting point of King’s Cross and St Pancras.', IMG.exterior, {
      tag: 'Media enquiries',
      paragraphs: ['For current facts, interview requests, image permissions or filming enquiries, contact the hotel and include your publication, deadline and intended use. The team will confirm what can be supplied.'],
    }),
    [
      section('Story directions', 'Architecture and railway heritage, the transformation of King’s Cross, contemporary London hospitality, food and drink, and low-carbon rail arrival all offer useful starting points.', IMG.aerial, { tag: 'Editorial context', bullets: ['Opened in 1854', 'Designed by Lewis Cubitt', 'Beside King’s Cross and St Pancras International'] }),
      section('Requesting assets', 'Please do not reproduce photography, logos or brand material without the appropriate permission. Ask for current approved assets and include the platform, territory and publication date in your request.', IMG.dining, { tag: 'Images & brand material', href: 'mailto:info@gnhlondon.com', cta: 'Email the hotel' }),
    ],
    { heroBook: false, primaryHref: 'mailto:info@gnhlondon.com', primaryLabel: 'Media Enquiry', secondaryHref: '/about/history-heritage/', secondaryLabel: 'Read Our History' },
  ),
  '/hotel-experiences-in-kings-cross': page(
    'Hotel Experiences in King’s Cross',
    'Build a London stay around good food, live culture, local discoveries and one of the city’s most connected addresses.',
    intro('More than a room', 'Begin with the character of the hotel itself, then step into a neighbourhood of restored industrial architecture, canalside spaces, shops, galleries and performance venues.', IMG.guide, {
      tag: 'Shape your stay',
      paragraphs: ['With King’s Cross and St Pancras International outside, you can move easily between a local morning, a central London afternoon and an evening back at the hotel.'],
    }),
    [
      section('Eat and drink in the hotel', 'Choose RAILS Restaurant, the intimate Little Bar or the lively GNH Bar & Terrace, each with a distinct atmosphere for a different moment of the day.', IMG.dining, { tag: 'At Kaya GNH', href: '/restaurants-and-bars/', cta: 'Explore food & drink' }),
      section('Explore the neighbourhood', 'Walk to Coal Drops Yard, Granary Square, Regent’s Canal and nearby cultural venues, or follow our guide farther across London.', IMG.kingsCross, { tag: 'Around King’s Cross', href: '/local-guide/', cta: 'Browse the local guide' }),
      section('Add what’s on', 'Live music, dining experiences and seasonal events bring another rhythm to a stay. Check current listings before you travel.', IMG.jazz, { tag: 'Events', href: '/whats-on/', cta: 'See what’s on' }),
    ],
    { finalCta: cta('Create your own London chapter', 'Choose your room, then plan the places and moments around it.', '/our-rooms/', 'Find your room', IMG.room) },
  ),
  '/local-discounts': page(
    'Local Discounts & Offers',
    'Hotel guests can discover selected benefits with participating independent and neighbourhood businesses around King’s Cross.',
    intro('Local gems, closer still', 'The live hotel programme connects guests with selected King’s Cross partners spanning wellbeing, independent jewellery, immersive culture, eyewear and social experiences.', IMG.discount, {
      tag: 'For hotel guests',
      paragraphs: ['Participating partners and benefits may change. Present your hotel key card where requested and speak with Reception for the current offer, exclusions and full terms before making a purchase or booking.'],
    }),
    [
      section('Shop, make and unwind', 'Explore conscious beauty and wellbeing, locally made jewellery and carefully crafted eyewear from businesses with their own strong design point of view.', IMG.kingsCross, { tag: 'Independent King’s Cross' }),
      section('Culture and play', 'Immersive artist-led storytelling and sociable games add easy local experiences to your stay, all within the wider King’s Cross neighbourhood.', IMG.guide, { tag: 'Things to do', href: '/local-guide/kings-cross-favourites/', cta: 'Explore local favourites' }),
    ],
    { heroBook: false, primaryHref: '/contact-us/', primaryLabel: 'Ask Reception', finalCta: cta('Check the current benefits', 'Reception can confirm participating partners and the terms that apply during your stay.', '/contact-us/', 'Contact the hotel', IMG.kingsCross) },
  ),
  '/local-guide/things-to-do-in-summer': page(
    'Things to Do in London This Summer',
    'Longer days invite you to follow the canal, linger in green spaces and enjoy London’s open-air cultural life.',
    intro('Summer from King’s Cross', 'Start locally with Granary Square, Coal Drops Yard and Regent’s Canal, then use the Underground or a walk through Bloomsbury to open up the rest of the city.', IMG.spring, { tag: 'A seasonal city guide', paragraphs: ['London’s programme changes throughout the season, so check venue and organiser websites for current dates, access details and ticketing before setting out.'] }),
    [
      section('Waterside and green space', 'Follow Regent’s Canal towards Camden, pause in Camley Street Natural Park or find a place beside the fountains and steps of Granary Square.', IMG.camden, { tag: 'Outdoors' }),
      section('Culture after dark', 'Make use of the long evening light for galleries, theatre and a walk back through the neighbourhood, then finish with a drink or dinner at the hotel.', IMG.london, { tag: 'Evenings in London', href: '/restaurants-and-bars/', cta: 'Explore hotel dining' }),
    ],
    { heroImage: IMG.spring, finalCta: cta('Make King’s Cross your starting point', 'Stay beside six Underground lines, national rail and easy Eurostar access.', '/our-rooms/', 'Explore rooms', IMG.aerial) },
  ),
  '/local-guide/things-to-do-in-autumn-winter': page(
    'Autumn & Winter in London',
    'Crisp walks, warm cultural spaces and atmospheric evenings make the colder seasons especially rewarding from King’s Cross.',
    intro('A city for every forecast', 'Balance a walk along Regent’s Canal or through the changing squares with museums, galleries, performance and long lunches indoors.', IMG.autumn, { tag: 'Seasonal London', paragraphs: ['Opening times and seasonal programmes vary. Check current information with each venue and leave room in your day to return to the hotel for a quiet pause.'] }),
    [
      section('Culture within easy reach', 'Use direct Underground links for London’s major museums and West End stages, or stay local for immersive art, dance and independent events around King’s Cross.', IMG.london, { tag: 'Warm places to linger' }),
      section('An evening close to home', 'Return for dinner at RAILS, cocktails in Little Bar or live music and conversation at GNH Bar before heading upstairs.', IMG.bar, { tag: 'Back at the hotel', href: '/restaurants-and-bars/', cta: 'Find your table' }),
    ],
    { heroImage: IMG.autumn, finalCta: cta('Arrive by rail, explore with ease', 'St Pancras International and Eurostar are moments away, ideal for a winter city break.', '/our-rooms/', 'Plan your stay', IMG.exterior) },
  ),
  '/local-guide/kings-coronation-hotel-package': page(
    'A Royal London Guide',
    'Follow the capital’s royal history from a King’s Cross base, from ceremonial avenues to palaces, parks and collections.',
    intro('London through a royal lens', 'Begin with the architecture and public spaces around Westminster, then connect the story through museums, portraiture and the city’s great parks.', IMG.london, { tag: 'A timeless itinerary', paragraphs: ['This is an editorial guide rather than a current package or ticket offer. Always check official attraction pages for opening arrangements, ceremonies and admission details.'] }),
    [
      section('Palaces, parks and procession', 'Buckingham Palace, St James’s Park, The Mall and Westminster form a natural walking route through ceremonial London.', IMG.london, { tag: 'Central London' }),
      section('Easy from King’s Cross', 'Underground connections make a royal-themed day simple to plan, while easy Eurostar access helps international guests arrive directly into the heart of the city.', IMG.aerial, { tag: 'Your starting point', href: '/kings-cross-hotel/', cta: 'Discover our location' }),
    ],
    { heroBook: true, finalCta: cta('Choose a historic London address', 'Return from the city’s landmarks to a railway landmark with a story of its own.', '/about/history-heritage/', 'Read our history', IMG.exterior) },
  ),
  '/local-guide/why-visit-camden': page(
    'Why Visit Camden?',
    'Markets, music, canals and colourful streets make Camden an easy contrast to the composed architecture of King’s Cross.',
    intro('Follow the canal west', 'Camden is close enough to make part of a relaxed local day. Walk beside Regent’s Canal when conditions suit, or take a short public transport journey from King’s Cross.', IMG.camden, { tag: 'A nearby London icon', paragraphs: ['The market area can be busiest at weekends. Arrive earlier for more room to browse, and check individual venues directly if a particular shop, performance or food destination matters to your visit.'] }),
    [
      section('Markets and independent finds', 'Browse food, fashion, art and curiosities across Camden’s market spaces, then explore the surrounding streets at your own pace.', IMG.camden, { tag: 'Browse' }),
      section('Music and waterside London', 'Camden’s venues carry a deep music history, while the canal offers a quieter thread through the neighbourhood and back towards King’s Cross.', IMG.guide, { tag: 'Listen & wander' }),
    ],
    { heroImage: IMG.camden, finalCta: cta('Return to King’s Cross', 'End the day with a drink, dinner and a calm room at Kaya Great Northern Hotel.', '/restaurants-and-bars/', 'Explore food & drink', IMG.bar) },
  ),
  '/local-guide/kings-cross-favourites': page(
    'King’s Cross Favourites',
    'Walk from the hotel to design-led shopping, urban nature, immersive art and dance in a neighbourhood built for discovery.',
    intro('The neighbourhood on our doorstep', 'Coal Drops Yard brings independent and international brands into restored Victorian railway structures, while Granary Square and Regent’s Canal create generous space to pause.', IMG.kingsCross, { tag: 'Kaya GNH favourites', paragraphs: ['These suggestions reflect the live hotel guide. Programmes and opening arrangements change, so check each destination before visiting.'] }),
    [
      section('Coal Drops Yard & Camley Street', 'Browse the shops and architecture of Coal Drops Yard, then find a quieter side of the district among wildlife and waterside paths at Camley Street Natural Park.', IMG.kingsCross, { tag: 'Shop & breathe' }),
      section('Lightroom & Sadler’s Wells', 'Artist-led immersive storytelling at Lightroom and world-class dance at Sadler’s Wells East bring ambitious cultural programming close to the hotel.', IMG.london, { tag: 'Art & performance' }),
    ],
    { heroImage: IMG.kingsCross, finalCta: cta('Stay in the middle of it all', 'Step out into King’s Cross, or across the road for national rail and Eurostar.', '/our-rooms/', 'Explore our rooms', IMG.aerial) },
  ),
  '/local-guide/london-favourites': page(
    'Kaya GNH London Favourites',
    'A considered starting list for seeing the many sides of London from our exceptionally connected King’s Cross address.',
    intro('Build a London day your way', 'Pair one major landmark with a neighbourhood walk or cultural stop. A lighter plan leaves time for the details that make the city memorable.', IMG.london, { tag: 'Chosen for curious travellers', paragraphs: ['Use Transport for London and official venue information to confirm routes, opening times and accessibility on the day.'] }),
    [
      section('Classic London', 'Westminster, the South Bank and the City reveal layers of architecture and history, connected by river walks and bridges with constantly changing views.', IMG.london, { tag: 'Landmarks & river' }),
      section('Neighbourhood character', 'Look beyond the headline sights to Bloomsbury, Camden, Shoreditch or the restored railway quarter around the hotel itself.', IMG.kingsCross, { tag: 'Go local', href: '/local-guide/kings-cross-favourites/', cta: 'Start in King’s Cross' }),
    ],
    { heroImage: IMG.london, finalCta: cta('A connected base for London', 'Return easily by Underground, national rail or Eurostar and settle into the calm of the hotel.', '/kings-cross-hotel/', 'Discover our location', IMG.exterior) },
  ),
  '/local-guide/whats-on-great-northern-hotel': page(
    'What’s On at Kaya GNH',
    'Dining, live music and seasonal experiences give every stay a different rhythm.',
    intro('Meet, listen, taste', 'The hotel moves from relaxed daytime dining to atmospheric evenings, with regular music and special menus adding moments worth planning around.', IMG.bar, { tag: 'At the hotel', paragraphs: ['Event schedules, menus and availability change. Use the current What’s On listings and contact the venue before travelling for a specific experience.'] }),
    [
      section('Live evenings at GNH Bar', 'Music, cocktails, food and a lively welcome make the ground-floor bar a natural meeting point for guests, locals and travellers.', IMG.jazz, { tag: 'Music & drinks', href: '/whats-on/', cta: 'See current events' }),
      section('Dining experiences at RAILS', 'Seasonal menus and afternoon tea bring a sense of occasion to the first-floor restaurant, steps from King’s Cross and Eurostar.', IMG.tea, { tag: 'At the table', href: '/restaurants-and-bars/kings-cross-restaurant/', cta: 'Discover RAILS' }),
    ],
    { heroImage: IMG.bar, finalCta: cta('See what is happening now', 'Browse current hotel listings before planning your visit.', '/whats-on/', 'View what’s on', IMG.jazz) },
  ),
  '/offers/kaya-club-rewards': page(
    'Kaya Club Rewards',
    'Discover the membership programme designed for stays across Kaya Hotels & Resorts and Kaya Palazzo Hotels & Resorts.',
    intro('Updated member benefits', 'Kaya Club Rewards members receive 10% off bookings at participating city hotels, including Kaya Great Northern Hotel London. The reservation discount remains 5% at participating resort hotels.', IMG.club, { tag: 'Membership', paragraphs: ['The 1,000 TL welcome bonus for new memberships has ended. All other membership benefits continue under their existing conditions.'] }),
    [
      section('Savings by hotel type', 'Receive 10% off at participating city hotels in Istanbul, Izmir and London, with Barcelona joining in 2028. The reservation discount at participating resort hotels remains 5%.', IMG.aerial, { tag: 'Member rates' }),
      section('Book with confidence', 'Sign in before booking so eligible rates and benefits can be displayed correctly. The official programme terms govern all rewards and privileges.', IMG.room, { tag: 'Before you reserve', href: 'https://kayahotels.com/en/kaya-club/', cta: 'Visit Kaya Club' }),
    ],
    { heroImage: IMG.club, heroBook: false, primaryHref: 'https://kayahotels.com/en/kaya-club/', primaryLabel: 'Join Kaya Club' },
  ),
  '/offers/website-special-5-off': page(
    'Website Special: 5% Off',
    'Save 5% on eligible flexible stays when you book directly through the official Kaya Great Northern Hotel website.',
    intro('A direct-booking advantage', 'The website offer applies to eligible flexible stays shown through the official booking journey. Your search results and final rate details confirm whether the saving applies to your selected dates and room.', IMG.offer, { tag: 'Book direct', paragraphs: ['Review the cancellation, payment and amendment conditions displayed before confirming. Availability, eligible dates and room types may vary.'] }),
    [
      section('Choose the right room', 'Compare Couchette, Edwardian, Heritage and Victorian rooms, then check live availability for the dates that suit your journey.', IMG.room, { tag: 'Find your stay', href: '/our-rooms/', cta: 'Explore room types' }),
      section('Made for connected travel', 'Stay beside King’s Cross and St Pancras International, with simple Underground links and easy Eurostar access for an onward journey.', IMG.aerial, { tag: 'King’s Cross St Pancras' }),
    ],
    { heroImage: IMG.offer, finalCta: cta('Check your dates', 'Search live availability to see the rates and conditions offered for your stay.', '/our-rooms/', 'Book direct', IMG.exterior) },
  ),
  '/events/rails-afternoon-tea': page(
    'RAILS Afternoon Tea',
    'A railway-inspired afternoon tea served in the elegant surroundings of RAILS Restaurant at King’s Cross.',
    intro('A journey around the table', 'The experience takes inspiration from the iconic railways of the United Kingdom, bringing regional ideas together in a selection of savouries, cakes and scones.', IMG.tea, { tag: 'At RAILS Restaurant', paragraphs: ['Vegetarian and vegan versions may be available with advance notice. Contact the restaurant for current menus, service times, dietary guidance and reservations.'] }),
    [
      section('Tea in a railway landmark', 'Settle into the first-floor restaurant inside the original Great Northern Hotel, with King’s Cross and St Pancras International just outside.', IMG.dining, { tag: 'A sense of place' }),
      section('Plan the occasion', 'Afternoon tea suits a pause between journeys, a London celebration or an unhurried meeting. Advance booking is recommended and all service details should be confirmed with RAILS.', IMG.rails, { tag: 'Reservations', href: 'https://www.railslondon.com/reservations/', cta: 'Reserve with RAILS' }),
    ],
    { heroImage: IMG.tea, heroBook: false, primaryHref: 'https://www.railslondon.com/reservations/', primaryLabel: 'Reserve a Table' },
  ),
  '/events/gnhbar-jazz': page(
    'Jazz at GNH Bar',
    'Live jazz, good drinks and the welcoming energy of GNH Bar create an easy midweek London evening.',
    intro('Music at the meeting point', 'Drop in after work, before a train or as part of a stay and enjoy live music in the ground-floor bar beside King’s Cross and St Pancras.', IMG.jazz, { tag: 'Live at GNH Bar', paragraphs: ['Performers and schedules may change. Check the current What’s On listing or contact the bar before making a special journey.'] }),
    [
      section('Stay for a drink or a bite', 'The bar’s cocktails, wines and food make it simple to turn a live set into a fuller evening with friends or colleagues.', IMG.bar, { tag: 'Food & drink', href: '/restaurants-and-bars/gnh-bar/', cta: 'Discover GNH Bar' }),
      section('Make a night of it', 'When the last note fades, your room is only moments away—and Eurostar, national rail and Underground connections are ready the next morning.', IMG.room, { tag: 'Stay at Kaya GNH', href: '/our-rooms/', cta: 'Explore rooms' }),
    ],
    { heroImage: IMG.jazz, finalCta: cta('Check the latest line-up', 'Browse the current programme for confirmed dates and details.', '/whats-on/', 'See what’s on', IMG.bar) },
  ),
  '/events/friday-dj-nights': page(
    'Weekend DJ Sessions',
    'Start the weekend with live DJ sets, drinks and an upbeat atmosphere at GNH Bar.',
    intro('A different rhythm at King’s Cross', 'GNH Bar shifts into the weekend with selectors moving through funk, jazz, dance and more in a relaxed, social setting.', IMG.dj, { tag: 'At GNH Bar', paragraphs: ['Session dates and times can change. Check the current event listing before visiting, particularly around seasonal and private events.'] }),
    [
      section('Meet before the city', 'Use the bar as a lively starting point for the evening, or stay for cocktails and food without leaving the hotel.', IMG.bar, { tag: 'Drinks & conversation', href: '/restaurants-and-bars/gnh-bar/', cta: 'Explore the bar' }),
      section('Exceptionally easy to reach', 'King’s Cross, St Pancras International and London Underground services are moments away, with straightforward Eurostar access for weekend travellers.', IMG.aerial, { tag: 'Connected London' }),
    ],
    { heroImage: IMG.dj, finalCta: cta('Find the next session', 'See current listings for confirmed timing and event details.', '/whats-on/', 'View what’s on', IMG.dj) },
  ),
  '/events/day-use-rates': page(
    'Day Use Rooms',
    'Rest, refresh or work between journeys with a private room beside King’s Cross and St Pancras International.',
    intro('A pause between trains', 'A daytime room can create breathing space around an early arrival, late departure or long connection, especially when travelling through St Pancras and Eurostar.', IMG.couchette, { tag: 'Time to reset', paragraphs: ['Day-use availability, hours, rates and room categories vary by date. Contact the hotel directly for a current quote and the conditions attached to it.'] }),
    [
      section('Your own London base', 'Use the room to work, rest or prepare for the next part of your journey, with hotel dining and the wider King’s Cross neighbourhood close by.', IMG.room, { tag: 'Comfort for the day' }),
      section('Travel made simpler', 'Walk to national rail, six Underground lines and Eurostar without adding a cross-city transfer to your day.', IMG.aerial, { tag: 'Beside the stations', href: '/contact-us/', cta: 'Ask about availability' }),
    ],
    { heroImage: IMG.couchette, heroBook: false, primaryHref: '/contact-us/', primaryLabel: 'Enquire About Day Use' },
  ),
  '/category/offers': page(
    'Offers',
    'Explore direct-booking advantages and membership benefits for your next stay at Kaya Great Northern Hotel.',
    intro('Choose the offer that fits', 'Start with your dates and room, then compare the live rate details. Each offer has its own eligibility, availability, cancellation and payment conditions.', IMG.offer, { tag: 'Stay a little smarter', paragraphs: ['The booking summary shown before payment is the definitive source for the rate and conditions selected.'] }),
    [
      section('Kaya Club Rewards', 'Discover the official membership programme and review its current benefits across participating Kaya properties.', IMG.club, { tag: 'Member benefits', href: '/offers/kaya-club-rewards/', cta: 'Explore Kaya Club' }),
      section('Website Special', 'Eligible flexible stays booked through the official website may receive a direct-booking saving.', IMG.offer, { tag: 'Book direct', href: '/offers/website-special-5-off/', cta: 'View the website offer' }),
    ],
    { heroImage: '/img/basic/offers-hero.jpg', finalCta: cta('Search current availability', 'Enter your dates to see the rates and conditions available now.', '/our-rooms/', 'Find a room', IMG.room) },
  ),
  '/category/events': page(
    'Events',
    'Live music, dining experiences and seasonal moments bring the hotel’s spaces to life.',
    intro('What will shape your stay?', 'Build an evening around jazz or a DJ set, reserve a table for afternoon tea, or look ahead to the hotel’s seasonal programme.', IMG.jazz, { tag: 'At Kaya GNH', paragraphs: ['Listings can change, so use the current event page and venue contact details to confirm dates, timings, menus and availability.'] }),
    [
      section('Music at GNH Bar', 'From live jazz to weekend DJs, the bar offers an easy meeting point with drinks, food and a lively atmosphere.', IMG.dj, { tag: 'Listen', href: '/whats-on/', cta: 'See current music' }),
      section('Experiences at RAILS', 'Afternoon tea and seasonal dining give a sense of occasion to the first-floor restaurant inside the historic hotel.', IMG.tea, { tag: 'Taste', href: '/restaurants-and-bars/kings-cross-restaurant/', cta: 'Discover RAILS' }),
      section('Seasonal celebrations', 'Festive menus and special events are published when booking details are ready. Check the current programme before planning your visit.', '/img/basic/festive-home-card.jpg', { tag: 'Celebrate', href: '/whats-on/', cta: 'Browse what’s on' }),
    ],
    { heroImage: '/img/basic/whats-on-hero.jpg' },
  ),
};

const TR = {
  '/restoranlar-ve-barlar': page(
    'Restoranlar & Barlar',
    'Özenli bir akşam yemeğinden keyifli bir içeceğe, King’s Cross’un kalbinde üç farklı atmosferi keşfedin.',
    intro('Her yolculuğa uygun bir masa', 'RAILS Restaurant & Little Bar, otelin birinci katında İngiliz klasiklerini Fransız mutfağının zarif dokunuşlarıyla buluşturuyor; St. Pancras International ve Eurostar’ın yanı başındaki konumumuza özgün bir gönderme sunuyor.', IMG.dining, { tag: 'Yeme & içme', paragraphs: ['Londra’da bir akşama başlarken, trenler arasında buluşurken veya şehirde geçen bir günün ardından dinlenirken size uygun bir mekân bulabilirsiniz.'] }),
    [
      section('RAILS Restaurant', 'Tanıdık İngiliz lezzetlerini Fransız mutfağının inceliğiyle yorumlayan, rahat ve zarif bir restoran deneyimi.', IMG.rails, { tag: 'Restoran', href: '/tr/restoranlar-ve-barlar/rails-restoran/', cta: 'RAILS’i keşfedin' }),
      section('GNH Bar & Teras', 'Tren öncesi kısa bir içecekten arkadaşlarınızla kokteyl, yemek ve canlı müziğe uzanan, canlı ve sıcak bir buluşma noktası.', IMG.bar, { tag: 'Bar & teras', href: '/tr/restoranlar-ve-barlar/gnh-bar/', cta: 'GNH Bar’ı ziyaret edin' }),
      section('Little Bar & Lounge', 'Sohbet, seçkin şaraplar, özenle hazırlanan kokteyller ve yemek öncesi ya da sonrası sakin bir mola için daha dingin bir atmosfer.', '/img/basic/rails-little-bar-interior.webp', { tag: 'Kokteyl barı', href: '/tr/restoranlar-ve-barlar/little-bar/', cta: 'Little Bar’ı keşfedin' }),
    ],
    { heroImage: IMG.dining, finalCta: cta('Ziyaretinizi planlayın', 'Güncel müsaitlik için mekânlarımızı keşfedin ve doğrudan rezervasyon yapın.', '/tr/iletisim/', 'Otelimizle iletişime geçin', IMG.tea) },
  ),
  '/hakkimizda': page(
    'Kaya Great Northern Hotel Hakkında',
    '1854’ten bu yana King’s Cross’ta Victorian karakteri çağdaş butik konforla buluşturan bir Londra simgesi.',
    intro('Londra’ya seçkin bir karşılama', 'Lewis Cubitt’in demiryolu çağının parçası olarak tasarladığı otelin sıcak tuğlalı zarif kavisi, bugün de King’s Cross ile St. Pancras’ın buluştuğu noktayı tanımlıyor.', IMG.exterior, { tag: '1854’ten beri', paragraphs: ['Yüksek tavanlar, geniş pencereler, kavisli koridorlar ve ferforje merdivenler yapının özgün karakterini korurken, özenle tasarlanan odalar şehrin hareketinden uzak dingin bir alan sunuyor.'] }),
    [
      section('Yolculuğun merkezinde', 'Kapımızdan çıktığınızda King’s Cross, St. Pancras International, Londra metrosu ve Eurostar’a kolayca ulaşabilirsiniz. Londra’nın semtleri ve şehirler arası tren bağlantıları hemen yanı başınızda.', IMG.aerial, { tag: 'King’s Cross St. Pancras' }),
      section('Özenle yenilenen miras', 'Tarihi mimari, modern bir konaklamanın başlangıç noktası: karakterli odalar, davetkâr yeme içme mekânları ve Londra’nın en bağlantılı konumlarından birinde içten hizmet.', IMG.room, { tag: 'Butik Londra deneyimi' }),
    ],
    { finalCta: cta('Bu tarihi yapıyı Londra’daki eviniz yapın', 'Birleşik Krallık ve Avrupa bağlantılarının kesiştiği noktada konaklayın.', '/tr/odalar/', 'Odalarımızı keşfedin', IMG.exterior) },
  ),
  '/kaya-great-northern-hotelde-surdurulebilirlik': page(
    'Sürdürülebilirlik',
    'Çevre yönetimini tarihi ve yoğun bir şehir otelinin günlük işleyişine dâhil ediyoruz.',
    intro('Sürekli gelişen bir yaklaşım', 'Kaya Great Northern Hotel’in sürdürülebilirlik programı, Green Key sertifikasyonu çerçevesinde çevresel etkiyi azaltmaya ve kaynakları daha dikkatli yönetmeye odaklanıyor.', IMG.exterior, { tag: 'Sorumlu misafirperverlik', paragraphs: ['Green Key, turizm tesisleri için uluslararası bir çevre standardıdır. İngiltere’de Keep Britain Tidy tarafından yönetilen program; belgelenmiş kriterler ve yerinde denetimlerle sürekli gelişimi destekler.'], href: 'https://www.greenkeyengland.co.uk/', cta: 'Green Key hakkında bilgi alın' }),
    [
      section('Su ve enerji', 'Güncel çalışmalar arasında su tasarruflu armatürler, enerji verimli aydınlatma, iklimlendirme borularında yalıtım ve enerji tüketiminin düzenli takibi yer alıyor.', IMG.room, { tag: 'Kaynakları özenle kullanmak', bullets: ['Su tasarruflu banyo donanımları', 'LED ve enerji verimli aydınlatma', 'Düzenli tüketim takibi'] }),
      section('Atık ve sorumlu tercihler', 'Gıda, genel atık, geri dönüşüm, cam ve karton ayrı toplanıyor; düzenli atık analizleri gelişim alanlarını belirlemeye yardımcı oluyor.', IMG.dining, { tag: 'Günlük uygulamalar' }),
      section('Gelişimi sürdürmek', 'Sürdürülebilirlik Lideri yıllık eylem planını takip ederken, departman temsilcileri ilerlemeyi değerlendirmek ve yeni uygulamaları ele almak üzere düzenli olarak bir araya geliyor.', IMG.kingsCross, { tag: 'Ortak sorumluluk' }),
    ],
    { heroBook: false, primaryHref: 'https://www.greenkeyengland.co.uk/', primaryLabel: 'Green Key England', finalCta: cta('Daha bilinçli seyahat edin', 'Yolculuğunuza uygunsa treni tercih edin; King’s Cross, St. Pancras ve Eurostar hemen yanı başımızda.', '/tr/iletisim/', 'Bize sorun', IMG.aerial) },
  ),
  '/basin': page(
    'Basın & Medya',
    'Kaya Great Northern Hotel hakkında çalışan gazeteciler, editörler, yapımcılar ve yaratıcı ekipler için bilgiler.',
    intro('1854’ten bu yana bir Londra hikâyesi', 'Otel; Lewis Cubitt imzalı demiryolu çağı mimarisini, King’s Cross ve St. Pancras’ın kesişimindeki çağdaş butik otel deneyimiyle bir araya getiriyor.', IMG.exterior, { tag: 'Medya talepleri', paragraphs: ['Güncel bilgiler, röportaj, görsel kullanım izni veya çekim talepleri için yayınınızı, son teslim tarihinizi ve kullanım amacınızı belirterek otelimizle iletişime geçebilirsiniz.'] }),
    [
      section('Hikâye başlıkları', 'Mimari ve demiryolu mirası, King’s Cross’un dönüşümü, çağdaş Londra misafirperverliği, gastronomi ve trenle düşük karbonlu ulaşım farklı içeriklere başlangıç sunabilir.', IMG.aerial, { tag: 'Editoryal bağlam', bullets: ['1854’te açıldı', 'Lewis Cubitt tarafından tasarlandı', 'King’s Cross ve St. Pancras International’ın yanında'] }),
      section('Görsel ve marka materyalleri', 'Fotoğraf, logo ve marka materyallerini izin almadan kullanmamanızı rica ederiz. Güncel onaylı içerikler için platform, bölge ve yayın tarihinizi paylaşabilirsiniz.', IMG.dining, { tag: 'Materyal talebi', href: 'mailto:info@gnhlondon.com', cta: 'Otelimize e-posta gönderin' }),
    ],
    { heroBook: false, primaryHref: 'mailto:info@gnhlondon.com', primaryLabel: 'Medya Talebi', secondaryHref: '/tr/hakkimizda/', secondaryLabel: 'Hakkımızda' },
  ),
  '/yerel-indirimler': page(
    'Yerel İndirimler & Fırsatlar',
    'Otel misafirlerimiz, King’s Cross çevresindeki seçili bağımsız işletmelerde sunulan güncel avantajları keşfedebilir.',
    intro('Yakın çevrede seçkin duraklar', 'Otelin güncel programı; iyi yaşam, bağımsız mücevher tasarımı, etkileyici sanat deneyimleri, gözlük ve sosyal etkinlikler alanındaki seçili King’s Cross markalarını bir araya getiriyor.', IMG.discount, { tag: 'Otel misafirlerine özel', paragraphs: ['Katılımcı işletmeler ve avantajlar değişebilir. Gerekli yerlerde oda kartınızı göstermenizi; satın alma veya rezervasyon öncesinde güncel teklif, istisnalar ve tüm koşullar için Resepsiyonumuza danışmanızı rica ederiz.'] }),
    [
      section('Alışveriş, tasarım ve iyi yaşam', 'Bilinçli güzellik ve iyi yaşam seçeneklerinden yerel üretim mücevherlere ve özenle hazırlanan gözlük koleksiyonlarına uzanan özgün markaları keşfedebilirsiniz.', IMG.kingsCross, { tag: 'Bağımsız King’s Cross' }),
      section('Kültür ve keyif', 'Sanatçı odaklı etkileyici anlatılar ve sosyal oyun deneyimleri, King’s Cross’taki konaklamanıza kolayca ekleyebileceğiniz seçenekler sunuyor.', IMG.guide, { tag: 'Yapılacaklar', href: '/tr/yerel-rehber/kings-cross/', cta: 'Yerel favorileri keşfedin' }),
    ],
    { heroBook: false, primaryHref: '/tr/iletisim/', primaryLabel: 'Resepsiyona Danışın' },
  ),
  '/yerel-rehber/kings-cross-sonbahar-kis-rehberi': page(
    'King’s Cross Sonbahar & Kış Rehberi',
    'Serin havada yürüyüşler, sıcak kültür durakları ve atmosferik akşamlarla Londra’yı King’s Cross’tan keşfedin.',
    intro('Her havaya uygun bir şehir', 'Regent’s Canal boyunca veya değişen meydanlarda yapacağınız bir yürüyüşü müzeler, galeriler, performanslar ve uzun öğle yemekleriyle dengeleyebilirsiniz.', IMG.autumn, { tag: 'Mevsimlik Londra', paragraphs: ['Açılış saatleri ve sezonluk programlar değişebilir. Ziyaret öncesinde her mekânın güncel bilgilerini kontrol etmenizi öneririz.'] }),
    [
      section('Kolay ulaşılan kültür durakları', 'Doğrudan metro bağlantılarıyla Londra’nın önemli müzelerine ve West End sahnelerine ulaşabilir; dilerseniz King’s Cross çevresindeki sanat ve performans alanlarını keşfedebilirsiniz.', IMG.london, { tag: 'Sıcacık rotalar' }),
      section('Otele yakın bir akşam', 'RAILS’te akşam yemeği, Little Bar’da kokteyl veya GNH Bar’da canlı müzikle günü tamamlayabilir, ardından odanıza geçebilirsiniz.', IMG.bar, { tag: 'Kaya GNH’de', href: '/tr/restoranlar-ve-barlar/', cta: 'Mekânlarımızı keşfedin' }),
    ],
    { heroImage: IMG.autumn, finalCta: cta('Trenle ulaşın, kolayca keşfedin', 'St. Pancras International ve Eurostar’a kolay erişim, kış kaçamağınızı sadeleştirir.', '/tr/odalar/', 'Konaklamanızı planlayın', IMG.exterior) },
  ),
  '/yerel-rehber/kaya-great-northern-hotelde-neler-var': page(
    'Kaya Great Northern Hotel’de Neler Var?',
    'Gastronomi, canlı müzik ve sezonluk deneyimler her konaklamaya farklı bir ritim katıyor.',
    intro('Buluşun, dinleyin, tadını çıkarın', 'Otelimiz gün içindeki sakin yemeklerden atmosferik akşamlara uzanırken, canlı müzik ve özel menüler planlamaya değer anlar yaratıyor.', IMG.bar, { tag: 'Otelimizde', paragraphs: ['Etkinlik programları, menüler ve müsaitlik değişebilir. Belirli bir deneyim için yola çıkmadan önce güncel Etkinlikler sayfasını incelemenizi öneririz.'] }),
    [
      section('GNH Bar’da canlı akşamlar', 'Müzik, kokteyller, yemekler ve sıcak atmosfer; misafirleri, Londralıları ve yolcuları bir araya getiriyor.', IMG.jazz, { tag: 'Müzik & içecek', href: '/tr/teklifler-etkinlikler/', cta: 'Güncel etkinlikleri görün' }),
      section('RAILS’te gastronomi deneyimleri', 'Sezonluk menüler ve ikindi çayı, tarihi otelin birinci katındaki restorana özel bir buluşma hissi katıyor.', IMG.tea, { tag: 'Masa başında', href: '/tr/restoranlar-ve-barlar/rails-restoran/', cta: 'RAILS’i keşfedin' }),
    ],
    { heroImage: IMG.bar },
  ),
  '/yerel-rehber/kaya-gnh-favorileri': page(
    'Kaya GNH Londra Favorileri',
    'King’s Cross’taki ayrıcalıklı konumumuzdan Londra’nın farklı yüzlerini keşfetmeniz için özenle seçilmiş başlangıç önerileri.',
    intro('Londra gününüzü kendi ritminizde kurun', 'Önemli bir simgeyi semt yürüyüşü veya kültür durağıyla eşleştirin. Daha sade bir plan, şehri unutulmaz kılan ayrıntılara zaman bırakır.', IMG.london, { tag: 'Meraklı gezginler için', paragraphs: ['Güncel güzergâh, açılış saati ve erişilebilirlik bilgileri için Transport for London ile resmî mekân sitelerini kontrol etmenizi öneririz.'] }),
    [
      section('Klasik Londra', 'Westminster, South Bank ve City; nehir yürüyüşleri ve köprülerle birbirine bağlanan mimari ve tarih katmanlarını gözler önüne seriyor.', IMG.london, { tag: 'Simgeler & nehir' }),
      section('Semtlerin karakteri', 'Başlıca simgelerin ötesinde Bloomsbury, Camden, Shoreditch veya otelimizin çevresindeki yenilenen demiryolu bölgesini keşfedebilirsiniz.', IMG.kingsCross, { tag: 'Yerel keşif', href: '/tr/yerel-rehber/kings-cross/', cta: 'King’s Cross’tan başlayın' }),
    ],
    { heroImage: IMG.london },
  ),
  '/yerel-rehber/kings-cross': page(
    'King’s Cross Favorileri',
    'Otelimizden yürüyerek tasarım odaklı alışverişi, şehir doğasını, etkileyici sanatı ve dansı keşfedin.',
    intro('Kapımızın önündeki semt', 'Coal Drops Yard, bağımsız ve uluslararası markaları restore edilmiş Victorian demiryolu yapılarında buluştururken; Granary Square ve Regent’s Canal dinlenebileceğiniz ferah alanlar sunuyor.', IMG.kingsCross, { tag: 'Kaya GNH favorileri', paragraphs: ['Programlar ve açılış düzenlemeleri değişebileceğinden ziyaret öncesinde her mekânın güncel bilgilerini kontrol etmenizi öneririz.'] }),
    [
      section('Coal Drops Yard & Camley Street', 'Coal Drops Yard’ın mağaza ve mimarisini keşfettikten sonra Camley Street Natural Park’ın yaban hayatı ve su kenarı patikalarında daha sakin bir rota izleyebilirsiniz.', IMG.kingsCross, { tag: 'Alışveriş & doğa' }),
      section('Lightroom & Sadler’s Wells', 'Lightroom’daki sanatçı odaklı etkileyici anlatılar ve Sadler’s Wells East’in dünya çapındaki dans programı otelimize yakın güçlü kültür seçenekleri sunuyor.', IMG.london, { tag: 'Sanat & performans' }),
    ],
    { heroImage: IMG.kingsCross, finalCta: cta('Her şeyin merkezinde konaklayın', 'King’s Cross’a adım atın; şehirler arası trenler ve Eurostar için yalnızca karşıya geçin.', '/tr/odalar/', 'Odalarımızı keşfedin', IMG.aerial) },
  ),
  '/yerel-rehber/neden-camden': page(
    'Camden’ı Neden Ziyaret Etmelisiniz?',
    'Pazarları, müziği, kanalları ve renkli sokaklarıyla Camden, King’s Cross’un zarif mimarisine canlı bir alternatif sunuyor.',
    intro('Kanalı batıya doğru takip edin', 'Hava koşulları uygunsa Regent’s Canal boyunca yürüyebilir veya King’s Cross’tan kısa bir toplu taşıma yolculuğuyla Camden’a ulaşabilirsiniz.', IMG.camden, { tag: 'Yakındaki Londra simgesi', paragraphs: ['Pazar bölgesi özellikle hafta sonları yoğun olabilir. Daha sakin gezmek için erken saatleri tercih edebilir, belirli bir mekân için güncel programı doğrudan kontrol edebilirsiniz.'] }),
    [
      section('Pazarlar ve özgün keşifler', 'Camden’ın pazar alanlarında yemek, moda, sanat ve ilginç ürünleri inceleyebilir; çevredeki sokakları kendi ritminizde gezebilirsiniz.', IMG.camden, { tag: 'Keşfedin' }),
      section('Müzik ve su kenarında Londra', 'Camden’ın mekânları köklü bir müzik geçmişi taşırken kanal, semti King’s Cross’a bağlayan daha sakin bir rota sunuyor.', IMG.guide, { tag: 'Dinleyin & yürüyün' }),
    ],
    { heroImage: IMG.camden },
  ),
  '/teklifler/kaya-club-rewards-2': page(
    'Kaya Club Rewards',
    'Kaya Hotels & Resorts ve Kaya Palazzo Hotels & Resorts genelindeki konaklamalar için tasarlanan üyelik programını keşfedin.',
    intro('Güncellenen üyelik avantajları', 'Kaya Club Rewards üyeleri, Kaya Great Northern Hotel London dâhil katılımcı şehir otellerinde %10 rezervasyon indiriminden yararlanır. Katılımcı resort otellerindeki rezervasyon indirimi %5 olarak devam eder.', IMG.club, { tag: 'Üyelik', paragraphs: ['Yeni üyeliklerde sunulan 1.000 TL hoş geldin bonusu sona ermiştir. Diğer üyelik avantajları mevcut koşullarıyla devam etmektedir.'] }),
    [
      section('Otel türüne göre indirimler', 'İstanbul, İzmir ve Londra’daki katılımcı şehir otellerinde %10 indirimden yararlanın. Barcelona 2028 yılında programa dâhil olacaktır. Katılımcı resort otellerindeki rezervasyon indirimi %5 olarak devam eder.', IMG.aerial, { tag: 'Üye fiyatları' }),
      section('Rezervasyon öncesinde', 'Uygun fiyat ve avantajların doğru görüntülenmesi için rezervasyondan önce hesabınıza giriş yapın. Tüm ödül ve ayrıcalıklarda resmî program koşulları geçerlidir.', IMG.room, { tag: 'Bilmeniz gerekenler', href: 'https://kayahotels.com/tr/kaya-club/', cta: 'Kaya Club’ı ziyaret edin' }),
    ],
    { heroImage: IMG.club, heroBook: false, primaryHref: 'https://kayahotels.com/tr/kaya-club/', primaryLabel: 'Kaya Club’a Katılın' },
  ),
  '/teklifler/websiteye-ozel-5-indirim-ayricaligi': page(
    'Web Sitesine Özel %5 İndirim',
    'Resmî Kaya Great Northern Hotel web sitesi üzerinden uygun esnek konaklamalarda %5 indirimden yararlanın.',
    intro('Doğrudan rezervasyon avantajı', 'Web sitesi fırsatı, resmî rezervasyon adımında gösterilen uygun esnek konaklamalar için geçerlidir. Seçtiğiniz tarih ve oda için indirimin uygulanıp uygulanmadığını arama sonuçları ve son fiyat ayrıntıları gösterir.', IMG.offer, { tag: 'Doğrudan rezervasyon', paragraphs: ['Onaylamadan önce ekranda sunulan iptal, ödeme ve değişiklik koşullarını incelemenizi rica ederiz. Müsaitlik, tarihler ve oda türleri değişebilir.'] }),
    [
      section('Size uygun odayı seçin', 'Couchette, Edwardian, Heritage ve Victorian odaları karşılaştırın; ardından yolculuğunuza uygun tarihler için canlı müsaitliği kontrol edin.', IMG.room, { tag: 'Konaklamanızı bulun', href: '/tr/odalar/', cta: 'Oda türlerini keşfedin' }),
      section('Bağlantılı seyahat için', 'King’s Cross ile St. Pancras International’ın yanında konaklayın; Londra metrosuna ve Eurostar’a kolayca ulaşın.', IMG.aerial, { tag: 'King’s Cross St. Pancras' }),
    ],
    { heroImage: IMG.offer },
  ),
  '/etkinlikler/rails-bes-cayi': page(
    'RAILS İkindi Çayı',
    'King’s Cross’taki RAILS Restaurant’ın zarif atmosferinde sunulan, demiryollarından ilham alan bir ikindi çayı deneyimi.',
    intro('Masa başında bir lezzet yolculuğu', 'Birleşik Krallık’ın simgeleşmiş demiryollarından esinlenen deneyim; tuzlu lezzetleri, tatlıları ve çörekleri bölgesel fikirlerle bir araya getiriyor.', IMG.tea, { tag: 'RAILS Restaurant’ta', paragraphs: ['Vejetaryen ve vegan seçenekler önceden bildirimle sunulabilir. Güncel menü, servis saati, alerjen bilgisi ve rezervasyon için restoranla iletişime geçmenizi rica ederiz.'] }),
    [
      section('Tarihi bir yapıda ikindi çayı', 'King’s Cross ve St. Pancras International’ın hemen yanındaki özgün Great Northern Hotel’in birinci katında keyifli bir mola verin.', IMG.dining, { tag: 'Mekânın ruhu' }),
      section('Özel anınızı planlayın', 'Trenler arasında bir mola, Londra’da bir kutlama veya uzun bir buluşma için rezervasyonunuzu önceden yapmanızı öneririz.', IMG.rails, { tag: 'Rezervasyon', href: 'https://www.railslondon.com/reservations/', cta: 'RAILS’te yerinizi ayırtın' }),
    ],
    { heroImage: IMG.tea, heroBook: false, primaryHref: 'https://www.railslondon.com/reservations/', primaryLabel: 'Masa Ayırtın' },
  ),
  '/etkinlikler/gnh-barda-caz-carsambalari': page(
    'GNH Bar’da Caz',
    'Canlı caz, iyi içecekler ve GNH Bar’ın sıcak enerjisiyle haftanın ortasında keyifli bir Londra akşamı yaşayın.',
    intro('Yolculukların buluştuğu yerde müzik', 'İş çıkışında, tren öncesinde veya konaklamanızın bir parçası olarak King’s Cross ile St. Pancras’ın yanındaki barımızda canlı müziğin keyfini çıkarabilirsiniz.', IMG.jazz, { tag: 'GNH Bar’da canlı', paragraphs: ['Sanatçılar ve program değişebilir. Özel olarak gelmeden önce güncel Etkinlikler sayfasını kontrol etmenizi öneririz.'] }),
    [
      section('Bir içecek veya lezzet için kalın', 'Kokteyller, şaraplar ve yemek seçenekleriyle canlı müziği arkadaşlarınız veya çalışma arkadaşlarınızla daha uzun bir akşama dönüştürebilirsiniz.', IMG.bar, { tag: 'Yeme & içme', href: '/tr/restoranlar-ve-barlar/gnh-bar/', cta: 'GNH Bar’ı keşfedin' }),
      section('Geceyi otelimizde tamamlayın', 'Son notanın ardından odanız yalnızca birkaç adım uzakta; sabah Eurostar, şehirler arası tren ve metro bağlantıları sizi bekliyor.', IMG.room, { tag: 'Kaya GNH’de konaklayın', href: '/tr/odalar/', cta: 'Odaları keşfedin' }),
    ],
    { heroImage: IMG.jazz },
  ),
  '/etkinlikler/cumartesi-dj-etkinlikleri': page(
    'Cumartesi DJ Etkinlikleri',
    'Canlı DJ performansları, içecekler ve GNH Bar’ın enerjik atmosferiyle hafta sonunu karşılayın.',
    intro('King’s Cross’ta farklı bir ritim', 'GNH Bar, funk, caz, dans ve daha fazlasını buluşturan seçkilerle hafta sonuna sıcak ve sosyal bir başlangıç sunuyor.', IMG.dj, { tag: 'GNH Bar’da', paragraphs: ['Etkinlik tarihleri ve saatleri değişebilir. Özellikle sezonluk ve özel etkinlik dönemlerinde ziyaret öncesinde güncel programı kontrol etmenizi öneririz.'] }),
    [
      section('Şehirden önce buluşun', 'Barımızı akşamınızın canlı başlangıç noktası yapabilir veya otelden ayrılmadan kokteyl ve yemek eşliğinde keyifli vakit geçirebilirsiniz.', IMG.bar, { tag: 'İçecek & sohbet', href: '/tr/restoranlar-ve-barlar/gnh-bar/', cta: 'Barımızı keşfedin' }),
      section('Ulaşımı son derece kolay', 'King’s Cross, St. Pancras International ve Londra metrosu yalnızca birkaç adım uzakta; Eurostar’a da kolayca ulaşabilirsiniz.', IMG.aerial, { tag: 'Bağlantılı Londra' }),
    ],
    { heroImage: IMG.dj },
  ),
  '/etkinlikler/gunduz-kullanim-fiyatlari': page(
    'Gündüz Kullanım Odaları',
    'King’s Cross ve St. Pancras International’ın yanında özel bir odada dinlenin, tazelenin veya çalışın.',
    intro('Yolculuklar arasında bir mola', 'Gündüz kullanım odası; erken varış, geç ayrılış veya uzun bir bağlantı sırasında, özellikle St. Pancras ve Eurostar üzerinden seyahat ederken size nefes alacağınız bir alan sunabilir.', IMG.couchette, { tag: 'Yenilenmek için zaman', paragraphs: ['Müsaitlik, saatler, fiyatlar ve oda kategorileri tarihe göre değişir. Güncel teklif ve koşullar için otelimizle doğrudan iletişime geçmenizi rica ederiz.'] }),
    [
      section('Londra’daki özel alanınız', 'Odanızda çalışabilir, dinlenebilir veya yolculuğunuzun sonraki bölümüne hazırlanabilirsiniz; otel restoranları ve King’s Cross çevresi de hemen yakınızdadır.', IMG.room, { tag: 'Gün boyu konfor' }),
      section('Daha kolay seyahat', 'Şehirler arası trenlere, altı metro hattına ve Eurostar’a yürüyerek ulaşın; şehir içinde ek bir transferle zaman kaybetmeyin.', IMG.aerial, { tag: 'İstasyonların yanında', href: '/tr/iletisim/', cta: 'Müsaitlik sorun' }),
    ],
    { heroImage: IMG.couchette, heroBook: false, primaryHref: '/tr/iletisim/', primaryLabel: 'Bilgi Alın' },
  ),
  '/category/teklifler': page(
    'Teklifler',
    'Kaya Great Northern Hotel’deki bir sonraki konaklamanız için doğrudan rezervasyon ve üyelik avantajlarını keşfedin.',
    intro('Size uygun fırsatı seçin', 'Önce tarihlerinizi ve odanızı belirleyin, ardından canlı fiyat ayrıntılarını karşılaştırın. Her fırsatın kendine özgü uygunluk, müsaitlik, iptal ve ödeme koşulları bulunur.', IMG.offer, { tag: 'Konaklamanızdan daha fazlası', paragraphs: ['Ödeme öncesinde gösterilen rezervasyon özeti, seçtiğiniz fiyat ve koşullar için esas bilgidir.'] }),
    [
      section('Kaya Club Rewards', 'Resmî üyelik programını ve katılımcı Kaya tesislerindeki güncel avantajları inceleyin.', IMG.club, { tag: 'Üye ayrıcalıkları', href: '/tr/teklifler/kaya-club-rewards-2/', cta: 'Kaya Club’ı keşfedin' }),
      section('Web Sitesine Özel', 'Resmî web sitesinden rezerve edilen uygun esnek konaklamalarda doğrudan rezervasyon indirimi sunulabilir.', IMG.offer, { tag: 'Doğrudan rezervasyon', href: '/tr/teklifler/websiteye-ozel-5-indirim-ayricaligi/', cta: 'Web sitesi fırsatını görün' }),
    ],
    { heroImage: '/img/basic/offers-hero.jpg' },
  ),
  '/category/etkinlikler': page(
    'Etkinlikler',
    'Canlı müzik, gastronomi deneyimleri ve sezonluk buluşmalar otelimizin mekânlarına farklı bir enerji katıyor.',
    intro('Konaklamanıza ne eşlik etsin?', 'Akşamınızı caz veya DJ performansıyla planlayın, ikindi çayı için masa ayırtın ya da otelimizin sezonluk programını keşfedin.', IMG.jazz, { tag: 'Kaya GNH’de', paragraphs: ['Programlar değişebileceğinden tarih, saat, menü ve müsaitlik için güncel etkinlik sayfasını kontrol etmenizi rica ederiz.'] }),
    [
      section('GNH Bar’da müzik', 'Canlı cazdan hafta sonu DJ performanslarına, GNH Bar içecekler, yemekler ve enerjik atmosferiyle keyifli bir buluşma noktasıdır.', IMG.dj, { tag: 'Dinleyin', href: '/tr/teklifler-etkinlikler/', cta: 'Güncel müziği görün' }),
      section('RAILS’te deneyimler', 'İkindi çayı ve sezonluk gastronomi, tarihi otelin birinci katındaki restoranda özel bir buluşma hissi yaratıyor.', IMG.tea, { tag: 'Tadını çıkarın', href: '/tr/restoranlar-ve-barlar/rails-restoran/', cta: 'RAILS’i keşfedin' }),
      section('Sezonluk kutlamalar', 'Özel menüler ve etkinlikler rezervasyon ayrıntıları hazır olduğunda yayımlanır. Ziyaretinizi planlamadan önce güncel programı inceleyebilirsiniz.', '/img/basic/festive-home-card.jpg', { tag: 'Kutlayın', href: '/tr/teklifler-etkinlikler/', cta: 'Etkinlikleri inceleyin' }),
    ],
    { heroImage: '/img/basic/whats-on-hero.jpg' },
  ),
};

const normalize = (pathname) => `/${(pathname || '').replace(/^\/|\/$/g, '')}`;
const canonical = new Set(ALL_CANONICAL_ROUTES.map((path) => path === '/' ? '/' : path.replace(/\/$/, '')));

export function getLegacyPage(locale, pathname) {
  const normal = normalize(pathname);
  const visiblePath = locale === 'tr' ? `/tr${normal}` : normal;
  if (!canonical.has(visiblePath)) return null;
  return (locale === 'tr' ? TR : EN)[normal] || null;
}

export const LEGACY_VISITOR_PATHS = {
  en: Object.keys(EN),
  tr: Object.keys(TR),
};
