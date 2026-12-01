import type { BlogPostItem } from '@/types';

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'blog-wisata-hits-bandung',
    slug: '5-tempat-wisata-hits-di-bandung-pakai-motor',
    publishedIso: '2026-07-10',
    publishedLabel: { id: '10 Jul 2026', en: 'Jul 10, 2026' },
    readTime: { id: '5 Menit Baca', en: '5 Min Read' },
    category: { id: 'Destinasi', en: 'Destination' },
    author: 'Traverent',
    authorAvatar: '/images/favico.png',
    coverImage: '/images/blog-1.webp',
    title: {
      id: '5 Tempat Wisata Hits di Bandung yang Asyik Dikunjungi Pakai Motor',
      en: '5 Popular Tourist Spots in Bandung Best Visited by Motorbike',
    },
    excerpt: {
      id: 'Menjelajahi keindahan Bandung mulai dari pegunungan berawan hingga kawah eksotis terasa jauh lebih praktis dan seru menggunakan sepeda motor.',
      en: 'Exploring the beauty of Bandung from misty mountain peaks to exotic volcanic craters is far more practical and exciting on a motorbike.',
    },
    keywords: [
      'tempat wisata bandung naik motor',
      'wisata hits bandung',
      'sewa motor ke lembang',
      'sewa motor ke kawah putih ciwidey',
      'keliling bandung naik motor',
    ],
    content: {
      id: [
        {
          id: 'b1-id-intro',
          heading: 'Pendahuluan',
          paragraphs: [
            {
              id: 'b1-id-p1',
              text: 'Menjelajahi keindahan Bandung mulai dari pegunungan berawan hingga kawah eksotis terasa jauh lebih praktis dan seru jika diakses dengan menggunakan sepeda motor.',
            },
            {
              id: 'b1-id-p2',
              text: 'Bandung selalu menjadi destinasi favorit akhir pekan bagi wisatawan. Namun kemacetan lalu lintas sering kali menjadi kendala utama. Berkendara dengan sepeda motor adalah solusi terbaik untuk melintasi kepadatan jalanan Bandung dan menjangkau berbagai destinasi tersembunyi.',
            },
          ],
        },
        {
          id: 'b1-id-s1',
          subheading: '1. Tebing Keraton Lembang',
          paragraphs: [
            {
              id: 'b1-id-s1-p1',
              text: 'Menawarkan pemandangan hamparan hutan pinus hijau yang berkabut indah di pagi hari. Menuju ke sini menggunakan motor sangat praktis untuk menembus tanjakan Dago Pakar yang padat.',
            },
          ],
          bulletsLabel: 'Hal Penting:',
          bullets: [
            { id: 'b1-id-s1-b1', text: 'Gunakan motor bertransmisi prima karena jalur menanjak di bagian akhir.' },
            { id: 'b1-id-s1-b2', text: 'Bawa jaket tebal karena udara Lembang cukup dingin di pagi hari.' },
            { id: 'b1-id-s1-b3', text: 'Datang sebelum pukul 06.00 WIB untuk pemandangan golden sunrise.' },
          ],
          recommendation: 'Rekomendasi: Pastikan ban motor memiliki kembangan yang baik agar stabil di jalur menanjak.',
        },
        {
          id: 'b1-id-s2',
          subheading: '2. Kawah Putih Ciwidey',
          paragraphs: [
            {
              id: 'b1-id-s2-p1',
              text: 'Danau vulkanik dengan air berwarna putih kehijauan yang eksotis. Mengendarai motor menuju Ciwidey menyuguhkan panorama perkebunan teh yang membentang di sepanjang jalur selatan Bandung.',
            },
          ],
          bulletsLabel: 'Hal Penting:',
          bullets: [
            { id: 'b1-id-s2-b1', text: 'Jarak perjalanan sekitar 2 jam dari kota, gunakan motor yang nyaman.' },
            { id: 'b1-id-s2-b2', text: 'Bawa masker karena aroma belerang terkadang cukup terasa.' },
            { id: 'b1-id-s2-b3', text: 'Parkir motor di area bawah dan gunakan shuttle ontang-anting ke kawah, atau bawa motor ke atas dengan tiket khusus.' },
          ],
          recommendation: 'Rekomendasi: Siapkan jas hujan tebal karena kawasan Ciwidey sering turun hujan mendadak.',
        },
        {
          id: 'b1-id-s3',
          subheading: '3. Orchid Forest Cikole',
          paragraphs: [
            {
              id: 'b1-id-s3-p1',
              text: 'Hutan konservasi anggrek terbesar di Indonesia yang dikelilingi pohon pinus tinggi dengan jembatan gantung berlampu hangat saat sore hari.',
            },
          ],
          bulletsLabel: 'Hal Penting:',
          bullets: [
            { id: 'b1-id-s3-b1', text: 'Parkir motor luas dan aman tepat di depan area tiket masuk.' },
            { id: 'b1-id-s3-b2', text: 'Siapkan pakaian hangat karena berada di kaki Gunung Tangkuban Parahu.' },
          ],
          recommendation: 'Rekomendasi: Gunakan motor matic lincah agar perjalanan di jalur Setiabudi - Lembang terasa ringan.',
        },
        {
          id: 'b1-id-s4',
          subheading: '4. Jalan Braga & Asia Afrika',
          paragraphs: [
            {
              id: 'b1-id-s4-p1',
              text: 'Pusat sejarah kota Bandung dengan arsitektur art-deco kolonial yang dipenuhi kafe klasik dan suasana kota tua.',
            },
          ],
          bulletsLabel: 'Hal Penting:',
          bullets: [
            { id: 'b1-id-s4-b1', text: 'Gunakan motor agar mudah mencari parkir di sekitar Jalan Braga.' },
            { id: 'b1-id-s4-b2', text: 'Sangat direkomendasikan untuk berkeliling pada sore hingga malam hari.' },
          ],
        },
        {
          id: 'b1-id-s5',
          subheading: '5. Farmhouse Lembang',
          paragraphs: [
            {
              id: 'b1-id-s5-p1',
              text: 'Wisata rekreasi keluarga bergaya Eropa dengan peternakan mini, bangunan klasik, dan spot foto tematik.',
            },
          ],
          bullets: [
            { id: 'b1-id-s5-b1', text: 'Datang saat hari biasa (weekdays) untuk menghindari antrean panjang.' },
            { id: 'b1-id-s5-b2', text: 'Tukarkan tiket masuk dengan susu murni Lembang gratis.' },
          ],
          recommendation: 'Rekomendasi: Simpan helm dan jas hujan dengan aman menggunakan gembok atau bagasi motor.',
          ctaLabel: 'Sewa Motor Sekarang via WhatsApp',
        },
      ],
      en: [
        {
          id: 'b1-en-intro',
          heading: 'Introduction',
          paragraphs: [
            {
              id: 'b1-en-p1',
              text: 'Exploring the beauty of Bandung, from misty mountain peaks to exotic volcanic craters, is far more practical and exciting on a motorbike.',
            },
            {
              id: 'b1-en-p2',
              text: 'Bandung is always a favorite weekend getaway for travelers. Riding a motorbike is the smartest way to navigate busy streets and reach scenic hidden gems.',
            },
          ],
        },
        {
          id: 'b1-en-s1',
          subheading: '1. Tebing Keraton Lembang',
          paragraphs: [
            {
              id: 'b1-en-s1-p1',
              text: 'Offers sweeping views of misty pine forests in the morning. Heading here by motorbike makes climbing steep Dago Pakar roads much easier.',
            },
          ],
          bulletsLabel: 'Key Tips:',
          bullets: [
            { id: 'b1-en-s1-b1', text: 'Use a well-maintained motorbike for the steep final stretch.' },
            { id: 'b1-en-s1-b2', text: 'Bring a warm jacket since Lembang mornings are chilly.' },
            { id: 'b1-en-s1-b3', text: 'Arrive before 06:00 AM for the golden sunrise view.' },
          ],
          recommendation: 'Recommendation: Ensure your tires have solid grip for uphill stretches.',
        },
        {
          id: 'b1-en-s2',
          subheading: '2. Kawah Putih Ciwidey',
          paragraphs: [
            {
              id: 'b1-en-s2-p1',
              text: 'An exotic volcanic crater lake with turquoise-white water surrounded by scenic tea plantations in southern Bandung.',
            },
          ],
          bulletsLabel: 'Key Tips:',
          bullets: [
            { id: 'b1-en-s2-b1', text: 'The ride takes around 2 hours from the city center, so pick a comfortable scooter.' },
            { id: 'b1-en-s2-b2', text: 'Carry a mask in case the sulfur breeze gets strong.' },
            { id: 'b1-en-s2-b3', text: 'Park at the lower gate and take the shuttle, or ride up with a special pass.' },
          ],
          recommendation: 'Recommendation: Always pack a raincoat for sudden highland showers.',
        },
        {
          id: 'b1-en-s3',
          subheading: '3. Orchid Forest Cikole',
          paragraphs: [
            {
              id: 'b1-en-s3-p1',
              text: 'Indonesia’s largest orchid conservation forest set among towering pine trees with an illuminated suspension bridge at dusk.',
            },
          ],
          bulletsLabel: 'Key Tips:',
          bullets: [
            { id: 'b1-en-s3-b1', text: 'Spacious motorbike parking is located right near the main entrance.' },
            { id: 'b1-en-s3-b2', text: 'Bring warm layers as Cikole sits at the foot of Mount Tangkuban Parahu.' },
          ],
        },
        {
          id: 'b1-en-s4',
          subheading: '4. Braga Street & Asia Afrika',
          paragraphs: [
            {
              id: 'b1-en-s4-p1',
              text: 'Bandung’s historic heart featuring classic art-deco architecture, heritage cafes, and vibrant evening atmosphere.',
            },
          ],
          bulletsLabel: 'Key Tips:',
          bullets: [
            { id: 'b1-en-s4-b1', text: 'A scooter makes finding parking around Braga effortless.' },
            { id: 'b1-en-s4-b2', text: 'Best enjoyed in the late afternoon and evening.' },
          ],
        },
        {
          id: 'b1-en-s5',
          subheading: '5. Farmhouse Lembang',
          paragraphs: [
            {
              id: 'b1-en-s5-p1',
              text: 'A European-style family park with mini farm attractions, classic cottages, and fresh local milk.',
            },
          ],
          bullets: [
            { id: 'b1-en-s5-b1', text: 'Visit on weekdays to avoid peak weekend crowds.' },
            { id: 'b1-en-s5-b2', text: 'Redeem your ticket for a cup of fresh Lembang milk.' },
          ],
          ctaLabel: 'Book a Motorbike on WhatsApp',
        },
      ],
    },
  },
  {
    id: 'blog-tips-aman-lembang',
    slug: 'tips-aman-berkendara-motor-liburan-lembang',
    publishedIso: '2026-07-08',
    publishedLabel: { id: '8 Jul 2026', en: 'Jul 8, 2026' },
    readTime: { id: '7 Menit Baca', en: '7 Min Read' },
    category: { id: 'Tips', en: 'Tips' },
    author: 'Traverent',
    authorAvatar: '/images/favico.png',
    coverImage: '/images/blog-2.webp',
    title: {
      id: 'Tips Aman Berkendara Motor Saat Liburan di Kawasan Lembang',
      en: 'Safe Motorbike Riding Tips for Your Lembang Holiday',
    },
    excerpt: {
      id: 'Kawasan Lembang menawarkan pemandangan sejuk namun memiliki jalur menanjak dan berkabut yang menuntut persiapan berkendara ekstra.',
      en: 'Lembang offers cool mountain scenery, yet its steep, misty roads call for attentive riding preparation.',
    },
    keywords: [
      'tips naik motor ke lembang',
      'jalur motor lembang bandung',
      'rental motor ke lembang',
      'wisata lembang naik motor',
      'sewa motor matic kuat nanjak bandung',
    ],
    content: {
      id: [
        {
          id: 'b2-id-intro',
          heading: 'Pendahuluan',
          paragraphs: [
            {
              id: 'b2-id-p1',
              text: 'Kawasan Lembang Bandung menawarkan pemandangan indah namun memiliki tantangan jalanan yang menuntut kewaspadaan tinggi bagi para pemotor.',
            },
            {
              id: 'b2-id-p2',
              text: 'Jalur Lembang terkenal dengan kombinasi tanjakan curam, tikungan tajam, serta sistem lalu lintas satu arah (one way) periodik saat liburan. Kesiapan unit kendaraan yang maksimal adalah kunci perjalanan yang aman.',
            },
          ],
        },
        {
          id: 'b2-id-s1',
          subheading: '1. Periksa Kondisi Rem & Ban',
          paragraphs: [
            {
              id: 'b2-id-s1-p1',
              text: 'Jalur menanjak dan turunan tajam seperti daerah Punclut atau Dago Giri akan memaksa rem bekerja lebih keras.',
            },
          ],
          bulletsLabel: 'Hal Penting:',
          bullets: [
            { id: 'b2-id-s1-b1', text: 'Pastikan kampas rem depan dan belakang dalam kondisi prima.' },
            { id: 'b2-id-s1-b2', text: 'Cek tekanan angin ban agar daya cengkeram ke aspal stabil.' },
            { id: 'b2-id-s1-b3', text: 'Hindari menahan tuas rem terus-menerus di turunan panjang agar tidak panas berlebih.' },
          ],
          recommendation: 'Rekomendasi: Lepas gas secara bertahap untuk memanfaatkan engine brake saat melintasi turunan curam.',
        },
        {
          id: 'b2-id-s2',
          subheading: '2. Antisipasi Cuaca & Kabut Lembang',
          paragraphs: [
            {
              id: 'b2-id-s2-p1',
              text: 'Kabut tebal dapat turun sewaktu-waktu pada sore dan malam hari sehingga membatasi jarak pandang.',
            },
          ],
          bulletsLabel: 'Hal Penting:',
          bullets: [
            { id: 'b2-id-s2-b1', text: 'Nyalakan selalu lampu utama motor Anda.' },
            { id: 'b2-id-s2-b2', text: 'Kurangi kecepatan dan jaga jarak aman dengan kendaraan di depan.' },
            { id: 'b2-id-s2-b3', text: 'Selalu bawa jas hujan setelan baju-celana yang disediakan.' },
          ],
          recommendation: 'Rekomendasi: Gunakan helm dengan visor bening agar pandangan tetap jelas.',
        },
        {
          id: 'b2-id-s3',
          subheading: '3. Pahami Jalur Alternatif & One Way',
          paragraphs: [
            {
              id: 'b2-id-s3-p1',
              text: 'Petugas sering memberlakukan rekayasa satu arah (one way) di jalur utama Lembang saat akhir pekan.',
            },
          ],
          bulletsLabel: 'Hal Penting:',
          bullets: [
            { id: 'b2-id-s3-b1', text: 'Kenali jalur alternatif namun tetap waspadai tanjakan curam.' },
            { id: 'b2-id-s3-b2', text: 'Patuhi arahan petugas di setiap simpang utama.' },
          ],
          ctaLabel: 'Tanya Unit Prima ke Lembang via WhatsApp',
        },
      ],
      en: [
        {
          id: 'b2-en-intro',
          heading: 'Introduction',
          paragraphs: [
            {
              id: 'b2-en-p1',
              text: 'The Lembang highlands in Bandung offer refreshing scenery, while winding mountain roads require extra alertness from riders.',
            },
            {
              id: 'b2-en-p2',
              text: 'Routes to Lembang combine steep climbs, sharp turns, and periodic holiday one-way traffic schemes. Starting with a well-serviced scooter keeps your trip safe.',
            },
          ],
        },
        {
          id: 'b2-en-s1',
          subheading: '1. Check Brakes & Tires',
          paragraphs: [
            {
              id: 'b2-en-s1-p1',
              text: 'Steep climbs and descents around Punclut or Dago Giri put extra load on your braking system.',
            },
          ],
          bulletsLabel: 'Key Tips:',
          bullets: [
            { id: 'b2-en-s1-b1', text: 'Confirm front and rear brakes feel crisp before heading uphill.' },
            { id: 'b2-en-s1-b2', text: 'Maintain proper tire pressure for wet mountain asphalt.' },
            { id: 'b2-en-s1-b3', text: 'Pulse your brakes instead of dragging them on long descents.' },
          ],
        },
        {
          id: 'b2-en-s2',
          subheading: '2. Prepare for Rain & Fog',
          paragraphs: [
            {
              id: 'b2-en-s2-p1',
              text: 'Afternoon mist can roll in quickly and reduce visibility along highland roads.',
            },
          ],
          bulletsLabel: 'Key Tips:',
          bullets: [
            { id: 'b2-en-s2-b1', text: 'Keep your headlight on at all times.' },
            { id: 'b2-en-s2-b2', text: 'Slow down and keep extra following distance.' },
            { id: 'b2-en-s2-b3', text: 'Keep the complimentary raincoat handy under the seat.' },
          ],
        },
        {
          id: 'b2-en-s3',
          subheading: '3. Watch One-Way Traffic Schedules',
          paragraphs: [
            {
              id: 'b2-en-s3-p1',
              text: 'Police frequently run temporary one-way traffic flows on weekends to clear bottlenecks.',
            },
          ],
          bullets: [
            { id: 'b2-en-s3-b1', text: 'Check Google Maps live traffic before departing.' },
            { id: 'b2-en-s3-b2', text: 'Follow officer instructions at major intersections.' },
          ],
          ctaLabel: 'Book a Well-Maintained Scooter on WhatsApp',
        },
      ],
    },
  },
  {
    id: 'blog-solo-traveling-motor',
    slug: 'mengapa-rental-motor-praktis-solo-traveling',
    publishedIso: '2026-07-05',
    publishedLabel: { id: '5 Jul 2026', en: 'Jul 5, 2026' },
    readTime: { id: '4 Menit Baca', en: '4 Min Read' },
    category: { id: 'Tips', en: 'Tips' },
    author: 'Traverent',
    authorAvatar: '/images/favico.png',
    coverImage: '/images/blog-3.webp',
    title: {
      id: 'Mengapa Rental Motor Lebih Praktis untuk Solo Traveling?',
      en: 'Why Renting a Motorbike Is More Practical for Solo Traveling',
    },
    excerpt: {
      id: 'Solo traveling di Bandung membutuhkan transportasi yang fleksibel, hemat biaya, dan lincah menembus kemacetan kota wisata.',
      en: 'Solo traveling in Bandung calls for transport that is flexible, budget-friendly, and agile in city traffic.',
    },
    keywords: [
      'solo traveling bandung naik motor',
      'sewa motor backpacker bandung',
      'rental motor murah untuk solo traveler bandung',
      'transportasi hemat di bandung',
    ],
    content: {
      id: [
        {
          id: 'b3-id-intro',
          heading: 'Pendahuluan',
          paragraphs: [
            {
              id: 'b3-id-p1',
              text: 'Solo traveling memberikan kebebasan penuh bagi Anda untuk mengatur jadwal sendiri. Namun biaya transportasi sering membengkak bila terus mengandalkan taksi online dari satu titik ke titik lain.',
            },
          ],
        },
        {
          id: 'b3-id-s1',
          subheading: '1. Fleksibilitas Waktu & Rute Perjalanan',
          paragraphs: [
            {
              id: 'b3-id-s1-p1',
              text: 'Dengan sepeda motor, Anda bebas mengeksplorasi destinasi tanpa khawatir jadwal angkutan umum atau lonjakan tarif jam sibuk.',
            },
          ],
          bullets: [
            { id: 'b3-id-s1-b1', text: 'Bisa berhenti spontan saat menemukan kedai kopi atau spot foto menarik.' },
            { id: 'b3-id-s1-b2', text: 'Mudah menjangkau kuliner legendaris di gang-gang kota Bandung.' },
          ],
        },
        {
          id: 'b3-id-s2',
          subheading: '2. Penghematan Anggaran yang Signifikan',
          paragraphs: [
            {
              id: 'b3-id-s2-p1',
              text: 'Menyewa motor jauh lebih hemat dibanding menyewa mobil atau memesan transportasi online berkali-kali dalam sehari.',
            },
          ],
          bullets: [
            { id: 'b3-id-s2-b1', text: 'Tarif sewa mulai Rp 85.000 per 12 jam sudah termasuk 2 helm dan jas hujan.' },
            { id: 'b3-id-s2-b2', text: 'Konsumsi BBM motor matic modern sangat irit.' },
          ],
        },
        {
          id: 'b3-id-s3',
          subheading: '3. Bebas Macet & Kemudahan Parkir',
          paragraphs: [
            {
              id: 'b3-id-s3-p1',
              text: 'Menggunakan motor memangkas waktu tempuh secara signifikan saat akhir pekan di Bandung dan memudahkan parkir di destinasi populer.',
            },
          ],
          ctaLabel: 'Pesan Motor untuk Solo Trip via WhatsApp',
        },
      ],
      en: [
        {
          id: 'b3-en-intro',
          heading: 'Introduction',
          paragraphs: [
            {
              id: 'b3-en-p1',
              text: 'Solo traveling gives you complete freedom to set your own itinerary, and renting a scooter keeps transport costs predictable all day long.',
            },
          ],
        },
        {
          id: 'b3-en-s1',
          subheading: '1. Total Schedule & Route Flexibility',
          paragraphs: [
            {
              id: 'b3-en-s1-p1',
              text: 'Explore at your own pace without waiting for rides or paying peak-hour surge fares.',
            },
          ],
          bullets: [
            { id: 'b3-en-s1-b1', text: 'Stop spontaneously whenever you spot a cozy cafe or scenic viewpoint.' },
            { id: 'b3-en-s1-b2', text: 'Reach hidden local eateries tucked along narrow Bandung streets.' },
          ],
        },
        {
          id: 'b3-en-s2',
          subheading: '2. Significant Budget Savings',
          paragraphs: [
            {
              id: 'b3-en-s2-p1',
              text: 'A single daily scooter rate costs less than a handful of point-to-point car rides.',
            },
          ],
          bullets: [
            { id: 'b3-en-s2-b1', text: 'Rates start from IDR 85,000 per 12 hours including helmets and raincoats.' },
            { id: 'b3-en-s2-b2', text: 'Modern 110cc - 125cc scooters are very fuel-efficient.' },
          ],
        },
        {
          id: 'b3-en-s3',
          subheading: '3. Beat Traffic & Effortless Parking',
          paragraphs: [
            {
              id: 'b3-en-s3-p1',
              text: 'Breeze past weekend congestion and park right next to your destination without hassle.',
            },
          ],
          ctaLabel: 'Book Your Solo-Trip Scooter on WhatsApp',
        },
      ],
    },
  },
];
