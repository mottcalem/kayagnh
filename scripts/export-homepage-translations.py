from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter


ROWS = [
    ("Kaya Great Northern Hotel | Since 1854 — King's Cross, London", "Kaya Great Northern Hotel | 1854'ten Beri — King's Cross, Londra", "SEO", "Title", "app/[locale]/page.js"),
    ("Kaya Great Northern Hotel, an exquisite boutique hotel in King's Cross St Pancras, with on-site restaurant and bar close to Eurostar. Since 1854.", "King's Cross St Pancras'ta, Eurostar'a kolay erişim sunan seçkin butik otel Kaya Great Northern Hotel. Restoranı ve barıyla 1854'ten beri Londra'nın kalbinde.", "SEO", "Description", "app/[locale]/page.js"),
    ("Beautifully Connected, Effortlessly Stylish", "Kusursuz Bağlantılar, Zahmetsiz Şıklık", "Hero / Slide 1", "Heading", "components/HomeHero.jsx"),
    ("At the heart of King's Cross St Pancras", "King’s Cross St Pancras’ın kalbinde, Eurostar’a kolay erişim", "Hero / Slide 1", "Body", "components/HomeHero.jsx"),
    ("Explore Rooms", "Odaları Keşfedin", "Hero / Slide 1", "CTA", "components/HomeHero.jsx"),
    ("Discover Our Story", "Hikâyemizi Keşfedin", "Hero / Slide 1", "CTA", "components/HomeHero.jsx"),
    ("Where Classic Meets Boutique", "Klasiğin Butik Zarafetle Buluştuğu Yer", "Hero / Slide 2", "Heading", "components/HomeHero.jsx"),
    ("A vibrant space in the heart of London", "Londra’nın kalbinde capcanlı bir buluşma noktası", "Hero / Slide 2", "Body", "components/HomeHero.jsx"),
    ("Discover Dining", "Lezzetleri Keşfedin", "Hero / Slide 2", "CTA", "components/HomeHero.jsx"),
    ("View Offers", "Teklifleri İnceleyin", "Hero / Slide 2", "CTA", "components/HomeHero.jsx"),
    ("The Original Railway Hotel", "Londra’nın İlk İstasyon Otellerinden", "Hero / Slide 3", "Heading", "components/HomeHero.jsx"),
    ("Where Victorian grandeur meets modern comfort", "Viktorya ihtişamı modern konforla buluşuyor", "Hero / Slide 3", "Body", "components/HomeHero.jsx"),
    ("View Rooms", "Odaları İnceleyin", "Hero / Slide 3", "CTA", "components/HomeHero.jsx"),
    ("Our History", "Tarihimizi Keşfedin", "Hero / Slide 3", "CTA", "components/HomeHero.jsx"),
    ("Our Story", "Hikâyemiz", "Story", "Eyebrow", "app/[locale]/page.js"),
    ("The Original Railway Hotel", "Londra’nın İlk İstasyon Otellerinden", "Story", "Heading", "app/[locale]/page.js"),
    ("Established", "Kuruluş", "Story", "Badge", "app/[locale]/page.js"),
    ("Welcome to the original railway hotel. Since 1854, Kaya Great Northern Hotel has been creating wonderful experiences for discerning travellers. Built as the grandest of a series of hotels supporting the Great Northern Railway company's route to Yorkshire and Lincolnshire, no other was as magnificent.", "Londra’nın ilk istasyon otellerinden birine hoş geldiniz. Kaya Great Northern Hotel, 1854’ten bu yana seçkin misafirlerine unutulmaz deneyimler sunuyor. Great Northern Railway şirketinin Yorkshire ve Lincolnshire hattına hizmet veren otellerinin en görkemlisi olarak inşa edilen bu eşsiz yapı, döneminin ihtişamını günümüze taşıyor.", "Story", "Body", "app/[locale]/page.js"),
    ("Our Italianate brick façade with its characteristically tall rectangular windows and decorative trim stands as a reminder of our Victorian heritage. Today, we remain one of the best-connected hotels in the world — sitting between Kings Cross and St Pancras Stations, our doors lead to the North and Scotland, France and Europe, and to the very heart of London.", "Yüksek dikdörtgen pencereleri ve zarif süslemeleriyle İtalyan üslubundaki tuğla cephemiz, Viktorya mirasımızın simgesidir. King’s Cross ile St Pancras istasyonlarının arasında yer alan otelimizden Londra’nın kalbine, Birleşik Krallık’ın kuzeyine ve Eurostar’a kolay erişimle Fransa ile Avrupa’ya rahatça ulaşabilirsiniz.", "Story", "Body", "app/[locale]/page.js"),
    ("“Where classic meets boutique — rooms that evoke the magic, charm and sophistication of the heyday of the railways, brought right up-to-date.”", "“Klasiğin butik zarafetle buluştuğu; demiryollarının altın çağındaki büyüyü, çekiciliği ve inceliği günümüze taşıyan odalar.”", "Story", "Quote", "app/[locale]/page.js"),
    ("Explore Our Rooms", "Odalarımızı Keşfedin", "Story", "CTA", "app/[locale]/page.js"),
    ("Book Direct & Be Rewarded", "Doğrudan Rezervasyon Yapın, Kazanın", "Kaya Club", "Eyebrow", "components/KayaClubRibbon.jsx"),
    ("Welcome Bonus", "Hoş Geldiniz Bonusu", "Kaya Club", "Benefit title", "components/KayaClubRibbon.jsx"),
    ("Instant reward points on your first stay", "İlk konaklamanızda anında ödül puanı", "Kaya Club", "Benefit body", "components/KayaClubRibbon.jsx"),
    ("5% Member Discount", "Üyelere Özel %5 İndirim", "Kaya Club", "Benefit title", "components/KayaClubRibbon.jsx"),
    ("Best available rate on all bookings", "Tüm rezervasyonlarda en iyi mevcut fiyat", "Kaya Club", "Benefit body", "components/KayaClubRibbon.jsx"),
    ("Earn up to 6% MoneyPoints", "%6’ya Varan MoneyPoints", "Kaya Club", "Benefit title", "components/KayaClubRibbon.jsx"),
    ("Earn points with every pound spent", "Harcadığınız her sterlinle puan kazanın", "Kaya Club", "Benefit body", "components/KayaClubRibbon.jsx"),
    ("Priority Access", "Öncelikli Ayrıcalıklar", "Kaya Club", "Benefit title", "components/KayaClubRibbon.jsx"),
    ("Early check-in and late check-out", "Erken giriş ve geç çıkış avantajı", "Kaya Club", "Benefit body", "components/KayaClubRibbon.jsx"),
    ("Learn More", "Daha Fazla Bilgi", "Kaya Club", "CTA", "components/KayaClubRibbon.jsx"),
    ("Join Free Today", "Hemen Ücretsiz Katılın", "Kaya Club", "CTA", "components/KayaClubRibbon.jsx"),
    ("Accommodation", "Konaklama", "Rooms", "Eyebrow", "app/[locale]/page.js"),
    ("Our Rooms", "Odalarımız", "Rooms", "Heading", "app/[locale]/page.js"),
    ("Beautifully designed to emphasise space, comfort, and the character of our Victorian heritage. Each room tells a story of London's golden age of railways.", "Ferahlığı, konforu ve Viktorya mirasımızın karakterini öne çıkaran zarif tasarımlar. Her oda, Londra’nın seyahat tarihindeki altın çağdan bir hikâye anlatıyor.", "Rooms", "Body", "app/[locale]/page.js"),
    ("The perfect short-stay sleeper, with a Hypnos double bed, walk-in shower and beautifully used space.", "Kısa konaklamalar için ideal; Hypnos çift kişilik yatak, duşakabin ve her alanı incelikle değerlendiren bir tasarım.", "Rooms / Couchette", "Body", "components/HomeRoomsGrid.jsx"),
    ("140 × 200 cm Hypnos bed", "140 × 200 cm Hypnos yatak", "Rooms / Couchette", "Feature", "components/HomeRoomsGrid.jsx"),
    ("1–2 Guests", "1–2 Misafir", "Rooms / Couchette", "Feature", "components/HomeRoomsGrid.jsx"),
    ("Tucked into the eaves, with rich walnut panelling, ingenious storage and a calm railway-carriage character.", "Çatının altında, zengin ceviz kaplamalar, akıllı depolama çözümleri ve dingin bir vagon atmosferi.", "Rooms / Edwardian", "Body", "components/HomeRoomsGrid.jsx"),
    ("160 × 200 cm Hypnos bed", "160 × 200 cm Hypnos yatak", "Rooms / Edwardian", "Feature", "components/HomeRoomsGrid.jsx"),
    ("2 Guests", "2 Misafir", "Rooms / Edwardian", "Feature", "components/HomeRoomsGrid.jsx"),
    ("Bespoke walnut and leather furniture, tall sash windows and views towards historic King's Cross or St Pancras stations.", "Özel tasarım ceviz ve deri mobilyalar, yüksek giyotin pencereler ve tarihî King’s Cross ya da St Pancras manzaraları.", "Rooms / Heritage", "Body", "components/HomeRoomsGrid.jsx"),
    ("160 × 200 cm Hypnos bed", "160 × 200 cm Hypnos yatak", "Rooms / Heritage", "Feature", "components/HomeRoomsGrid.jsx"),
    ("2 Guests", "2 Misafir", "Rooms / Heritage", "Feature", "components/HomeRoomsGrid.jsx"),
    ("Light-filled, beautifully crafted interiors with a standalone bath or an inviting double dual shower.", "Gün ışığıyla dolan, özenle tasarlanmış iç mekânlar; bağımsız küvet veya ferah çift duş seçeneği.", "Rooms / Victorian", "Body", "components/HomeRoomsGrid.jsx"),
    ("200 × 200 cm Hypnos bed", "200 × 200 cm Hypnos yatak", "Rooms / Victorian", "Feature", "components/HomeRoomsGrid.jsx"),
    ("2 Guests", "2 Misafir", "Rooms / Victorian", "Feature", "components/HomeRoomsGrid.jsx"),
    ("Explore More", "Detayları Keşfedin", "Rooms", "CTA", "components/HomeRoomsGrid.jsx"),
    ("Book Now", "Rezervasyon Yapın", "Rooms", "CTA", "components/HomeRoomsGrid.jsx"),
    ("Explore Rooms", "Odaları Keşfedin", "Rooms", "CTA", "components/HomeRoomsGrid.jsx"),
    ("“A great British grill restaurant with touches of French flair”", "“Fransız zarafetinden dokunuşlar taşıyan seçkin bir İngiliz ızgara restoranı”", "RAILS divider", "Quote", "app/[locale]/page.js"),
    ("Dining", "Yeme & İçme", "Dining", "Eyebrow", "app/[locale]/page.js"),
    ("Our restaurants and bars are in tune with the ebb and flow of our location at King's Cross. Throughout the day we provide a vibrant and contemporary space to meet friends or colleagues, grab a coffee or light meal, or settle in for an exquisite dinner.", "Restoran ve barlarımız, King’s Cross’un canlı ritmiyle uyum içindedir. Gün boyunca dostlarınızla veya iş arkadaşlarınızla buluşabileceğiniz; kahve, hafif bir öğün ya da zarif bir akşam yemeğinin tadını çıkarabileceğiniz çağdaş bir ortam sunar.", "Dining", "Body", "app/[locale]/page.js"),
    ("British grill with French flair. Over 100 global wines.", "Fransız esintili İngiliz ızgarası. Dünyadan 100’ü aşkın şarap.", "Dining", "Feature", "app/[locale]/page.js"),
    ("Signature cocktails, afternoon tea, and alfresco dining.", "İmza kokteyller, beş çayı ve açık havada yemek keyfi.", "Dining", "Feature", "app/[locale]/page.js"),
    ("Afternoon Tea", "Beş Çayı", "Dining", "Feature title", "app/[locale]/page.js"),
    ("Bloom Garden Afternoon Tea — fresh pastries on pretty plates.", "Bloom Garden Beş Çayı — zarif tabaklarda taptaze lezzetler.", "Dining", "Feature", "app/[locale]/page.js"),
    ("Discover Dining", "Lezzetleri Keşfedin", "Dining", "CTA", "app/[locale]/page.js"),
    ("Offers & Events", "Teklifler & Etkinlikler", "Offers", "Eyebrow", "app/[locale]/page.js"),
    ("Experiences Worth Travelling For", "Yolculuğa Değer Deneyimler", "Offers", "Heading", "app/[locale]/page.js"),
    ("Your festive plans start here", "Yılbaşı planınız burada başlıyor", "Offers / Festive", "Category", "app/[locale]/page.js"),
    ("Festive Season 2026", "2026 Yılbaşı Sezonu", "Offers / Festive", "Heading", "app/[locale]/page.js"),
    ("Celebrate the season in the heart of King’s Cross — festive menus at RAILS Restaurant & Little Bar, or a private celebration in our event spaces.", "Sezonu King’s Cross’un kalbinde kutlayın: RAILS Restaurant ve Little Bar’daki özel menülerin ya da etkinlik alanlarımızda size özel bir kutlamanın keyfini çıkarın.", "Offers / Festive", "Body", "app/[locale]/page.js"),
    ("Discover More →", "Daha Fazlasını Keşfedin →", "Offers / Festive", "CTA", "app/[locale]/page.js"),
    ("Black Friday Offer: Enjoy 25% Off", "Black Friday Teklifi: %25 İndirim", "Offers / Black Friday", "Heading", "app/[locale]/page.js"),
    ("An exclusive offer for Kaya Club members — 25% off our Best Available Rate, bookable 19–30 November 2026.", "Kaya Club üyelerine özel: En İyi Mevcut Fiyat üzerinden %25 indirim. 19–30 Kasım 2026 tarihleri arasında rezervasyon yapabilirsiniz.", "Offers / Black Friday", "Body", "app/[locale]/page.js"),
    ("Read More →", "Detayları İnceleyin →", "Offers / Black Friday", "CTA", "app/[locale]/page.js"),
    ("Exclusive Benefits", "Ayrıcalıklı Avantajlar", "Offers / Kaya Club", "Image text", "app/[locale]/page.js"),
    ("Membership", "Üyelik", "Offers / Kaya Club", "Category", "app/[locale]/page.js"),
    ("KAYA CLUB Loyalty", "KAYA CLUB Sadakat Programı", "Offers / Kaya Club", "Heading", "app/[locale]/page.js"),
    ("Exclusive benefits: Welcome bonus, 5% discount, 3% MoneyPoints, and priority updates.", "Hoş geldiniz bonusu, %5 indirim, %3 MoneyPoints ve öncelikli bilgilendirmeler gibi ayrıcalıklar.", "Offers / Kaya Club", "Body", "app/[locale]/page.js"),
    ("Join Free →", "Ücretsiz Katılın →", "Offers / Kaya Club", "CTA", "app/[locale]/page.js"),
    ("Experience", "Deneyim", "Offers / GNH Bar", "Category", "app/[locale]/page.js"),
    ("Relax in our elegant surroundings with crafted cocktails and fine wines.", "Ustalıkla hazırlanan kokteyller ve seçkin şaraplar eşliğinde zarif atmosferimizin tadını çıkarın.", "Offers / GNH Bar", "Body", "app/[locale]/page.js"),
    ("Read More →", "Detayları İnceleyin →", "Offers / GNH Bar", "CTA", "app/[locale]/page.js"),
    ("Stay", "Konaklama", "Offers / Heritage", "Category", "app/[locale]/page.js"),
    ("Heritage Room City Break", "Heritage Oda Şehir Kaçamağı", "Offers / Heritage", "Heading", "app/[locale]/page.js"),
    ("Experience Victorian charm with modern comfort in our Heritage Rooms.", "Heritage Odalarımızda Viktorya zarafetini modern konforla birlikte deneyimleyin.", "Offers / Heritage", "Body", "app/[locale]/page.js"),
    ("View Offers →", "Teklifleri İnceleyin →", "Offers / Heritage", "CTA", "app/[locale]/page.js"),
    ("Black Friday Enjoy 25% Off!", "Black Friday’e Özel %25 İndirimin Tadını Çıkarın!", "Black Friday popup", "Heading", "components/BlackFridayPopup.jsx"),
    ("Enjoy exclusive booking offer for Kaya Club Rewards members, available from 19–30 November 2026!", "Kaya Club Rewards üyelerine özel bu rezervasyon fırsatından 19–30 Kasım 2026 tarihleri arasında yararlanın!", "Black Friday popup", "Body", "components/BlackFridayPopup.jsx"),
    ("Read More", "Detayları İnceleyin", "Black Friday popup", "CTA", "components/BlackFridayPopup.jsx"),
    ("Part of Kaya Hotels & Resorts", "Kaya Hotels & Resorts Ailesinin Bir Parçası", "Testimonials / Brand", "Eyebrow", "components/HomeTestimonials.jsx"),
    ("London Heritage, Kaya Hospitality", "Londra Mirası, Kaya Misafirperverliği", "Testimonials / Brand", "Heading", "components/HomeTestimonials.jsx"),
    ("Kaya Great Northern Hotel combines the character and history of one of London’s original railway hotels with the warmth and personal service of Kaya Hotels & Resorts. Together, we create a distinctive stay in the heart of King’s Cross.", "Kaya Great Northern Hotel, Londra’nın ilk istasyon otellerinden birinin karakterini ve tarihini Kaya Hotels & Resorts’un sıcak, kişiye özel hizmet anlayışıyla buluşturuyor. King’s Cross’un kalbinde, Eurostar’a kolay erişim sunan ayrıcalıklı bir konaklama deneyimi yaratıyoruz.", "Testimonials / Brand", "Body", "components/HomeTestimonials.jsx"),
    ("Discover Kaya Hotels & Resorts", "Kaya Hotels & Resorts’u Keşfedin", "Testimonials / Brand", "CTA", "components/HomeTestimonials.jsx"),
    ("Guest Reviews", "Misafir Yorumları", "Testimonials", "Eyebrow", "components/HomeTestimonials.jsx"),
    ("What Our Guests Say", "Misafirlerimiz Ne Diyor?", "Testimonials", "Heading", "components/HomeTestimonials.jsx"),
    ('"Excellent location. Very clean. Dressing gown, slippers, and shower gel etc. Less to carry on my trip to London."', "“Konumu mükemmel. Çok temiz. Bornoz, terlik, duş jeli ve ihtiyaç duyabileceğiniz her şey düşünülmüş; Londra seyahatimde daha az eşya taşımamı sağladı.”", "Testimonials / Katherine", "Review", "components/HomeTestimonials.jsx"),
    ('"Small but clean room, helpful and personable staff, breakfast very good, bar staff professional."', "“Oda küçük ama temizdi; çalışanlar yardımsever ve içtendi. Kahvaltı çok iyi, bar ekibi ise son derece profesyoneldi.”", "Testimonials / Pauline", "Review", "components/HomeTestimonials.jsx"),
    ('"Lovely hotel, decor is top quality and has a very premium feel. Also location is great."', "“Çok güzel bir otel; dekorasyon son derece kaliteli ve seçkin bir his veriyor. Konumu da harika.”", "Testimonials / James", "Review", "components/HomeTestimonials.jsx"),
    ('"Great location, very clean."', "“Harika bir konum, son derece temiz.”", "Testimonials / Subodh", "Review", "components/HomeTestimonials.jsx"),
    ('"Perfect, great location, lovely hotel."', "“Kusursuz; harika konumda, çok güzel bir otel.”", "Testimonials / William", "Review", "components/HomeTestimonials.jsx"),
    ("See More", "Daha Fazlasını Görün", "Testimonials", "CTA", "components/HomeTestimonials.jsx"),
    ("Share your stay", "Deneyiminizi paylaşın", "Testimonials", "Body", "components/HomeTestimonials.jsx"),
    ("Review on Booking.com", "Booking.com’da değerlendirin", "Testimonials", "CTA", "components/HomeTestimonials.jsx"),
    ("Review on Expedia", "Expedia’da değerlendirin", "Testimonials", "CTA", "components/HomeTestimonials.jsx"),
]


def build_workbook():
    workbook = Workbook()
    sheet = workbook.active
    sheet.title = "Homepage"
    headers = ["EN", "TR", "Bölüm", "İçerik türü", "Kaynak", "Kontrol notu"]
    sheet.append(headers)

    for row in ROWS:
        sheet.append((*row, ""))

    header_fill = PatternFill("solid", fgColor="0A2340")
    for cell in sheet[1]:
        cell.fill = header_fill
        cell.font = Font(color="FFFFFF", bold=True)
        cell.alignment = Alignment(horizontal="center", vertical="center")

    widths = [58, 58, 24, 18, 35, 32]
    for index, width in enumerate(widths, start=1):
        sheet.column_dimensions[get_column_letter(index)].width = width

    for row in sheet.iter_rows(min_row=2):
        for cell in row:
            cell.alignment = Alignment(vertical="top", wrap_text=True)

    sheet.freeze_panes = "A2"
    sheet.auto_filter.ref = sheet.dimensions
    sheet.row_dimensions[1].height = 24

    scope = workbook.create_sheet("Kapsam")
    scope.append(["Dosya", "Anasayfa EN/TR çeviri karşılaştırması"])
    scope.append(["İngilizce URL", "https://kayagnhlondon.com/"])
    scope.append(["Türkçe URL", "https://kayagnhlondon.com/tr/"])
    scope.append(["Kapsam", "Anasayfaya özel SEO, hero, hikâye, odalar, Kaya Club, restoran, teklifler, kampanya popup'ı ve yorum içerikleri. Header, footer, rezervasyon formu ve cookie bildirimi gibi ortak site bileşenleri dahil değildir."])
    scope.append(["Kullanım", "Düzeltme önerilerinizi Kontrol notu sütununa yazabilirsiniz."])
    scope.column_dimensions["A"].width = 22
    scope.column_dimensions["B"].width = 110
    for row in scope.iter_rows():
        for cell in row:
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    for cell in scope["A"]:
        cell.font = Font(bold=True)

    output = Path(__file__).resolve().parents[1] / "translation-review" / "homepage-en-tr.xlsx"
    output.parent.mkdir(parents=True, exist_ok=True)
    workbook.save(output)
    print(output)


if __name__ == "__main__":
    build_workbook()
