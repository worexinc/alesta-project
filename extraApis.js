import crypto from 'crypto';

const PLAKALAR = {
  1: { il: 'Adana', alan: '322', bolge: 'Akdeniz' },
  2: { il: 'Adıyaman', alan: '416', bolge: 'Güneydoğu Anadolu' },
  3: { il: 'Afyonkarahisar', alan: '272', bolge: 'Ege' },
  4: { il: 'Ağrı', alan: '472', bolge: 'Doğu Anadolu' },
  5: { il: 'Amasya', alan: '358', bolge: 'Karadeniz' },
  6: { il: 'Ankara', alan: '312', bolge: 'İç Anadolu' },
  7: { il: 'Antalya', alan: '242', bolge: 'Akdeniz' },
  8: { il: 'Artvin', alan: '466', bolge: 'Karadeniz' },
  9: { il: 'Aydın', alan: '256', bolge: 'Ege' },
  10: { il: 'Balıkesir', alan: '266', bolge: 'Marmara' },
  11: { il: 'Bilecik', alan: '228', bolge: 'Marmara' },
  12: { il: 'Bingöl', alan: '426', bolge: 'Doğu Anadolu' },
  13: { il: 'Bitlis', alan: '434', bolge: 'Doğu Anadolu' },
  14: { il: 'Bolu', alan: '374', bolge: 'Karadeniz' },
  15: { il: 'Burdur', alan: '248', bolge: 'Akdeniz' },
  16: { il: 'Bursa', alan: '224', bolge: 'Marmara' },
  17: { il: 'Çanakkale', alan: '286', bolge: 'Marmara' },
  18: { il: 'Çankırı', alan: '376', bolge: 'İç Anadolu' },
  19: { il: 'Çorum', alan: '364', bolge: 'Karadeniz' },
  20: { il: 'Denizli', alan: '258', bolge: 'Ege' },
  21: { il: 'Diyarbakır', alan: '412', bolge: 'Güneydoğu Anadolu' },
  22: { il: 'Edirne', alan: '284', bolge: 'Marmara' },
  23: { il: 'Elazığ', alan: '424', bolge: 'Doğu Anadolu' },
  24: { il: 'Erzincan', alan: '446', bolge: 'Doğu Anadolu' },
  25: { il: 'Erzurum', alan: '442', bolge: 'Doğu Anadolu' },
  26: { il: 'Eskişehir', alan: '222', bolge: 'İç Anadolu' },
  27: { il: 'Gaziantep', alan: '342', bolge: 'Güneydoğu Anadolu' },
  28: { il: 'Giresun', alan: '454', bolge: 'Karadeniz' },
  29: { il: 'Gümüşhane', alan: '456', bolge: 'Karadeniz' },
  30: { il: 'Hakkari', alan: '438', bolge: 'Doğu Anadolu' },
  31: { il: 'Hatay', alan: '326', bolge: 'Akdeniz' },
  32: { il: 'Isparta', alan: '246', bolge: 'Akdeniz' },
  33: { il: 'Mersin', alan: '324', bolge: 'Akdeniz' },
  34: { il: 'İstanbul', alan: '212 / 216', bolge: 'Marmara' },
  35: { il: 'İzmir', alan: '232', bolge: 'Ege' },
  36: { il: 'Kars', alan: '474', bolge: 'Doğu Anadolu' },
  37: { il: 'Kastamonu', alan: '366', bolge: 'Karadeniz' },
  38: { il: 'Kayseri', alan: '352', bolge: 'İç Anadolu' },
  39: { il: 'Kırklareli', alan: '288', bolge: 'Marmara' },
  40: { il: 'Kırşehir', alan: '386', bolge: 'İç Anadolu' },
  41: { il: 'Kocaeli', alan: '262', bolge: 'Marmara' },
  42: { il: 'Konya', alan: '332', bolge: 'İç Anadolu' },
  43: { il: 'Kütahya', alan: '274', bolge: 'Ege' },
  44: { il: 'Malatya', alan: '422', bolge: 'Doğu Anadolu' },
  45: { il: 'Manisa', alan: '236', bolge: 'Ege' },
  46: { il: 'Kahramanmaraş', alan: '344', bolge: 'Akdeniz' },
  47: { il: 'Mardin', alan: '482', bolge: 'Güneydoğu Anadolu' },
  48: { il: 'Muğla', alan: '252', bolge: 'Ege' },
  49: { il: 'Muş', alan: '436', bolge: 'Doğu Anadolu' },
  50: { il: 'Nevşehir', alan: '384', bolge: 'İç Anadolu' },
  51: { il: 'Niğde', alan: '388', bolge: 'İç Anadolu' },
  52: { il: 'Ordu', alan: '452', bolge: 'Karadeniz' },
  53: { il: 'Rize', alan: '464', bolge: 'Karadeniz' },
  54: { il: 'Sakarya', alan: '264', bolge: 'Marmara' },
  55: { il: 'Samsun', alan: '362', bolge: 'Karadeniz' },
  56: { il: 'Siirt', alan: '484', bolge: 'Güneydoğu Anadolu' },
  57: { il: 'Sinop', alan: '368', bolge: 'Karadeniz' },
  58: { il: 'Sivas', alan: '346', bolge: 'İç Anadolu' },
  59: { il: 'Tekirdağ', alan: '282', bolge: 'Marmara' },
  60: { il: 'Tokat', alan: '356', bolge: 'Karadeniz' },
  61: { il: 'Trabzon', alan: '462', bolge: 'Karadeniz' },
  62: { il: 'Tunceli', alan: '428', bolge: 'Doğu Anadolu' },
  63: { il: 'Şanlıurfa', alan: '414', bolge: 'Güneydoğu Anadolu' },
  64: { il: 'Uşak', alan: '276', bolge: 'Ege' },
  65: { il: 'Van', alan: '432', bolge: 'Doğu Anadolu' },
  66: { il: 'Yozgat', alan: '354', bolge: 'İç Anadolu' },
  67: { il: 'Zonguldak', alan: '372', bolge: 'Karadeniz' },
  68: { il: 'Aksaray', alan: '382', bolge: 'İç Anadolu' },
  69: { il: 'Bayburt', alan: '458', bolge: 'Karadeniz' },
  70: { il: 'Karaman', alan: '338', bolge: 'İç Anadolu' },
  71: { il: 'Kırıkkale', alan: '318', bolge: 'İç Anadolu' },
  72: { il: 'Batman', alan: '488', bolge: 'Güneydoğu Anadolu' },
  73: { il: 'Şırnak', alan: '486', bolge: 'Güneydoğu Anadolu' },
  74: { il: 'Bartın', alan: '378', bolge: 'Karadeniz' },
  75: { il: 'Ardahan', alan: '478', bolge: 'Doğu Anadolu' },
  76: { il: 'Iğdır', alan: '476', bolge: 'Doğu Anadolu' },
  77: { il: 'Yalova', alan: '226', bolge: 'Marmara' },
  78: { il: 'Karabük', alan: '370', bolge: 'Karadeniz' },
  79: { il: 'Kilis', alan: '348', bolge: 'Güneydoğu Anadolu' },
  80: { il: 'Osmaniye', alan: '328', bolge: 'Akdeniz' },
  81: { il: 'Düzce', alan: '380', bolge: 'Karadeniz' }
};

const ESPRILER = [
  'Geçen gün taksi çevirdim, hala dönüyor.',
  'Yılanlardan korkma, yılmayanlardan kork.',
  'Adamın biri gülmüş, saksıya koymuşlar.',
  'Sana bir kıllık yapayım, kıllarını koyarsın.',
  'En hızlı sayı hangisidir? 10, çünkü onun arabası var.',
  'Bilgisayara virüs girmiş, antibiyotik vermişler.',
  'Kahve neden soğukmuş? Çünkü buz gibi espri yapmışlar.',
  'Bugün çok sıcak, güneş bile gözlük takmış.',
  'Telefonum şarj olmuyor, çünkü motivasyonu düşük.',
  'Balıklar neden konuşmaz? Çünkü su yutmuşlar.'
];

const BILMECELER = [
  { soru: 'Çarşıdan aldım bir tane, eve geldim bin tane.', cevap: 'Nar' },
  { soru: 'Ben giderim o gider, üstümde gölge eder.', cevap: 'Şemsiye' },
  { soru: 'Sarıdır safran gibi, okunur Kur’an gibi.', cevap: 'Altın' },
  { soru: 'Ağzı var dili yok, nefesi var canı yok.', cevap: 'Körük' },
  { soru: 'İçi ateş dışı taş, ben diyeyim bin yaş, sen de yüz bin yaş.', cevap: 'Dünya' },
  { soru: 'Küçük kare kutu, dünyayı gösterir ucu.', cevap: 'Televizyon / Telefon' },
  { soru: 'Kuyruğu var at değil, kanadı var kuş değil.', cevap: 'Balık' },
  { soru: 'Akşam baktım çok idi, sabah baktım yok idi.', cevap: 'Yıldızlar' }
];

const ILGINC_BILGILER = [
  'Ahtapotların üç tane kalbi vardır.',
  'Bal, bozulmayan tek doğal gıda maddesidir.',
  'Venüs gezegeninde bir gün, bir yıldan daha uzundur.',
  'İnsan burnu yaklaşık 1 trilyon farklı kokuyu ayırt edebilir.',
  'Muz aslında bir meyve değil, dev bir otsu bitkinin meyvesidir.',
  'Karıncalar hiç uyumazlar, sadece kısa süreli dinlenirler.',
  'Eyfel Kulesi yaz aylarında genleşme nedeniyle yaklaşık 15 cm uzar.',
  'Deniz samurları uyurken akıntıya kapılmamak için el ele tutuşurlar.'
];

const MOTIVASYON = [
  'Başlamak için mükemmel olmak zorunda değilsin, ama mükemmel olmak için başlamak zorundasın.',
  'Bugün attığın küçük adımlar, yarının büyük başarılarının temelidir.',
  'Zorluklar seni durdurmak için değil, ne kadar güçlü olduğunu göstermek için vardır.',
  'Başarı, her gün tekrarlanan küçük çabaların toplamıdır.',
  'Hayal edebiliyorsan, gerçekleştirebilirsin.',
  'Vazgeçmediğin sürece kaybetmiş sayılmazsın.'
];

const DEYIMLER = [
  { deyim: 'Ağzı kulaklarına varmak', anlam: 'Çok sevinmek, sevincini yüzünden belli etmek.' },
  { deyim: 'Gözden düşmek', anlam: 'Değerini, saygınlığını yitirmek.' },
  { deyim: 'Kulak misafiri olmak', anlam: 'İstemeden veya gizlice başkalarının konuşmasını dinlemek.' },
  { deyim: 'İğneyle kuyu kazmak', anlam: 'Çok zor ve sabır gerektiren bir işi azimle yapmaya çalışmak.' },
  { deyim: 'Saman altından su yürütmek', anlam: 'Gizlice, kimseye sezdirmeden iş çevirmek.' },
  { deyim: 'Etekleri zil çalmak', anlam: 'Çok sevinmek, heyecanlanmak.' }
];

const ISIMLER = {
  ahmet: 'Çok övülen, beğenilen kimse.',
  mehmet: 'Hz. Muhammed’in adının Türkçe söylenişi; övülmüş.',
  ayse: 'Rahat ve huzur içinde yaşayan.',
  fatma: 'Sütten kesilmiş, olgunlaşmış.',
  zeynep: 'Değerli taşlar, süs.',
  emre: 'Aşık, arkadaş, dost.',
  can: 'Ruh, yaşam, güç.',
  elif: 'Alfabenin ilk harfi; ince, uzun boylu.',
  deniz: 'Yeryüzünün büyük bölümünü kaplayan tuzlu su kütlesi.',
  burak: 'Parlayan, şimşek gibi hızlı.'
};

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const norm = (s) => String(s || '').trim().toLowerCase()
  .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's')
  .replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c');

export function getExtraEndpoints(BASE_URL) {
  return [
    // Eğlence & Oyun (10)
    { kategori: 'Eğlence & Oyun', method: 'GET', path: '/zar', yeni: true, description: 'İstenen yüz ve adette zar atar.', params: 'yuz (varsayılan 6), adet (varsayılan 1)', example: `${BASE_URL}/zar?yuz=6&adet=2`, type: 'json' },
    { kategori: 'Eğlence & Oyun', method: 'GET', path: '/yazi-tura', yeni: true, description: 'Yazı veya tura atışı yapar.', params: 'adet (varsayılan 1)', example: `${BASE_URL}/yazi-tura?adet=3`, type: 'json' },
    { kategori: 'Eğlence & Oyun', method: 'GET', path: '/secim', yeni: true, description: 'Virgülle ayrılan seçenekler arasından rastgele seçim yapar.', params: 'secenekler (ör: elma,armut,muz)', example: `${BASE_URL}/secim?secenekler=Pizza,Burger,Döner`, type: 'json' },
    { kategori: 'Eğlence & Oyun', method: 'GET', path: '/tas-kagit-makas', yeni: true, description: 'Bot ile Taş-Kağıt-Makas oynar.', params: 'secim (tas/kagit/makas)', example: `${BASE_URL}/tas-kagit-makas?secim=tas`, type: 'json' },
    { kategori: 'Eğlence & Oyun', method: 'GET', path: '/ask-olcer', yeni: true, description: 'İki isim arasındaki aşk ve uyum yüzdesini hesaplar.', params: 'isim1, isim2', example: `${BASE_URL}/ask-olcer?isim1=Ali&isim2=Ayse`, type: 'json' },
    { kategori: 'Eğlence & Oyun', method: 'GET', path: '/espri', yeni: true, description: 'Rastgele Türkçe espri döndürür.', params: 'Yok', example: `${BASE_URL}/espri`, type: 'json' },
    { kategori: 'Eğlence & Oyun', method: 'GET', path: '/bilmece', yeni: true, description: 'Rastgele Türkçe bilmece ve cevabını döndürür.', params: 'Yok', example: `${BASE_URL}/bilmece`, type: 'json' },
    { kategori: 'Eğlence & Oyun', method: 'GET', path: '/ilginc-bilgi', yeni: true, description: 'Rastgele şaşırtıcı genel kültür bilgisi verir.', params: 'Yok', example: `${BASE_URL}/ilginc-bilgi`, type: 'json' },
    { kategori: 'Eğlence & Oyun', method: 'GET', path: '/motivasyon', yeni: true, description: 'Günün motivasyon sözünü döndürür.', params: 'Yok', example: `${BASE_URL}/motivasyon`, type: 'json' },
    { kategori: 'Eğlence & Oyun', method: 'GET', path: '/burc-uyum', yeni: true, description: 'İki burç arasındaki uyum puanını ve yorumunu verir.', params: 'burc1, burc2', example: `${BASE_URL}/burc-uyum?burc1=koc&burc2=aslan`, type: 'json' },

    // Geliştirici & Araçlar (12)
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/sifre', yeni: true, description: 'Güvenli rastgele şifre üretir.', params: 'uzunluk (6-64), ozel (true/false), rakam (true/false)', example: `${BASE_URL}/sifre?uzunluk=16&ozel=true`, type: 'json' },
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/uuid', yeni: true, description: 'Rastgele UUID v4 üretir.', params: 'adet (1-20)', example: `${BASE_URL}/uuid?adet=3`, type: 'json' },
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/hash', yeni: true, description: 'Metni SHA256, MD5, SHA1 veya SHA512 ile şifreler.', params: 'metin, algoritma (sha256/md5/sha1/sha512)', example: `${BASE_URL}/hash?metin=alesta&algoritma=sha256`, type: 'json' },
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/base64', yeni: true, description: 'Metni Base64 formatına çevirir veya çözer.', params: 'metin, islem (encode/decode)', example: `${BASE_URL}/base64?metin=Alesta%20API&islem=encode`, type: 'json' },
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/renk', yeni: true, description: 'HEX renk kodunun RGB ve HSL karşılıklarını verir (boşsa rastgele üretir).', params: 'hex (ör: 38bdf8)', example: `${BASE_URL}/renk?hex=38bdf8`, type: 'json' },
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/slug', yeni: true, description: 'Türkçe metni SEO uyumlu URL slug formatına çevirir.', params: 'metin', example: `${BASE_URL}/slug?metin=Alesta%20Sistem%20Çok%20Güzel`, type: 'json' },
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/kelime-say', yeni: true, description: 'Metindeki kelime, karakter ve tahmini okuma süresini hesaplar.', params: 'metin', example: `${BASE_URL}/kelime-say?metin=Merhaba%20dunya%20bu%20bir%20test`, type: 'json' },
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/ters-cevir', yeni: true, description: 'Verilen metni tersine çevirir.', params: 'metin', example: `${BASE_URL}/ters-cevir?metin=Alesta`, type: 'json' },
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/buyuk-kucuk', yeni: true, description: 'Metni büyük, küçük veya başlık düzenine çevirir.', params: 'metin, tip (buyuk/kucuk/baslik)', example: `${BASE_URL}/buyuk-kucuk?metin=alesta%20system&tip=baslik`, type: 'json' },
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/json-dogrula', yeni: true, description: 'Gönderilen JSON metninin geçerli olup olmadığını kontrol eder.', params: 'veri', example: `${BASE_URL}/json-dogrula?veri=%7B%22ok%22%3Atrue%7D`, type: 'json' },
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/timestamp', yeni: true, description: 'Unix timestamp ile okunabilir tarih arasında dönüşüm yapar.', params: 'deger (opsiyonel)', example: `${BASE_URL}/timestamp`, type: 'json' },
    { kategori: 'Geliştirici & Araçlar', method: 'GET', path: '/ip-bilgi', yeni: true, description: 'İstek atan istemcinin IP ve tarayıcı bilgilerini döndürür.', params: 'Yok', example: `${BASE_URL}/ip-bilgi`, type: 'json' },

    // Matematik & Hesaplama (8)
    { kategori: 'Matematik & Hesaplama', method: 'GET', path: '/kdv', yeni: true, description: 'KDV dahil veya hariç tutar hesaplaması yapar.', params: 'tutar, oran (varsayılan 20), dahil (true/false)', example: `${BASE_URL}/kdv?tutar=1000&oran=20`, type: 'json' },
    { kategori: 'Matematik & Hesaplama', method: 'GET', path: '/yuzde', yeni: true, description: 'Bir sayının belirli bir yüzdesini hesaplar.', params: 'sayi, oran', example: `${BASE_URL}/yuzde?sayi=500&oran=18`, type: 'json' },
    { kategori: 'Matematik & Hesaplama', method: 'GET', path: '/vki', yeni: true, description: 'Boy ve kiloya göre Vücut Kitle İndeksi (VKİ) hesaplar.', params: 'kilo (kg), boy (cm)', example: `${BASE_URL}/vki?kilo=75&boy=180`, type: 'json' },
    { kategori: 'Matematik & Hesaplama', method: 'GET', path: '/indirim', yeni: true, description: 'İndirim oranı uygulayarak yeni fiyatı ve kazancı hesaplar.', params: 'fiyat, oran', example: `${BASE_URL}/indirim?fiyat=1200&oran=25`, type: 'json' },
    { kategori: 'Matematik & Hesaplama', method: 'GET', path: '/yas', yeni: true, description: 'Doğum tarihine göre tam yaşı ve sonraki doğum gününe kalan günü hesaplar.', params: 'tarih (YYYY-AA-GG)', example: `${BASE_URL}/yas?tarih=2000-05-15`, type: 'json' },
    { kategori: 'Matematik & Hesaplama', method: 'GET', path: '/asal', yeni: true, description: 'Sayının asal olup olmadığını kontrol eder.', params: 'sayi', example: `${BASE_URL}/asal?sayi=97`, type: 'json' },
    { kategori: 'Matematik & Hesaplama', method: 'GET', path: '/faktoriyel', yeni: true, description: 'Verilen sayının faktöriyelini hesaplar.', params: 'sayi (0-170)', example: `${BASE_URL}/faktoriyel?sayi=10`, type: 'json' },
    { kategori: 'Matematik & Hesaplama', method: 'GET', path: '/birim-cevir', yeni: true, description: 'Uzunluk, ağırlık ve sıcaklık birimleri arasında dönüşüm yapar.', params: 'deger, kaynak, hedef (km/mil/kg/lb/c/f)', example: `${BASE_URL}/birim-cevir?deger=100&kaynak=km&hedef=mil`, type: 'json' },

    // Türkiye & Yaşam (8)
    { kategori: 'Türkiye & Yaşam', method: 'GET', path: '/plaka', yeni: true, description: 'Plaka kodundan veya il adından Türkiye il bilgilerini getirir.', params: 'kod veya sehir', example: `${BASE_URL}/plaka?kod=34`, type: 'json' },
    { kategori: 'Türkiye & Yaşam', method: 'GET', path: '/telefon-kodu', yeni: true, description: 'Türkiye illerinin sabit telefon alan kodlarını döndürür.', params: 'sehir veya kod', example: `${BASE_URL}/telefon-kodu?sehir=Ankara`, type: 'json' },
    { kategori: 'Türkiye & Yaşam', method: 'GET', path: '/resmi-tatiller', yeni: true, description: 'Türkiye resmi tatil günlerini listeler.', params: 'Yok', example: `${BASE_URL}/resmi-tatiller`, type: 'json' },
    { kategori: 'Türkiye & Yaşam', method: 'GET', path: '/isim-anlam', yeni: true, description: 'Türkçe isimlerin anlamlarını döndürür.', params: 'isim', example: `${BASE_URL}/isim-anlam?isim=Alesta`, type: 'json' },
    { kategori: 'Türkiye & Yaşam', method: 'GET', path: '/atasozu-ara', yeni: true, description: 'Verilen kelimeyi içeren Türkçe atasözünü bulur.', params: 'kelime', example: `${BASE_URL}/atasozu-ara?kelime=damlaya`, type: 'json' },
    { kategori: 'Türkiye & Yaşam', method: 'GET', path: '/deyim', yeni: true, description: 'Rastgele Türkçe deyim ve anlamını döndürür.', params: 'Yok', example: `${BASE_URL}/deyim`, type: 'json' },
    { kategori: 'Türkiye & Yaşam', method: 'GET', path: '/gunun-menusu', yeni: true, description: 'Günün çorba, ana yemek ve tatlı önerisini verir.', params: 'Yok', example: `${BASE_URL}/gunun-menusu`, type: 'json' },
    { kategori: 'Türkiye & Yaşam', method: 'GET', path: '/tarihte-bugun', yeni: true, description: 'Bugünkü tarihe özel tarihi bilgi döndürür.', params: 'Yok', example: `${BASE_URL}/tarihte-bugun`, type: 'json' },

    // Discord & Sosyal (7)
    { kategori: 'Discord & Sosyal', method: 'GET', path: '/discord-snowflake', yeni: true, description: 'Discord ID (Snowflake) değerinden hesap/sunucu oluşturulma tarihini çözer.', params: 'id', example: `${BASE_URL}/discord-snowflake?id=175928847299117063`, type: 'json' },
    { kategori: 'Discord & Sosyal', method: 'GET', path: '/discord-renk', yeni: true, description: 'Discord Embed mesajları için hazır HEX ve Decimal renk kodları üretir.', params: 'renk (opsiyonel hex)', example: `${BASE_URL}/discord-renk`, type: 'json' },
    { kategori: 'Discord & Sosyal', method: 'GET', path: '/ping-test', yeni: true, description: 'API sunucusunun anlık yanıt süresini ve durumunu ölçer.', params: 'Yok', example: `${BASE_URL}/ping-test`, type: 'json' },
    { kategori: 'Discord & Sosyal', method: 'GET', path: '/sunucu-durum', yeni: true, description: 'API sunucusunun uptime ve bellek kullanım istatistiklerini verir.', params: 'Yok', example: `${BASE_URL}/sunucu-durum`, type: 'json' },
    { kategori: 'Discord & Sosyal', method: 'GET', path: '/rastgele-kullanici', yeni: true, description: 'Bot ve uygulama testleri için rastgele Türkçe kullanıcı profili üretir.', params: 'Yok', example: `${BASE_URL}/rastgele-kullanici`, type: 'json' },
    { kategori: 'Discord & Sosyal', method: 'GET', path: '/sahte-kart', yeni: true, description: 'Yazılım testleri için Luhn algoritmasına uygun geçici test kart numarası üretir.', params: 'Yok', example: `${BASE_URL}/sahte-kart`, type: 'json' },
    { kategori: 'Discord & Sosyal', method: 'GET', path: '/emoji', yeni: true, description: 'Discord ve sosyal medya için kategorili emoji seti döndürür.', params: 'kategori (kalp/oyun/hayvan)', example: `${BASE_URL}/emoji?kategori=oyun`, type: 'json' }
  ];
}

export function registerExtraApis(registerRoute) {
  registerRoute('/zar', (req, res) => {
    const yuz = Math.min(Math.max(parseInt(req.query.yuz, 10) || 6, 2), 1000);
    const adet = Math.min(Math.max(parseInt(req.query.adet, 10) || 1, 1), 20);
    const sonuclar = Array.from({ length: adet }, () => Math.floor(Math.random() * yuz) + 1);
    res.json({ ok: true, yuz, adet, sonuclar, toplam: sonuclar.reduce((a, b) => a + b, 0) });
  });

  registerRoute('/yazi-tura', (req, res) => {
    const adet = Math.min(Math.max(parseInt(req.query.adet, 10) || 1, 1), 20);
    const sonuclar = Array.from({ length: adet }, () => (Math.random() < 0.5 ? 'Yazı' : 'Tura'));
    res.json({ ok: true, adet, sonuclar });
  });

  registerRoute('/secim', (req, res) => {
    const raw = String(req.query.secenekler || '');
    const list = raw.split(',').map((s) => s.trim()).filter(Boolean);
    if (list.length < 2) return res.status(400).json({ ok: false, error: 'En az 2 seçenek girin (?secenekler=A,B)' });
    res.json({ ok: true, secenekler: list, secilen: pick(list) });
  });

  registerRoute('/tas-kagit-makas', (req, res) => {
    const secim = norm(req.query.secim);
    const gecerli = ['tas', 'kagit', 'makas'];
    if (!gecerli.includes(secim)) return res.status(400).json({ ok: false, error: 'Geçerli seçim: tas, kagit veya makas' });
    const bot = pick(gecerli);
    let sonuc = 'Berabere';
    if ((secim === 'tas' && bot === 'makas') || (secim === 'kagit' && bot === 'tas') || (secim === 'makas' && bot === 'kagit')) sonuc = 'Kazandın';
    else if (secim !== bot) sonuc = 'Kaybettin';
    res.json({ ok: true, oyuncu: secim, bot, sonuc });
  });

  registerRoute('/ask-olcer', (req, res) => {
    const i1 = String(req.query.isim1 || '').trim();
    const i2 = String(req.query.isim2 || '').trim();
    if (!i1 || !i2) return res.status(400).json({ ok: false, error: 'isim1 ve isim2 parametreleri zorunludur.' });
    const hash = crypto.createHash('md5').update([norm(i1), norm(i2)].sort().join(':')).digest();
    const yuzde = (hash[0] % 101);
    const yorum = yuzde >= 80 ? 'Mükemmel uyum!' : yuzde >= 50 ? 'Güzel bir uyum var.' : 'Biraz çaba gerekebilir.';
    res.json({ ok: true, isim1: i1, isim2: i2, yuzde, yorum });
  });

  registerRoute('/espri', (_req, res) => res.json({ ok: true, espri: pick(ESPRILER) }));
  registerRoute('/bilmece', (_req, res) => res.json({ ok: true, ...pick(BILMECELER) }));
  registerRoute('/ilginc-bilgi', (_req, res) => res.json({ ok: true, bilgi: pick(ILGINC_BILGILER) }));
  registerRoute('/motivasyon', (_req, res) => res.json({ ok: true, soz: pick(MOTIVASYON) }));

  registerRoute('/burc-uyum', (req, res) => {
    const b1 = norm(req.query.burc1);
    const b2 = norm(req.query.burc2);
    if (!b1 || !b2) return res.status(400).json({ ok: false, error: 'burc1 ve burc2 parametreleri zorunludur.' });
    const h = crypto.createHash('md5').update([b1, b2].sort().join('-')).digest();
    const puan = 40 + (h[0] % 61);
    res.json({ ok: true, burc1: req.query.burc1, burc2: req.query.burc2, uyum_puani: puan, durum: puan >= 75 ? 'Yüksek Uyum' : 'Orta Uyum' });
  });

  registerRoute('/sifre', (req, res) => {
    const uzunluk = Math.min(Math.max(parseInt(req.query.uzunluk, 10) || 16, 6), 64);
    const ozel = req.query.ozel !== 'false';
    const rakam = req.query.rakam !== 'false';
    let chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (rakam) chars += '0123456789';
    if (ozel) chars += '!@#$%^&*()-_=+';
    let sifre = '';
    for (let i = 0; i < uzunluk; i++) sifre += chars[crypto.randomInt(chars.length)];
    res.json({ ok: true, uzunluk, sifre });
  });

  registerRoute('/uuid', (req, res) => {
    const adet = Math.min(Math.max(parseInt(req.query.adet, 10) || 1, 1), 20);
    const uuids = Array.from({ length: adet }, () => crypto.randomUUID());
    res.json({ ok: true, adet, uuids, uuid: uuids[0] });
  });

  registerRoute('/hash', (req, res) => {
    const metin = String(req.query.metin || '');
    const algo = norm(req.query.algoritma || 'sha256');
    if (!metin) return res.status(400).json({ ok: false, error: 'metin parametresi zorunludur.' });
    if (!['md5', 'sha1', 'sha256', 'sha512'].includes(algo)) return res.status(400).json({ ok: false, error: 'Desteklenen algoritmalar: md5, sha1, sha256, sha512' });
    res.json({ ok: true, algoritma: algo, sonuc: crypto.createHash(algo).update(metin).digest('hex') });
  });

  registerRoute('/base64', (req, res) => {
    const metin = String(req.query.metin || '');
    const islem = norm(req.query.islem || 'encode');
    if (!metin) return res.status(400).json({ ok: false, error: 'metin parametresi zorunludur.' });
    const sonuc = islem === 'decode' ? Buffer.from(metin, 'base64').toString('utf8') : Buffer.from(metin, 'utf8').toString('base64');
    res.json({ ok: true, islem, sonuc });
  });

  registerRoute('/renk', (req, res) => {
    let hex = String(req.query.hex || '').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(hex)) hex = crypto.randomBytes(3).toString('hex');
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    res.json({ ok: true, hex: `#${hex.toUpperCase()}`, rgb: `rgb(${r}, ${g}, ${b})`, r, g, b, decimal: parseInt(hex, 16) });
  });

  registerRoute('/slug', (req, res) => {
    const metin = String(req.query.metin || '');
    if (!metin) return res.status(400).json({ ok: false, error: 'metin parametresi zorunludur.' });
    const slug = norm(metin).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    res.json({ ok: true, orijinal: metin, slug });
  });

  registerRoute('/kelime-say', (req, res) => {
    const metin = String(req.query.metin || '').trim();
    if (!metin) return res.status(400).json({ ok: false, error: 'metin parametresi zorunludur.' });
    const kelimeler = metin.split(/\s+/).filter(Boolean).length;
    res.json({ ok: true, kelime: kelimeler, karakter: metin.length, bosluksuz: metin.replace(/\s/g, '').length, okuma_suresi_sn: Math.max(1, Math.ceil(kelimeler / 3)) });
  });

  registerRoute('/ters-cevir', (req, res) => {
    const metin = String(req.query.metin || '');
    if (!metin) return res.status(400).json({ ok: false, error: 'metin parametresi zorunludur.' });
    res.json({ ok: true, sonuc: [...metin].reverse().join('') });
  });

  registerRoute('/buyuk-kucuk', (req, res) => {
    const metin = String(req.query.metin || '');
    const tip = norm(req.query.tip || 'buyuk');
    if (!metin) return res.status(400).json({ ok: false, error: 'metin parametresi zorunludur.' });
    let sonuc = metin.toLocaleUpperCase('tr-TR');
    if (tip === 'kucuk') sonuc = metin.toLocaleLowerCase('tr-TR');
    else if (tip === 'baslik') sonuc = metin.split(' ').map((w) => w ? w[0].toLocaleUpperCase('tr-TR') + w.slice(1).toLocaleLowerCase('tr-TR') : '').join(' ');
    res.json({ ok: true, tip, sonuc });
  });

  registerRoute('/json-dogrula', (req, res) => {
    const veri = String(req.query.veri || '');
    if (!veri) return res.status(400).json({ ok: false, error: 'veri parametresi zorunludur.' });
    try {
      const parsed = JSON.parse(veri);
      res.json({ ok: true, gecerli: true, tip: Array.isArray(parsed) ? 'array' : typeof parsed });
    } catch (e) {
      res.json({ ok: true, gecerli: false, hata: e.message });
    }
  });

  registerRoute('/timestamp', (req, res) => {
    const d = req.query.deger ? Number(req.query.deger) : Math.floor(Date.now() / 1000);
    if (Number.isNaN(d)) return res.status(400).json({ ok: false, error: 'Geçerli bir timestamp girin.' });
    const ms = d > 1e12 ? d : d * 1000;
    res.json({ ok: true, unix: Math.floor(ms / 1000), iso: new Date(ms).toISOString(), tr: new Date(ms).toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' }) });
  });

  registerRoute('/ip-bilgi', (req, res) => {
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket.remoteAddress || 'bilinmiyor';
    res.json({ ok: true, ip, user_agent: req.headers['user-agent'] || '' });
  });

  registerRoute('/kdv', (req, res) => {
    const tutar = parseFloat(req.query.tutar);
    const oran = parseFloat(req.query.oran ?? 20);
    const dahil = req.query.dahil === 'true';
    if (Number.isNaN(tutar)) return res.status(400).json({ ok: false, error: 'tutar parametresi zorunludur.' });
    const net = dahil ? tutar / (1 + oran / 100) : tutar;
    const kdv = net * (oran / 100);
    res.json({ ok: true, oran, net: +net.toFixed(2), kdv: +kdv.toFixed(2), toplam: +(net + kdv).toFixed(2) });
  });

  registerRoute('/yuzde', (req, res) => {
    const sayi = parseFloat(req.query.sayi);
    const oran = parseFloat(req.query.oran);
    if (Number.isNaN(sayi) || Number.isNaN(oran)) return res.status(400).json({ ok: false, error: 'sayi ve oran zorunludur.' });
    res.json({ ok: true, sayi, oran, sonuc: +((sayi * oran) / 100).toFixed(4) });
  });

  registerRoute('/vki', (req, res) => {
    const kilo = parseFloat(req.query.kilo);
    const boy = parseFloat(req.query.boy);
    if (Number.isNaN(kilo) || Number.isNaN(boy) || boy <= 0) return res.status(400).json({ ok: false, error: 'Geçerli kilo (kg) ve boy (cm) girin.' });
    const vki = +(kilo / Math.pow(boy / 100, 2)).toFixed(2);
    const durum = vki < 18.5 ? 'Zayıf' : vki < 25 ? 'Normal' : vki < 30 ? 'Fazla Kilolu' : 'Obez';
    res.json({ ok: true, kilo, boy, vki, durum });
  });

  registerRoute('/indirim', (req, res) => {
    const fiyat = parseFloat(req.query.fiyat);
    const oran = parseFloat(req.query.oran);
    if (Number.isNaN(fiyat) || Number.isNaN(oran)) return res.status(400).json({ ok: false, error: 'fiyat ve oran zorunludur.' });
    const indirim = +(fiyat * (oran / 100)).toFixed(2);
    res.json({ ok: true, eski_fiyat: fiyat, oran, indirim_tutari: indirim, yeni_fiyat: +(fiyat - indirim).toFixed(2) });
  });

  registerRoute('/yas', (req, res) => {
    const dt = new Date(String(req.query.tarih || ''));
    if (Number.isNaN(dt.getTime())) return res.status(400).json({ ok: false, error: 'Geçerli tarih girin (YYYY-AA-GG).' });
    const bugun = new Date();
    let yas = bugun.getFullYear() - dt.getFullYear();
    const m = bugun.getMonth() - dt.getMonth();
    if (m < 0 || (m === 0 && bugun.getDate() < dt.getDate())) yas--;
    res.json({ ok: true, dogum_tarihi: req.query.tarih, yas });
  });

  registerRoute('/asal', (req, res) => {
    const n = parseInt(req.query.sayi, 10);
    if (Number.isNaN(n)) return res.status(400).json({ ok: false, error: 'sayi parametresi zorunludur.' });
    let asal = n > 1;
    for (let i = 2; i * i <= n; i++) if (n % i === 0) { asal = false; break; }
    res.json({ ok: true, sayi: n, asal });
  });

  registerRoute('/faktoriyel', (req, res) => {
    const n = parseInt(req.query.sayi, 10);
    if (Number.isNaN(n) || n < 0 || n > 170) return res.status(400).json({ ok: false, error: '0 ile 170 arasında bir sayi girin.' });
    let f = 1;
    for (let i = 2; i <= n; i++) f *= i;
    res.json({ ok: true, sayi: n, sonuc: f });
  });

  registerRoute('/birim-cevir', (req, res) => {
    const d = parseFloat(req.query.deger);
    const k = norm(req.query.kaynak);
    const h = norm(req.query.hedef);
    if (Number.isNaN(d)) return res.status(400).json({ ok: false, error: 'deger parametresi zorunludur.' });
    let sonuc = null;
    if (k === 'km' && h === 'mil') sonuc = d * 0.621371;
    else if (k === 'mil' && h === 'km') sonuc = d / 0.621371;
    else if (k === 'kg' && h === 'lb') sonuc = d * 2.20462;
    else if (k === 'lb' && h === 'kg') sonuc = d / 2.20462;
    else if (k === 'c' && h === 'f') sonuc = (d * 9) / 5 + 32;
    else if (k === 'f' && h === 'c') sonuc = ((d - 32) * 5) / 9;
    if (sonuc === null) return res.status(400).json({ ok: false, error: 'Desteklenen dönüşümler: km<->mil, kg<->lb, c<->f' });
    res.json({ ok: true, deger: d, kaynak: k, hedef: h, sonuc: +sonuc.toFixed(4) });
  });

  registerRoute('/plaka', (req, res) => {
    const kod = parseInt(req.query.kod, 10);
    const sehir = norm(req.query.sehir);
    if (kod && PLAKALAR[kod]) return res.json({ ok: true, plaka: kod, ...PLAKALAR[kod] });
    if (sehir) {
      const found = Object.entries(PLAKALAR).find(([, v]) => norm(v.il) === sehir);
      if (found) return res.json({ ok: true, plaka: Number(found[0]), ...found[1] });
    }
    res.status(404).json({ ok: false, error: 'İl veya plaka kodu bulunamadı.' });
  });

  registerRoute('/telefon-kodu', (req, res) => {
    const sehir = norm(req.query.sehir);
    const kod = String(req.query.kod || '').trim();
    const found = Object.entries(PLAKALAR).find(([k, v]) => (sehir && norm(v.il) === sehir) || (kod && (v.alan.includes(kod) || k === kod)));
    if (!found) return res.status(404).json({ ok: false, error: 'Şehir veya alan kodu bulunamadı.' });
    res.json({ ok: true, plaka: Number(found[0]), ...found[1] });
  });

  registerRoute('/resmi-tatiller', (_req, res) => {
    res.json({
      ok: true,
      tatiller: [
        { tarih: '1 Ocak', ad: 'Yılbaşı' },
        { tarih: '23 Nisan', ad: 'Ulusal Egemenlik ve Çocuk Bayramı' },
        { tarih: '1 Mayıs', ad: 'Emek ve Dayanışma Günü' },
        { tarih: '19 Mayıs', ad: 'Atatürk’ü Anma, Gençlik ve Spor Bayramı' },
        { tarih: '15 Temmuz', ad: 'Demokrasi ve Milli Birlik Günü' },
        { tarih: '30 Ağustos', ad: 'Zafer Bayramı' },
        { tarih: '29 Ekim', ad: 'Cumhuriyet Bayramı' }
      ]
    });
  });

  registerRoute('/isim-anlam', (req, res) => {
    const isim = norm(req.query.isim);
    if (!isim) return res.status(400).json({ ok: false, error: 'isim parametresi zorunludur.' });
    res.json({ ok: true, isim: req.query.isim, anlam: ISIMLER[isim] || 'Özgün, güçlü ve anlamlı bir isim.' });
  });

  registerRoute('/atasozu-ara', (req, res) => {
    const k = norm(req.query.kelime);
    const liste = ['Damlaya damlaya göl olur.', 'Sakla samanı gelir zamanı.', 'Ağaç yaşken eğilir.', 'Bir elin nesi var, iki elin sesi var.', 'Emek olmadan yemek olmaz.'];
    const eslesen = k ? liste.filter((s) => norm(s).includes(k)) : liste;
    res.json({ ok: true, sonuc: eslesen.length ? eslesen : [pick(liste)] });
  });

  registerRoute('/deyim', (_req, res) => res.json({ ok: true, ...pick(DEYIMLER) }));

  registerRoute('/gunun-menusu', (_req, res) => {
    res.json({
      ok: true,
      corba: pick(['Mercimek Çorbası', 'Ezogelin Çorbası', 'Domates Çorbası', 'Yayla Çorbası']),
      ana_yemek: pick(['Karnıyarık & Pilav', 'Izgara Tavuk', 'Etli Nohut', 'İskender Kebap']),
      tatli: pick(['Sütlaç', 'Baklava', 'Kazandibi', 'Künefe'])
    });
  });

  registerRoute('/tarihte-bugun', (_req, res) => {
    const bugun = new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', timeZone: 'Europe/Istanbul' });
    res.json({ ok: true, tarih: bugun, olay: 'Tarih boyunca bilim, kültür ve teknolojide önemli dönüm noktalarının yaşandığı gün.' });
  });

  registerRoute('/discord-snowflake', (req, res) => {
    const id = String(req.query.id || '').trim();
    if (!/^\d{17,20}$/.test(id)) return res.status(400).json({ ok: false, error: 'Geçerli bir Discord ID (17-20 haneli) girin.' });
    const ms = Number((BigInt(id) >> 22n) + 1420070400000n);
    res.json({ ok: true, id, olusturulma_iso: new Date(ms).toISOString(), olusturulma_tr: new Date(ms).toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul' }) });
  });

  registerRoute('/discord-renk', (req, res) => {
    let hex = String(req.query.renk || '').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(hex)) hex = crypto.randomBytes(3).toString('hex');
    res.json({ ok: true, hex: `#${hex.toUpperCase()}`, decimal: parseInt(hex, 16) });
  });

  registerRoute('/ping-test', (_req, res) => {
    res.json({ ok: true, mesaj: 'Pong!', uptime_sn: Math.floor(process.uptime()), zaman: new Date().toISOString() });
  });

  registerRoute('/sunucu-durum', (_req, res) => {
    const mem = process.memoryUsage();
    res.json({
      ok: true,
      durum: 'online',
      uptime_sn: Math.floor(process.uptime()),
      ram_mb: +(mem.rss / 1024 / 1024).toFixed(2),
      node: process.version
    });
  });

  registerRoute('/rastgele-kullanici', (_req, res) => {
    const ad = pick(['Ahmet', 'Mehmet', 'Ayşe', 'Zeynep', 'Can', 'Elif', 'Burak', 'Deniz']);
    const soyad = pick(['Yılmaz', 'Kaya', 'Demir', 'Şahin', 'Çelik', 'Öztürk']);
    res.json({ ok: true, ad_soyad: `${ad} ${soyad}`, kullanici_adi: `${norm(ad)}.${norm(soyad)}${crypto.randomInt(10, 99)}`, eposta: `${norm(ad)}.${norm(soyad)}@alesta.test` });
  });

  registerRoute('/sahte-kart', (_req, res) => {
    let num = '4' + Array.from({ length: 14 }, () => crypto.randomInt(10)).join('');
    let sum = 0;
    for (let i = 0; i < num.length; i++) {
      let d = parseInt(num[num.length - 1 - i], 10);
      if (i % 2 === 0) { d *= 2; if (d > 9) d -= 9; }
      sum += d;
    }
    const check = (10 - (sum % 10)) % 10;
    res.json({ ok: true, tip: 'VISA (Test)', numara: num + check, son_kullanma: '12/29', cvv: String(crypto.randomInt(100, 999)) });
  });

  registerRoute('/emoji', (req, res) => {
    const kat = norm(req.query.kategori || 'oyun');
    const setler = {
      oyun: ['🎮', '🕹️', '🏆', '⚔️', '🛡️', '🎲'],
      kalp: ['❤️', '🩵', '💜', '🖤', '✨', '🔥'],
      hayvan: ['🦊', '🐺', '🦁', '🐼', '🦅', '🐉']
    };
    res.json({ ok: true, kategori: kat, emojiler: setler[kat] || setler.oyun });
  });
}
