import type { GalleryItem } from "@/components/gallery";
import { photos } from "./photos";

export const home = {
  hero: {
    title: { en: "Grandma’s recipes, new fire", id: "Resep nenek, api baru" },
    text: { en: "Indonesian cooking and very good coffee in Senopati, Jakarta.", id: "Masakan Indonesia dan kopi yang sangat enak di Senopati, Jakarta." },
    alt: { en: "Bowl of vegetables, egg and chilli on a woven tray with shallots, cloves and batik", id: "Semangkuk sayur, telur, dan cabai di atas tampah dengan bawang merah, cengkih, dan batik" },
    menu: { en: "See the menu", id: "Lihat menu" },
  },
  intro: {
    title: { en: "Kala means time. We use a lot of it.", id: "Kala berarti waktu. Kami memakainya banyak-banyak." },
    text: {
      en: "The recipes come from four grandmothers in Padang, Solo, Madura and Medan. We kept their spice pastes and their patience. We changed the heat, the plates, and how late you can stay.",
      id: "Resepnya datang dari empat nenek di Padang, Solo, Madura, dan Medan. Bumbu dan kesabaran mereka kami pertahankan. Yang kami ubah: apinya, piringnya, dan sampai jam berapa Anda boleh duduk.",
    },
    note: { en: "No pork, no lard.", id: "Tanpa babi, tanpa lemak babi." },
    alt: { en: "Fried tofu with sambal, surrounded by chillies, shallots and garlic", id: "Tahu goreng dengan sambal, dikelilingi cabai, bawang merah, dan bawang putih" },
  },
  signature: {
    title: { en: "What the clock makes", id: "Yang dibuat oleh waktu" },
    text: { en: "Our signature dishes, longest first. Open one to see where the hours go.", id: "Hidangan andalan kami, dari yang paling lama. Buka satu untuk melihat ke mana waktunya pergi." },
  },
  menu: {
    title: { en: "Pick at the menu", id: "Intip menunya" },
    all: { en: "Full menu with photos", id: "Menu lengkap dengan foto" },
  },
  chef: {
    title: { en: "“If the paste is right, I only have to not ruin it.”", id: "“Kalau bumbunya sudah benar, tugas saya cuma tidak merusaknya.”" },
    name: "Bagas Prawira",
    role: { en: "Head chef", id: "Kepala dapur" },
    text: {
      en: "Bagas learned to cook standing on a crate beside his grandmother in Solo, then spent nine years in kitchens in Singapore and Copenhagen. He came home with one conclusion: Indonesian food needs better heat, not more decoration.",
      id: "Bagas belajar memasak berdiri di atas peti di samping neneknya di Solo, lalu sembilan tahun bekerja di dapur Singapura dan Kopenhagen. Ia pulang dengan satu kesimpulan: masakan Indonesia butuh api yang lebih baik, bukan hiasan yang lebih banyak.",
    },
    text2: {
      en: "So every paste is still ground by hand at two in the afternoon. You can hear it from the bar.",
      id: "Jadi setiap bumbu masih diulek dengan tangan jam dua siang. Suaranya terdengar dari bar.",
    },
    alt: { en: "Chef in a cap finishing a dish under warm kitchen light", id: "Chef bertopi menyelesaikan hidangan di bawah lampu dapur yang hangat" },
  },
  rooms: {
    title: { en: "Three rooms, three moods", id: "Tiga ruang, tiga suasana" },
    items: [
      { name: { en: "The hall", id: "Aula" }, text: { en: "Eighty seats under a woven rattan ceiling. Loud on Fridays.", id: "Delapan puluh kursi di bawah langit-langit anyaman rotan. Ramai di hari Jumat." }, alt: { en: "Dining hall with woven screens and a long row of tables", id: "Aula makan dengan sekat anyaman dan deretan meja panjang" }, photo: photos.hall },
      { name: { en: "The coffee bar", id: "Bar kopi" }, text: { en: "Six stools facing the baristas. No reservations, just turn up.", id: "Enam kursi menghadap barista. Tanpa reservasi, langsung datang." }, alt: { en: "Dark timber coffee bar with a round brass light", id: "Bar kopi kayu gelap dengan lampu kuningan bundar" }, photo: photos.bar },
      { name: { en: "The back room", id: "Ruang belakang" }, text: { en: "One table for ten behind a curtain. Birthdays, arisan, deals.", id: "Satu meja untuk sepuluh orang di balik tirai. Ulang tahun, arisan, urusan bisnis." }, alt: { en: "Candle-lit private table in a dark room", id: "Meja pribadi dengan cahaya lilin di ruang gelap" }, photo: photos.corner },
    ],
  },
  gallery: { title: { en: "Before the doors open", id: "Sebelum pintu dibuka" } },
  quotes: {
    title: { en: "Overheard at the table", id: "Terdengar dari meja sebelah" },
    note: { en: "Sample reviews written for this demo.", id: "Contoh ulasan yang ditulis untuk demo ini." },
    items: [
      { text: { en: "My father is from Bukittinggi and has opinions about rendang. He asked for more rice.", id: "Ayah saya asli Bukittinggi dan rewel soal rendang. Beliau minta tambah nasi." }, name: "Nadia P.", from: { en: "Kemang", id: "Kemang" } },
      { text: { en: "Came for one coffee at four. Left at eleven.", id: "Datang jam empat untuk satu kopi. Pulang jam sebelas." }, name: "Rizky A.", from: { en: "Tebet", id: "Tebet" } },
      { text: { en: "The duck. I have nothing to add about anything else.", id: "Bebeknya. Tidak ada lagi yang perlu saya tambahkan." }, name: "Michelle T.", from: { en: "Pantai Indah Kapuk", id: "Pantai Indah Kapuk" } },
    ],
  },
  cta: {
    title: { en: "How many of you?", id: "Datang berapa orang?" },
    text: { en: "Pick a number and choose the time on the next page.", id: "Pilih jumlahnya, lalu tentukan waktunya di halaman berikutnya." },
    people: { en: "Reserve a table for", id: "Reservasi meja untuk" },
  },
} as const;

export const gallery: GalleryItem[] = [
  { photo: photos.grill, alt: { en: "Satay smoking over charcoal", id: "Sate berasap di atas arang" } },
  { photo: photos.spice, alt: { en: "Cook reaching into jars of spices", id: "Juru masak mengambil rempah dari stoples" } },
  { photo: photos.spread, alt: { en: "Satay, soto and fried rice on a dark table, seen from above", id: "Sate, soto, dan nasi goreng di meja gelap, dilihat dari atas" } },
  { photo: photos.chilli, alt: { en: "Dried chillies and ground spice on red cloth", id: "Cabai kering dan rempah bubuk di atas kain merah" } },
  { photo: photos.booth, alt: { en: "Leather booth and small table by a dark wall", id: "Bangku kulit dan meja kecil di dinding gelap" } },
];
