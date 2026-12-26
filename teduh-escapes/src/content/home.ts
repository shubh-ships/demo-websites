
import type { GalleryItem } from "@/components/gallery";
import { photos } from "./photos";

export const home = {
  hero: {
    title: { en: "The quiet side of Bali", id: "Sisi Bali yang tenang" },
    text: {
      en: "Twenty-two private pool villas in the shade of old trees, above the sea at Pecatu.",
      id: "Dua puluh dua vila berkolam pribadi di bawah teduh pohon tua, di atas laut Pecatu.",
    },
    alt: { en: "Thatched villa glowing at dusk behind its private pool", id: "Vila beratap alang-alang yang menyala saat senja di balik kolam pribadinya" },
  },
  intro: {
    word: "teduh",
    meaning: { en: "Indonesian, adjective: shaded; calm, as the sky after rain.", id: "kata sifat: terlindung dari panas; tenang, seperti langit sehabis hujan." },
    text: {
      en: "We built around the trees instead of clearing them. That is why the paths bend, why no two villas match, and why it is three degrees cooler here than on the road outside.",
      id: "Kami membangun mengikuti pohon, bukan menebangnya. Karena itu jalannya berkelok, tidak ada dua vila yang sama, dan udaranya tiga derajat lebih sejuk daripada di jalan raya.",
    },
    text2: {
      en: "Twenty-two villas, sixty-one staff, and one rule: nobody asks you to be anywhere.",
      id: "Dua puluh dua vila, enam puluh satu staf, dan satu aturan: tidak ada yang meminta Anda harus ke mana.",
    },
    alt: { en: "Stone pool terrace looking into tropical forest", id: "Teras kolam batu yang menghadap hutan tropis" },
  },
  villas: {
    title: { en: "Choose your shade", id: "Pilih teduh Anda" },
    all: { en: "Compare all villas", id: "Bandingkan semua vila" },
    view: { en: "See this villa", id: "Lihat vila ini" },
  },
  day: {
    title: { en: "A day, if you want one", id: "Satu hari, kalau Anda mau" },
    all: { en: "All experiences", id: "Semua pengalaman" },
  },
  dining: {
    title: { en: "Fire, salt, and what the boats bring in", id: "Api, garam, dan hasil laut hari ini" },
    text: {
      en: "Three kitchens, one garden. Most of what you eat was grown within an hour of your table or landed at Jimbaran that morning.",
      id: "Tiga dapur, satu kebun. Hampir semua yang Anda makan tumbuh kurang dari satu jam dari meja Anda, atau mendarat di Jimbaran pagi itu.",
    },
    reserve: { en: "Ask for a table", id: "Tanyakan meja" },
    alt1: { en: "Chef finishing a plated course", id: "Chef menyelesaikan hidangan" },
    alt2: { en: "Stone dining terrace shaded by a pergola", id: "Teras makan batu yang diteduhi pergola" },
    venues: [
      { name: "Bara", text: { en: "Wood-fire grill on the cliff. Dinner from 6 pm.", id: "Panggangan kayu bakar di tebing. Makan malam mulai 18.00." } },
      { name: "Pawon", text: { en: "Balinese home cooking, shared plates. All day.", id: "Masakan rumahan Bali untuk disantap bersama. Sepanjang hari." } },
      { name: "Embun", text: { en: "Breakfast, pastry and Kintamani coffee. 6.30 to 11 am.", id: "Sarapan, kue, dan kopi Kintamani. 06.30 sampai 11.00." } },
    ],
  },
  gallery: { title: { en: "Around the estate", id: "Di sekitar kawasan" } },
  quotes: {
    title: { en: "What guests write to us", id: "Kata para tamu" },
    note: { en: "Sample reviews written for this demo.", id: "Contoh ulasan yang ditulis untuk demo ini." },
    show: { en: "Show review by", id: "Tampilkan ulasan" },
    items: [
      { name: "Ratna & Dimas", from: { en: "Jakarta, Forest Villa", id: "Jakarta, Vila Hutan" }, text: { en: "We planned three day trips and cancelled all of them. Nobody made us feel we had wasted anything.", id: "Kami sudah merencanakan tiga perjalanan dan membatalkan semuanya. Tidak ada yang membuat kami merasa rugi." } },
      { name: "Hannah Lindqvist", from: { en: "Stockholm, Garden Villa", id: "Stockholm, Vila Taman" }, text: { en: "Wayan remembered how I take my coffee on day two. By day four he had it ready before I woke up.", id: "Di hari kedua Wayan sudah hafal kopi saya. Di hari keempat, kopinya siap sebelum saya bangun." } },
      { name: "The Santoso family", from: { en: "Surabaya, Family House", id: "Surabaya, Rumah Keluarga" }, text: { en: "Three generations, five days, and my mother let someone else cook. That has never happened before.", id: "Tiga generasi, lima hari, dan ibu saya membiarkan orang lain memasak. Itu belum pernah terjadi." } },
    ],
  },
  cta: {
    title: { en: "When would you like to arrive?", id: "Kapan Anda ingin datang?" },
    button: { en: "Check these dates", id: "Cek tanggal ini" },
    alt: { en: "Loungers and umbrellas beside a villa pool", id: "Kursi santai dan payung di tepi kolam vila" },
  },
} satisfies Record<string, Record<string, unknown>>;

export const gallery: GalleryItem[] = [
  { photo: photos.garden, alt: { en: "Blue loungers beside a garden pool", id: "Kursi santai biru di tepi kolam taman" } },
  { photo: photos.arch, alt: { en: "Rattan chairs by an arched doorway", id: "Kursi rotan di dekat pintu lengkung" } },
  { photo: photos.forest, alt: { en: "Treehouse-style villa deep in the forest", id: "Vila rumah pohon di tengah hutan" } },
  { photo: photos.linen, alt: { en: "Loose linen bed beside green leaves", id: "Tempat tidur linen di samping dedaunan hijau" } },
  { photo: photos.doors, alt: { en: "Timber doors opening to the garden", id: "Pintu kayu yang terbuka ke taman" } },
  { photo: photos.cliff, alt: { en: "Cliffs and surf below the estate", id: "Tebing dan ombak di bawah kawasan" } },
];
