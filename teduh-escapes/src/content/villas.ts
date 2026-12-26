import type { Text } from "@/lib/i18n";
import { photos, type Photo } from "./photos";

export type Villa = {
  slug: string;
  name: Text;
  line: Text;
  description: Text;
  price: number;
  size: number;
  guests: number;
  bedrooms: number;
  pool: Text;
  amenities: Text[];
  cover: Photo;
  gallery: { photo: Photo; alt: Text }[];
};

export const villas: Villa[] = [
  {
    slug: "garden",
    name: { en: "Garden Villa", id: "Vila Taman" },
    line: { en: "A walled courtyard with a pool you step into from bed.", id: "Halaman berpagar dengan kolam selangkah dari tempat tidur." },
    description: {
      en: "The smallest of our villas and the one couples ask for again. A frangipani tree shades the pool until noon, the bathroom opens to the sky, and nothing overlooks you.",
      id: "Vila terkecil kami, dan yang paling sering dipesan ulang oleh pasangan. Pohon kamboja meneduhi kolam sampai siang, kamar mandinya terbuka ke langit, dan tidak ada yang bisa melihat ke dalam.",
    },
    price: 4_850_000,
    size: 180,
    guests: 2,
    bedrooms: 1,
    pool: { en: "Private pool, 8 m", id: "Kolam pribadi, 8 m" },
    amenities: [
      { en: "Breakfast in the villa", id: "Sarapan di vila" },
      { en: "Outdoor shower", id: "Pancuran luar ruang" },
      { en: "Canopy king bed", id: "Ranjang king berkelambu" },
      { en: "Butler from 7 am to 10 pm", id: "Pelayan pribadi pukul 07.00 sampai 22.00" },
      { en: "Bicycles", id: "Sepeda" },
      { en: "Airport pick-up", id: "Jemput di bandara" },
    ],
    cover: photos.courtyard,
    gallery: [
      { photo: photos.courtyard, alt: { en: "Garden Villa pool and timber pavilion behind a green wall", id: "Kolam Vila Taman dan paviliun kayu di balik dinding hijau" } },
      { photo: photos.gardenBed, alt: { en: "Canopy bed under a high thatched ceiling", id: "Ranjang berkelambu di bawah langit-langit tinggi" } },
      { photo: photos.gardenBath, alt: { en: "Bright bathroom with timber vanity and palms", id: "Kamar mandi terang dengan wastafel kayu dan tanaman palem" } },
    ],
  },
  {
    slug: "forest",
    name: { en: "Forest Villa", id: "Vila Hutan" },
    line: { en: "Dark water, tall trees, and a pool that stays cool all day.", id: "Air gelap, pohon tinggi, dan kolam yang sejuk sepanjang hari." },
    description: {
      en: "Set in the ravine where the estate stays coolest. The bedroom is glass on three sides, so you wake up inside the canopy. The stone bath was carved from a single river boulder.",
      id: "Berada di lembah, bagian paling sejuk di kawasan ini. Kamar tidurnya berdinding kaca di tiga sisi, jadi Anda bangun di tengah rimbun pepohonan. Bak batunya dipahat dari satu bongkah batu kali.",
    },
    price: 6_400_000,
    size: 210,
    guests: 3,
    bedrooms: 1,
    pool: { en: "Private pool, 10 m", id: "Kolam pribadi, 10 m" },
    amenities: [
      { en: "Breakfast in the villa", id: "Sarapan di vila" },
      { en: "Stone soaking bath", id: "Bak rendam batu" },
      { en: "Poolside daybed", id: "Dipan tepi kolam" },
      { en: "Butler from 7 am to 10 pm", id: "Pelayan pribadi pukul 07.00 sampai 22.00" },
      { en: "One spa treatment per stay", id: "Satu perawatan spa per kunjungan" },
      { en: "Airport pick-up", id: "Jemput di bandara" },
    ],
    cover: photos.forestPool,
    gallery: [
      { photo: photos.forestBed, alt: { en: "Timber bedroom with glass walls facing the forest", id: "Kamar kayu berdinding kaca menghadap hutan" } },
      { photo: photos.stoneBath, alt: { en: "Stone bath in an open-air bathroom", id: "Bak batu di kamar mandi terbuka" } },
      { photo: photos.forestPool, alt: { en: "Forest Villa pool beneath red-leaved plants", id: "Kolam Vila Hutan di bawah tanaman berdaun merah" } },
    ],
  },
  {
    slug: "cliff",
    name: { en: "Cliff Villa", id: "Vila Tebing" },
    line: { en: "The whole front wall slides away and the sea comes in.", id: "Seluruh dinding depan bisa digeser, dan laut masuk ke dalam." },
    description: {
      en: "Six villas stand on the ridge, each turned a few degrees so you see ocean and never a neighbour. The covered terrace seats eight for dinner, and staff will light it for you at dusk.",
      id: "Enam vila berdiri di punggung bukit, masing-masing diputar beberapa derajat agar Anda melihat laut, bukan tetangga. Teras beratapnya cukup untuk makan malam delapan orang, dan staf kami menyalakan lampunya saat senja.",
    },
    price: 8_900_000,
    size: 240,
    guests: 3,
    bedrooms: 1,
    pool: { en: "Private pool, 12 m", id: "Kolam pribadi, 12 m" },
    amenities: [
      { en: "Breakfast in the villa", id: "Sarapan di vila" },
      { en: "Ocean-facing terrace", id: "Teras menghadap laut" },
      { en: "Butler, day and night", id: "Pelayan pribadi 24 jam" },
      { en: "Stocked wine cabinet", id: "Lemari anggur terisi" },
      { en: "Sunset canapés", id: "Kudapan senja" },
      { en: "Private airport transfer", id: "Antar jemput bandara pribadi" },
    ],
    cover: photos.cliffLiving,
    gallery: [
      { photo: photos.cliffLiving, alt: { en: "Cliff Villa living room opening onto a palm-lined terrace", id: "Ruang duduk Vila Tebing yang terbuka ke teras berpohon palem" } },
      { photo: photos.cliffBed, alt: { en: "Pale bedroom with polished concrete walls", id: "Kamar tidur berwarna pucat dengan dinding semen halus" } },
      { photo: photos.cliffTerrace, alt: { en: "Covered stone dining terrace facing the garden and sea", id: "Teras makan batu beratap menghadap taman dan laut" } },
    ],
  },
  {
    slug: "family",
    name: { en: "Family House", id: "Rumah Keluarga" },
    line: { en: "Three bedrooms, one long table, and a kitchen that never closes.", id: "Tiga kamar, satu meja panjang, dan dapur yang selalu siap." },
    description: {
      en: "Built like the big house in a Balinese compound, where everyone ends up. Grandparents get the ground floor, children get the loft, and your cook asks each morning what you feel like eating.",
      id: "Dibangun seperti rumah utama di pekarangan Bali, tempat semua orang berkumpul. Kakek dan nenek di lantai bawah, anak-anak di loteng, dan juru masak Anda bertanya setiap pagi ingin makan apa.",
    },
    price: 16_500_000,
    size: 420,
    guests: 6,
    bedrooms: 3,
    pool: { en: "Private pool, 15 m, with a shallow end", id: "Kolam pribadi, 15 m, dengan sisi dangkal" },
    amenities: [
      { en: "Private cook", id: "Juru masak pribadi" },
      { en: "Breakfast and afternoon snacks", id: "Sarapan dan kudapan sore" },
      { en: "Nanny on request", id: "Pengasuh anak sesuai permintaan" },
      { en: "Dining room for ten", id: "Ruang makan untuk sepuluh orang" },
      { en: "Butler, day and night", id: "Pelayan pribadi 24 jam" },
      { en: "Private airport transfer", id: "Antar jemput bandara pribadi" },
    ],
    cover: photos.house,
    gallery: [
      { photo: photos.house, alt: { en: "Family House with a tall thatched roof among palms", id: "Rumah Keluarga beratap alang-alang tinggi di antara pohon palem" } },
      { photo: photos.houseBed, alt: { en: "Bedroom with carved timber ceiling and warm lamps", id: "Kamar tidur dengan langit-langit kayu dan lampu hangat" } },
      { photo: photos.houseDining, alt: { en: "Dining room with glass walls facing the garden", id: "Ruang makan berdinding kaca menghadap taman" } },
    ],
  },
];

export const villaBySlug = (slug?: string | null) => villas.find((v) => v.slug === slug);
