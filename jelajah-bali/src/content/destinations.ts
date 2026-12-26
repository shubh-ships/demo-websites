import type { Text } from "@/lib/i18n";
import { photos, type Photo } from "./photos";

export type Destination = {
  slug: string;
  name: string;
  line: Text;
  body: Text[];
  facts: { label: Text; value: Text }[];
  /** Longitude and latitude, used to place the pin. */
  at: [number, number];
  cover: Photo;
  coverAlt: Text;
  second: { photo: Photo; alt: Text }[];
};

const L = {
  drive: { en: "From the airport", id: "Dari bandara" },
  best: { en: "Best months", id: "Bulan terbaik" },
  stay: { en: "Give it", id: "Sebaiknya" },
  go: { en: "Don't miss", id: "Jangan lewatkan" },
};

export const destinations: Destination[] = [
  {
    slug: "ubud",
    name: "Ubud",
    at: [115.2625, -8.507],
    line: { en: "Rice, rivers, and a rehearsal behind every gate.", id: "Sawah, sungai, dan latihan tari di balik setiap gerbang." },
    body: [
      {
        en: "Ubud is a town of fourteen villages that grew into each other. The main road is slow and full. Turn off it anywhere and within five minutes you are on a ridge between two rivers with nobody on it.",
        id: "Ubud adalah kumpulan empat belas desa yang tumbuh menyatu. Jalan utamanya padat dan lambat. Belok di mana saja, dan lima menit kemudian Anda sudah berada di punggung bukit di antara dua sungai, tanpa siapa pun.",
      },
      {
        en: "We start before seven, when farmers are in the terraces at Tegallalang and the light is still low. Afternoons are for woodcarvers in Mas, a cooking class, or doing very little beside a pool. At night, follow the sound of gamelan: most banjar rehearse with the doors open.",
        id: "Kami mulai sebelum jam tujuh, saat petani sudah turun ke sawah di Tegallalang dan cahayanya masih rendah. Sore untuk pengukir kayu di Mas, kelas memasak, atau bersantai di tepi kolam. Malam harinya, ikuti suara gamelan: kebanyakan banjar berlatih dengan pintu terbuka.",
      },
    ],
    facts: [
      { label: L.drive, value: { en: "1 hour 30 minutes", id: "1 jam 30 menit" } },
      { label: L.best, value: { en: "April to October", id: "April sampai Oktober" } },
      { label: L.stay, value: { en: "Three nights", id: "Tiga malam" } },
      { label: L.go, value: { en: "Campuhan ridge at 6 am", id: "Bukit Campuhan jam 6 pagi" } },
    ],
    cover: photos.swing,
    coverAlt: { en: "Tegallalang rice terraces with palms and a swing", id: "Sawah berundak Tegallalang dengan pohon palem dan ayunan" },
    second: [
      { photo: photos.palace, alt: { en: "Saraswati temple behind a lotus pond in Ubud", id: "Pura Saraswati di balik kolam teratai di Ubud" } },
      { photo: photos.gate, alt: { en: "Carved stone temple gate in warm light", id: "Gerbang pura batu berukir dalam cahaya hangat" } },
    ],
  },
  {
    slug: "uluwatu",
    name: "Uluwatu",
    at: [115.085, -8.829],
    line: { en: "A temple on the edge, and the best seat for sunset.", id: "Pura di ujung tebing, dan tempat duduk terbaik saat senja." },
    body: [
      {
        en: "The southern tip of Bali is dry limestone, seventy metres straight down to the Indian Ocean. Surfers came here first, for the left-hander under the cave at Suluban. The temple was there about a thousand years before them.",
        id: "Ujung selatan Bali adalah batu kapur kering, tujuh puluh meter tegak lurus ke Samudra Hindia. Peselancar datang lebih dulu, demi ombak kiri di bawah gua Suluban. Puranya sudah berdiri sekitar seribu tahun sebelum mereka.",
      },
      {
        en: "Come at four, not at six. Walk the clifftop path south of the temple while the tour buses are still in traffic, hold on to your sunglasses (the monkeys are professionals), then take your seat for the Kecak. Eighty men, no instruments, and the sun going down behind them.",
        id: "Datanglah jam empat, bukan jam enam. Susuri jalan setapak di selatan pura saat bus wisata masih terjebak macet, pegang kacamata Anda (monyetnya sudah ahli), lalu duduk menonton Kecak. Delapan puluh laki-laki, tanpa alat musik, dengan matahari terbenam di belakang mereka.",
      },
    ],
    facts: [
      { label: L.drive, value: { en: "45 minutes", id: "45 menit" } },
      { label: L.best, value: { en: "May to September", id: "Mei sampai September" } },
      { label: L.stay, value: { en: "Two nights", id: "Dua malam" } },
      { label: L.go, value: { en: "Kecak at 6 pm", id: "Kecak jam 18.00" } },
    ],
    cover: photos.pura,
    coverAlt: { en: "Uluwatu temple on top of a cliff at dusk", id: "Pura Uluwatu di puncak tebing saat senja" },
    second: [
      { photo: photos.bougain, alt: { en: "Bougainvillea above the Uluwatu cliffs and sea", id: "Bunga kertas di atas tebing dan laut Uluwatu" } },
      { photo: photos.kecak, alt: { en: "Kecak performance in a full amphitheatre at sunset", id: "Pertunjukan Kecak di panggung penuh penonton saat senja" } },
    ],
  },
  {
    slug: "nusa-penida",
    name: "Nusa Penida",
    at: [115.54, -8.735],
    line: { en: "Rough roads, clear water, and mantas most mornings.", id: "Jalan kasar, air jernih, dan pari manta hampir setiap pagi." },
    body: [
      {
        en: "Forty minutes by fast boat from Sanur and twenty years behind it. Penida is hot, steep and badly paved, which is exactly why the water is still this clear. Most visitors arrive at ten and leave at three. We stay the night.",
        id: "Empat puluh menit naik kapal cepat dari Sanur, dan dua puluh tahun di belakangnya. Penida panas, curam, dan jalannya jelek, dan justru karena itulah airnya masih sejernih ini. Kebanyakan pengunjung datang jam sepuluh dan pulang jam tiga. Kami menginap.",
      },
      {
        en: "That means Kelingking at sunrise with a handful of people, and the boat to Manta Bay before the wind picks up. The stairs down to Kelingking beach are hard and the current is strong, so we only go with a local guide and only when the sea allows.",
        id: "Artinya: Kelingking saat matahari terbit bersama segelintir orang, dan kapal ke Manta Bay sebelum angin naik. Tangga ke pantai Kelingking berat dan arusnya kuat, jadi kami hanya turun bersama pemandu lokal dan hanya saat laut mengizinkan.",
      },
    ],
    facts: [
      { label: L.drive, value: { en: "30 minutes, then 40 by boat", id: "30 menit, lalu 40 menit naik kapal" } },
      { label: L.best, value: { en: "April to November", id: "April sampai November" } },
      { label: L.stay, value: { en: "Two nights", id: "Dua malam" } },
      { label: L.go, value: { en: "Broken Beach at low tide", id: "Broken Beach saat surut" } },
    ],
    cover: photos.kelingking,
    coverAlt: { en: "Kelingking headland above deep blue sea", id: "Tanjung Kelingking di atas laut biru tua" },
    second: [
      { photo: photos.broken, alt: { en: "Broken Beach, a rock arch over a turquoise pool", id: "Broken Beach, lengkungan batu di atas kolam biru toska" } },
      { photo: photos.manta, alt: { en: "Manta ray gliding through blue water", id: "Pari manta meluncur di air biru" } },
    ],
  },
  {
    slug: "kintamani",
    name: "Kintamani",
    at: [115.36, -8.26],
    line: { en: "Breakfast on a volcano, coffee at the crater rim.", id: "Sarapan di gunung api, kopi di bibir kaldera." },
    body: [
      {
        en: "Bring a jacket. Kintamani sits at fifteen hundred metres on the rim of an old caldera, with Mount Batur smoking quietly in the middle and a lake curled around its foot. It is the Bali nobody packs for.",
        id: "Bawa jaket. Kintamani berada di ketinggian seribu lima ratus meter di bibir kaldera tua, dengan Gunung Batur yang berasap pelan di tengahnya dan danau melingkar di kakinya. Inilah Bali yang tidak pernah disiapkan di koper.",
      },
      {
        en: "The climb starts at four in the morning and takes two hours at a normal pace. You reach the top in the dark, sit down with coffee, and watch the light arrive behind Rinjani on the next island. Afterwards there are hot springs at Toya Bungkah, and orange groves where the coffee grows between the trees.",
        id: "Pendakian mulai jam empat pagi dan butuh dua jam dengan langkah biasa. Anda sampai di puncak saat masih gelap, duduk dengan kopi, dan melihat cahaya muncul di balik Rinjani di pulau sebelah. Setelahnya ada pemandian air panas di Toya Bungkah, dan kebun jeruk dengan kopi yang tumbuh di sela-selanya.",
      },
    ],
    facts: [
      { label: L.drive, value: { en: "2 hours 15 minutes", id: "2 jam 15 menit" } },
      { label: L.best, value: { en: "May to October", id: "Mei sampai Oktober" } },
      { label: L.stay, value: { en: "One night", id: "Satu malam" } },
      { label: L.go, value: { en: "Sunrise from Batur", id: "Matahari terbit dari Batur" } },
    ],
    cover: photos.batur,
    coverAlt: { en: "Volcano summit above a sea of clouds at dawn", id: "Puncak gunung api di atas lautan awan saat fajar" },
    second: [
      { photo: photos.aboveClouds, alt: { en: "View over clouds towards a distant volcano", id: "Pemandangan di atas awan ke arah gunung api di kejauhan" } },
      { photo: photos.aerial, alt: { en: "River and terraces seen from the air", id: "Sungai dan sawah berundak dari udara" } },
    ],
  },
  {
    slug: "canggu",
    name: "Canggu",
    at: [115.13, -8.65],
    line: { en: "Surf before work, warung after, sunset always.", id: "Selancar sebelum kerja, warung sesudahnya, senja setiap hari." },
    body: [
      {
        en: "Canggu was rice fields and three warungs until about 2010. There is a lot more now, and not all of it is pretty. But the beach is still wide and black, the waves still suit beginners and experts on the same morning, and Batu Bolong at six in the evening is still one of the friendliest places on the island.",
        id: "Sampai sekitar 2010, Canggu hanyalah sawah dan tiga warung. Sekarang jauh lebih ramai, dan tidak semuanya indah. Tapi pantainya masih lebar dan hitam, ombaknya masih cocok untuk pemula dan ahli di pagi yang sama, dan Batu Bolong jam enam sore masih salah satu tempat paling ramah di pulau ini.",
      },
      {
        en: "Our surf coaches are from Berawa and have been in this water since they were six. Two lessons is usually enough to stand up. After that, we show you where they eat.",
        id: "Pelatih selancar kami berasal dari Berawa dan sudah bermain di laut ini sejak umur enam tahun. Dua kali latihan biasanya cukup untuk bisa berdiri. Setelah itu, kami tunjukkan tempat makan mereka.",
      },
    ],
    facts: [
      { label: L.drive, value: { en: "1 hour", id: "1 jam" } },
      { label: L.best, value: { en: "All year", id: "Sepanjang tahun" } },
      { label: L.stay, value: { en: "Three nights", id: "Tiga malam" } },
      { label: L.go, value: { en: "Batu Bolong at dusk", id: "Batu Bolong saat senja" } },
    ],
    cover: photos.surfer,
    coverAlt: { en: "Surfer walking along a golden beach at sunset", id: "Peselancar berjalan di pantai keemasan saat senja" },
    second: [
      { photo: photos.beachclub, alt: { en: "People watching a purple sunset from a beachside pool", id: "Orang-orang menikmati senja ungu dari kolam tepi pantai" } },
      { photo: photos.scooters, alt: { en: "Scooters parked on a sunny Canggu street", id: "Deretan motor di jalan Canggu yang cerah" } },
    ],
  },
];

export const destination = (slug?: string | null) => destinations.find((d) => d.slug === slug);
