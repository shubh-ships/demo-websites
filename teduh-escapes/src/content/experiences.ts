import type { Text } from "@/lib/i18n";
import { photos, type Photo } from "./photos";

/** The home page tells these as one day, morning to night, so each carries the hour it happens. */
export const day: { time: string; title: Text; text: Text; photo: Photo; alt: Text }[] = [
  {
    time: "06.30",
    title: { en: "Walk the rice terraces", id: "Jalan pagi di sawah" },
    text: { en: "Before the heat, with a farmer from the subak.", id: "Sebelum panas, bersama petani subak." },
    photo: photos.terraces,
    alt: { en: "Green rice terraces under a misty volcano at dawn", id: "Sawah hijau di bawah gunung berkabut saat fajar" },
  },
  {
    time: "08.30",
    title: { en: "Breakfast on the water", id: "Sarapan di atas air" },
    text: { en: "It floats to you. Stay in the pool.", id: "Hidangan mengapung ke arah Anda. Tetaplah di kolam." },
    photo: photos.breakfast,
    alt: { en: "Breakfast tray floating on a still pool", id: "Nampan sarapan mengapung di kolam yang tenang" },
  },
  {
    time: "11.00",
    title: { en: "Two hours at the spa", id: "Dua jam di spa" },
    text: { en: "Boreh, a warm spice scrub, then the stone bath.", id: "Boreh, lulur rempah hangat, lalu bak batu." },
    photo: photos.stoneBath,
    alt: { en: "Stone bath with light falling through an open roof", id: "Bak batu dengan cahaya dari atap terbuka" },
  },
  {
    time: "15.00",
    title: { en: "Nothing, by the pool", id: "Bersantai di tepi kolam" },
    text: { en: "The shade reaches the last lounger at three.", id: "Pukul tiga, teduh sampai ke kursi terakhir." },
    photo: photos.pool,
    alt: { en: "Guest swimming in an infinity pool framed by trees", id: "Tamu berenang di kolam tanpa batas berbingkai pepohonan" },
  },
  {
    time: "18.15",
    title: { en: "A table for two at sunset", id: "Meja berdua saat senja" },
    text: { en: "On the cliff, seven courses, no other guests.", id: "Di tebing, tujuh hidangan, tanpa tamu lain." },
    photo: photos.sunsetTable,
    alt: { en: "Table with lantern and two glasses facing an orange sunset", id: "Meja dengan lentera dan dua gelas menghadap senja jingga" },
  },
];

export const experiences: {
  slug: string;
  title: Text;
  text: Text;
  details: { label: Text; value: Text }[];
  photo: Photo;
  alt: Text;
  second?: { photo: Photo; alt: Text };
}[] = [
  {
    slug: "spa",
    title: { en: "The spa", id: "Spa" },
    text: {
      en: "Four rooms, each with its own garden. Therapists trained in Ubud work with oils pressed on the estate and spices ground that morning. Tell them where it hurts, or say nothing at all.",
      id: "Empat ruang, masing-masing dengan taman sendiri. Terapis lulusan Ubud memakai minyak yang diperas di kawasan ini dan rempah yang ditumbuk pagi itu. Katakan bagian mana yang pegal, atau diam saja.",
    },
    details: [
      { label: { en: "Boreh ritual, 120 minutes", id: "Ritual boreh, 120 menit" }, value: { en: "Rp 1.450.000", id: "Rp 1.450.000" } },
      { label: { en: "Balinese massage, 90 minutes", id: "Pijat Bali, 90 menit" }, value: { en: "Rp 950.000", id: "Rp 950.000" } },
      { label: { en: "Open", id: "Buka" }, value: { en: "9 am to 9 pm", id: "09.00 sampai 21.00" } },
    ],
    photo: photos.stoneBath,
    alt: { en: "Stone bath in the spa's open-air room", id: "Bak batu di ruang spa terbuka" },
    second: { photo: photos.shadowBath, alt: { en: "Freestanding bath crossed by bands of shade", id: "Bak mandi dengan garis-garis bayangan" } },
  },
  {
    slug: "pool",
    title: { en: "The infinity pool", id: "Kolam tanpa batas" },
    text: {
      en: "Forty metres long and quiet by rule: no music, no phones on speaker. Old trees lean over the shallow end, which makes it the best place on the estate to read.",
      id: "Panjangnya empat puluh meter dan selalu tenang: tanpa musik, tanpa pengeras suara. Pohon-pohon tua menaungi sisi dangkalnya, tempat terbaik di kawasan ini untuk membaca.",
    },
    details: [
      { label: { en: "Guests", id: "Tamu" }, value: { en: "Free for all villas", id: "Gratis untuk semua vila" } },
      { label: { en: "Children", id: "Anak-anak" }, value: { en: "Welcome until 5 pm", id: "Boleh sampai pukul 17.00" } },
      { label: { en: "Open", id: "Buka" }, value: { en: "6 am to 8 pm", id: "06.00 sampai 20.00" } },
    ],
    photo: photos.pool,
    alt: { en: "Infinity pool under overhanging trees", id: "Kolam tanpa batas di bawah pepohonan" },
  },
  {
    slug: "private-dining",
    title: { en: "Private dining", id: "Makan malam pribadi" },
    text: {
      en: "One table a night on the cliff. Chef writes the menu after talking with you at lunch, usually around whatever the Jimbaran boats brought in.",
      id: "Hanya satu meja setiap malam di tepi tebing. Chef menulis menunya setelah berbincang dengan Anda saat makan siang, biasanya mengikuti tangkapan nelayan Jimbaran hari itu.",
    },
    details: [
      { label: { en: "Seven courses, two guests", id: "Tujuh hidangan, dua tamu" }, value: { en: "Rp 3.200.000", id: "Rp 3.200.000" } },
      { label: { en: "Halal and vegetarian menus", id: "Menu halal dan vegetarian" }, value: { en: "Always available", id: "Selalu tersedia" } },
      { label: { en: "Book ahead", id: "Pesan" }, value: { en: "24 hours", id: "24 jam sebelumnya" } },
    ],
    photo: photos.sunsetTable,
    alt: { en: "Private table facing the sunset over the sea", id: "Meja pribadi menghadap matahari terbenam di laut" },
    second: { photo: photos.plate, alt: { en: "Chef finishing a fish course", id: "Chef menyelesaikan hidangan ikan" } },
  },
  {
    slug: "culture",
    title: { en: "Dance and ceremony", id: "Tari dan upacara" },
    text: {
      en: "On Friday nights dancers from Pecatu village perform Legong in our courtyard. In the mornings, Ibu Ketut teaches canang sari, the small woven offerings you see on every doorstep.",
      id: "Setiap Jumat malam, penari dari Desa Pecatu membawakan Legong di halaman kami. Pagi harinya, Ibu Ketut mengajarkan cara membuat canang sari, sesajen kecil yang ada di setiap depan pintu.",
    },
    details: [
      { label: { en: "Legong evening", id: "Malam Legong" }, value: { en: "Fridays, 7.30 pm", id: "Jumat, 19.30" } },
      { label: { en: "Canang sari class", id: "Kelas canang sari" }, value: { en: "Daily, 9 am", id: "Setiap hari, 09.00" } },
      { label: { en: "Price", id: "Harga" }, value: { en: "Included in your stay", id: "Termasuk dalam menginap" } },
    ],
    photo: photos.dance,
    alt: { en: "Balinese dancer in gold headdress performing at night", id: "Penari Bali bermahkota emas tampil di malam hari" },
    second: { photo: photos.offerings, alt: { en: "Rows of flower offerings at a temple", id: "Deretan sesajen bunga di pura" } },
  },
  {
    slug: "local",
    title: { en: "Out on the island", id: "Menjelajah pulau" },
    text: {
      en: "Our drivers grew up here. They know which warung has run out of babi guling by noon, which beach is empty on a Sunday, and when to leave to miss the Uluwatu traffic.",
      id: "Sopir kami lahir dan besar di sini. Mereka tahu warung mana yang sudah habis sebelum siang, pantai mana yang sepi di hari Minggu, dan jam berapa harus berangkat agar tidak kena macet Uluwatu.",
    },
    details: [
      { label: { en: "Rice terrace walk, half day", id: "Jalan di sawah, setengah hari" }, value: { en: "Rp 650.000", id: "Rp 650.000" } },
      { label: { en: "Uluwatu temple and Kecak", id: "Pura Uluwatu dan Kecak" }, value: { en: "Rp 550.000", id: "Rp 550.000" } },
      { label: { en: "Car with driver, 10 hours", id: "Mobil dengan sopir, 10 jam" }, value: { en: "Rp 900.000", id: "Rp 900.000" } },
    ],
    photo: photos.terraces,
    alt: { en: "Walker on a path through bright rice terraces", id: "Pejalan kaki di pematang sawah yang hijau" },
    second: { photo: photos.cliff, alt: { en: "Uluwatu cliffs above breaking waves", id: "Tebing Uluwatu di atas ombak" } },
  },
];
