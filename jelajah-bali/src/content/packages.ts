import type { Text } from "@/lib/i18n";
import { photos, type Photo } from "./photos";

export const styles = [
  { slug: "culture", name: { en: "Culture", id: "Budaya" } },
  { slug: "adventure", name: { en: "Adventure", id: "Petualangan" } },
  { slug: "sea", name: { en: "Beach and sea", id: "Pantai dan laut" } },
  { slug: "family", name: { en: "Family", id: "Keluarga" } },
] as const satisfies { slug: string; name: Text }[];

export type Style = (typeof styles)[number]["slug"];

export type Package = {
  slug: string;
  title: Text;
  /** First one is the main destination. */
  destinations: string[];
  days: number;
  nights: number;
  price: number;
  styles: Style[];
  text: Text;
  highlights: Text[];
  included: Text[];
  photo: Photo;
  alt: Text;
  popular?: boolean;
};

const inc = {
  guide: { en: "Local guide, English or Indonesian", id: "Pemandu lokal, bahasa Indonesia atau Inggris" },
  car: { en: "Private car and driver", id: "Mobil pribadi dan sopir" },
  pickup: { en: "Hotel pick-up", id: "Jemput di hotel" },
  breakfast: { en: "Daily breakfast", id: "Sarapan setiap hari" },
  tickets: { en: "All entrance fees", id: "Semua tiket masuk" },
  stay: { en: "Boutique hotel, twin share", id: "Hotel butik, sekamar berdua" },
  boat: { en: "Return fast boat", id: "Kapal cepat pulang pergi" },
  gear: { en: "Equipment", id: "Perlengkapan" },
  lunch: { en: "Lunch at a warung we like", id: "Makan siang di warung pilihan kami" },
} satisfies Record<string, Text>;

export const packages: Package[] = [
  {
    slug: "penida-overnight",
    title: { en: "Penida, the long way", id: "Penida, tanpa buru-buru" },
    destinations: ["nusa-penida"],
    days: 3,
    nights: 2,
    price: 4_250_000,
    styles: ["sea", "adventure"],
    text: { en: "Stay when the day boats leave. Two mornings on the water, one empty viewpoint at dawn.", id: "Tetap tinggal saat kapal harian pulang. Dua pagi di laut, satu titik pandang sepi saat fajar." },
    highlights: [
      { en: "Kelingking at sunrise", id: "Kelingking saat matahari terbit" },
      { en: "Snorkel with mantas at Manta Bay", id: "Snorkeling bersama pari manta di Manta Bay" },
      { en: "Broken Beach and Angel's Billabong", id: "Broken Beach dan Angel's Billabong" },
    ],
    included: [inc.boat, inc.stay, inc.breakfast, inc.car, inc.gear, inc.guide],
    photo: photos.broken,
    alt: { en: "Rock arch over turquoise water at Broken Beach", id: "Lengkungan batu di atas air biru toska di Broken Beach" },
    popular: true,
  },
  {
    slug: "ubud-unhurried",
    title: { en: "Ubud, unhurried", id: "Ubud, pelan-pelan" },
    destinations: ["ubud"],
    days: 4,
    nights: 3,
    price: 5_600_000,
    styles: ["culture", "family"],
    text: { en: "Terraces before breakfast, a morning with a woodcarver, and dinner in a family compound.", id: "Sawah sebelum sarapan, pagi bersama pengukir kayu, dan makan malam di rumah keluarga Bali." },
    highlights: [
      { en: "Tegallalang before the crowds", id: "Tegallalang sebelum ramai" },
      { en: "Water blessing at Tirta Empul", id: "Melukat di Tirta Empul" },
      { en: "Cook with Ibu Made in her own kitchen", id: "Memasak bersama Ibu Made di dapurnya" },
    ],
    included: [inc.stay, inc.breakfast, inc.car, inc.guide, inc.tickets],
    photo: photos.gate,
    alt: { en: "Carved temple gate in Ubud", id: "Gerbang pura berukir di Ubud" },
    popular: true,
  },
  {
    slug: "batur-sunrise",
    title: { en: "Batur by torchlight", id: "Batur dalam gelap" },
    destinations: ["kintamani"],
    days: 1,
    nights: 0,
    price: 850_000,
    styles: ["adventure"],
    text: { en: "A two-hour climb in the dark, coffee at the summit, hot springs on the way home.", id: "Dua jam mendaki dalam gelap, kopi di puncak, dan pemandian air panas di jalan pulang." },
    highlights: [
      { en: "Sunrise from 1,717 metres", id: "Matahari terbit dari 1.717 meter" },
      { en: "Eggs cooked in volcanic steam", id: "Telur yang dimasak dengan uap gunung api" },
      { en: "Toya Bungkah hot springs", id: "Pemandian air panas Toya Bungkah" },
    ],
    included: [inc.pickup, { en: "Licensed mountain guide", id: "Pemandu gunung berlisensi" }, inc.gear, { en: "Summit breakfast", id: "Sarapan di puncak" }, inc.tickets],
    photo: photos.batur,
    alt: { en: "Volcano above clouds at first light", id: "Gunung api di atas awan saat cahaya pertama" },
    popular: true,
  },
  {
    slug: "uluwatu-sunset",
    title: { en: "Cliffs and Kecak", id: "Tebing dan Kecak" },
    destinations: ["uluwatu"],
    days: 1,
    nights: 0,
    price: 725_000,
    styles: ["culture", "sea"],
    text: { en: "A lazy beach afternoon, the clifftop path, the fire dance, then grilled fish at Jimbaran.", id: "Sore santai di pantai, jalan setapak di tepi tebing, tari api, lalu ikan bakar di Jimbaran." },
    highlights: [
      { en: "Padang Padang beach", id: "Pantai Padang Padang" },
      { en: "Reserved seats for the Kecak", id: "Kursi Kecak sudah dipesan" },
      { en: "Seafood dinner on the sand", id: "Makan malam hasil laut di atas pasir" },
    ],
    included: [inc.pickup, inc.car, inc.tickets, { en: "Dinner at Jimbaran", id: "Makan malam di Jimbaran" }],
    photo: photos.kecak,
    alt: { en: "Kecak dancers in a full amphitheatre at sunset", id: "Penari Kecak di panggung penuh penonton saat senja" },
  },
  {
    slug: "canggu-surf",
    title: { en: "Stand up in Canggu", id: "Belajar berdiri di Canggu" },
    destinations: ["canggu"],
    days: 5,
    nights: 4,
    price: 6_900_000,
    styles: ["sea", "adventure"],
    text: { en: "Four mornings of coaching with surfers from Berawa. If you are not standing by day three, the fourth is free.", id: "Empat pagi latihan bersama peselancar Berawa. Kalau hari ketiga belum bisa berdiri, hari keempat gratis." },
    highlights: [
      { en: "Two surfers per coach", id: "Satu pelatih untuk dua orang" },
      { en: "Video review each afternoon", id: "Ulasan video setiap sore" },
      { en: "A rest day at a waterfall", id: "Hari istirahat di air terjun" },
    ],
    included: [inc.stay, inc.breakfast, inc.gear, { en: "Four coached sessions", id: "Empat sesi latihan" }, { en: "Scooter with helmet", id: "Motor dan helm" }],
    photo: photos.lineup,
    alt: { en: "Surfers waiting on green water, seen from above", id: "Peselancar menunggu ombak di air hijau, dari atas" },
  },
  {
    slug: "waterfalls-north",
    title: { en: "Waterfalls of the north", id: "Air terjun di utara" },
    destinations: ["kintamani", "ubud"],
    days: 2,
    nights: 1,
    price: 2_350_000,
    styles: ["adventure"],
    text: { en: "Slot canyons, a jungle swim and a night on the caldera rim, far from the south coast traffic.", id: "Celah tebing, berenang di hutan, dan semalam di bibir kaldera, jauh dari macet di selatan." },
    highlights: [
      { en: "Swim under Tukad Cepung", id: "Bermain air di Tukad Cepung" },
      { en: "Orange and coffee farm at Kintamani", id: "Kebun jeruk dan kopi di Kintamani" },
      { en: "Ulun Danu temple in morning mist", id: "Pura Ulun Danu dalam kabut pagi" },
    ],
    included: [inc.stay, inc.breakfast, inc.lunch, inc.car, inc.guide, inc.tickets],
    photo: photos.waterfall,
    alt: { en: "Sunlight falling into a cave waterfall", id: "Cahaya matahari masuk ke air terjun dalam gua" },
  },
  {
    slug: "island-family",
    title: { en: "The whole island, with kids", id: "Keliling Bali bersama anak" },
    destinations: ["ubud", "canggu", "nusa-penida", "uluwatu"],
    days: 7,
    nights: 6,
    price: 11_800_000,
    styles: ["family", "culture", "sea"],
    text: { en: "Three bases, short drives and a pool every afternoon. Under-fives travel free.", id: "Tiga tempat menginap, perjalanan pendek, dan kolam renang setiap sore. Anak di bawah lima tahun gratis." },
    highlights: [
      { en: "Kite making in Sanur", id: "Membuat layangan di Sanur" },
      { en: "Calm-water snorkelling at Lembongan", id: "Snorkeling di air tenang Lembongan" },
      { en: "Nobody drives more than ninety minutes", id: "Tidak ada perjalanan lebih dari sembilan puluh menit" },
    ],
    included: [inc.stay, inc.breakfast, inc.car, inc.boat, inc.guide, inc.tickets],
    photo: photos.lake,
    alt: { en: "Lake temple with tiered roofs at dusk", id: "Pura di tepi danau dengan meru saat senja" },
  },
];

export const packageBySlug = (slug?: string | null) => packages.find((p) => p.slug === slug);

export type Filter = { destination: string; style: string; length: string };

/** Used by the search on the home page and the filters on the packages page. */
export const findPackages = ({ destination, style, length }: Filter) =>
  packages.filter(
    (p) =>
      (!destination || p.destinations.includes(destination)) &&
      (!style || (p.styles as string[]).includes(style)) &&
      (!length || (length === "day" ? p.days === 1 : length === "short" ? p.days > 1 && p.days <= 3 : p.days > 3)),
  );

export const lengths = [
  { slug: "day", name: { en: "Day trip", id: "Sehari" } },
  { slug: "short", name: { en: "2 to 3 days", id: "2 sampai 3 hari" } },
  { slug: "long", name: { en: "4 days or more", id: "4 hari atau lebih" } },
] satisfies { slug: string; name: Text }[];
