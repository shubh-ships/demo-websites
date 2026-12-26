import { photos } from "./photos";

export const home = {
  hero: {
    text: { en: "Private trips around the island, written by the people who live on it.", id: "Perjalanan pribadi keliling pulau, disusun oleh orang yang tinggal di sini." },
    alt: { en: "Turquoise bay and white beach below the cliffs of Nusa Penida", id: "Teluk biru toska dan pantai putih di bawah tebing Nusa Penida" },
    lines: [
      { path: "/destinations#nusa-penida", text: { en: "Nusa Penida: stay after the last boat", id: "Nusa Penida: menginap setelah kapal terakhir" } },
      { path: "/packages?destination=kintamani", text: { en: "Kintamani: bring a jacket", id: "Kintamani: bawa jaket" } },
      { path: "/stories/market-before-dawn", text: { en: "Ubud: the market is over by seven", id: "Ubud: jam tujuh, pasarnya sudah selesai" } },
    ],
  },
  search: {
    title: { en: "Find a trip", id: "Cari perjalanan" },
    where: { en: "Where", id: "Ke mana" },
    what: { en: "What for", id: "Untuk apa" },
    long: { en: "How long", id: "Berapa lama" },
    anywhere: { en: "Anywhere in Bali", id: "Di mana saja di Bali" },
    anything: { en: "Anything", id: "Apa saja" },
    anyLength: { en: "Any length", id: "Bebas" },
    show: { en: "Show", id: "Lihat" },
    trip: { en: "trip", id: "perjalanan" },
    trips: { en: "trips", id: "perjalanan" },
    none: { en: "No match, build your own", id: "Tidak ada, rancang sendiri" },
  },
  map: {
    title: { en: "Five places to start", id: "Lima tempat untuk memulai" },
    label: { en: "Map of Bali with five destinations", id: "Peta Bali dengan lima destinasi" },
    airport: { en: "Airport", id: "Bandara" },
    note: { en: "Simplified map", id: "Peta sederhana" },
    read: { en: "Read about", id: "Baca tentang" },
  },
  experiences: {
    title: { en: "Worth waking up for", id: "Layak bangun pagi" },
    items: [
      { path: "/packages?destination=nusa-penida", photo: photos.manta, title: { en: "Swim above a manta ray", id: "Berenang di atas pari manta" }, text: { en: "They are four metres wide and not interested in you at all. Nusa Penida, most mornings.", id: "Lebarnya empat meter dan sama sekali tidak peduli pada Anda. Nusa Penida, hampir setiap pagi." }, alt: { en: "Manta ray seen from the side in blue water", id: "Pari manta dari samping di air biru" } },
      { path: "/packages?destination=ubud", photo: photos.procession, title: { en: "Walk with a temple procession", id: "Ikut iring-iringan ke pura" }, text: { en: "Our guides know whose odalan is this week, and will lend you a sarong.", id: "Pemandu kami tahu odalan di pura mana minggu ini, dan akan meminjamkan kain." }, alt: { en: "Women carrying tall offerings in a street procession", id: "Perempuan membawa gebogan tinggi dalam iring-iringan" } },
      { path: "/packages?destination=kintamani", photo: photos.waterfall, title: { en: "Stand inside a waterfall", id: "Berdiri di dalam air terjun" }, text: { en: "At Tukad Cepung the sun reaches the cave floor for about an hour. We time it.", id: "Di Tukad Cepung, matahari mencapai dasar gua sekitar satu jam. Kami atur waktunya." }, alt: { en: "Person standing in a beam of light at a cave waterfall", id: "Orang berdiri dalam sorotan cahaya di air terjun gua" } },
    ],
  },
  packages: {
    title: { en: "This season’s most booked", id: "Paling banyak dipesan musim ini" },
    all: { en: "See all tour packages", id: "Lihat semua paket wisata" },
  },
  why: {
    title: { en: "We live here", id: "Kami tinggal di sini" },
    alt: { en: "Narrow road through tall palms and rice fields", id: "Jalan kecil di antara pohon kelapa tinggi dan sawah" },
    items: [
      { title: { en: "Guides from the village you visit", id: "Pemandu dari desa yang Anda kunjungi" }, text: { en: "Not from an agency list. Your Penida guide went to school on Penida.", id: "Bukan dari daftar agen. Pemandu Penida Anda bersekolah di Penida." } },
      { title: { en: "One price, nothing on the day", id: "Satu harga, tanpa tambahan di jalan" }, text: { en: "Entrance fees, parking, donations and fuel are already in it.", id: "Tiket masuk, parkir, donasi, dan bensin sudah termasuk." } },
      { title: { en: "No shopping stops", id: "Tanpa mampir ke toko" }, text: { en: "We take no commission from shops, so we never drive you to one.", id: "Kami tidak menerima komisi dari toko, jadi kami tidak akan mengantar Anda ke sana." } },
      { title: { en: "Change your mind for free", id: "Boleh berubah pikiran" }, text: { en: "Move or cancel up to 72 hours before, with a full refund.", id: "Ubah atau batalkan sampai 72 jam sebelumnya, uang kembali penuh." } },
    ],
  },
  letters: {
    title: { en: "Letters to the editor", id: "Surat pembaca" },
    note: { en: "Sample letters written for this demo.", id: "Contoh surat yang ditulis untuk demo ini." },
    items: [
      { text: { en: "Our guide Kadek cancelled the boat because of the swell and drove us to his aunt's house for lunch instead. We talk about the lunch more than any beach.", id: "Pemandu kami, Kadek, membatalkan kapal karena ombak besar dan malah mengajak kami makan siang di rumah bibinya. Makan siang itu lebih sering kami ceritakan daripada pantai mana pun." }, by: "Clara Hoffmann", from: { en: "Hamburg", id: "Hamburg" } },
      { text: { en: "I have been to Bali eleven times for work and thought I knew it. Four days with you and I had to admit I knew the toll road.", id: "Saya sudah sebelas kali ke Bali untuk urusan kerja dan merasa sudah kenal. Setelah empat hari bersama kalian, saya sadar yang saya kenal cuma jalan tolnya." }, by: "Andre Wijaya", from: { en: "Jakarta", id: "Jakarta" } },
      { text: { en: "Three children under ten, seven days, zero tears in the car. I don't know how you planned that.", id: "Tiga anak di bawah sepuluh tahun, tujuh hari, tanpa tangisan di mobil. Entah bagaimana kalian merencanakannya." }, by: "Priya Nair", from: { en: "Singapore", id: "Singapura" } },
    ],
  },
  stories: { title: { en: "Stories from the island", id: "Cerita dari pulau" }, by: { en: "By", id: "Oleh" } },
  cta: {
    title: { en: "Nothing here quite right? Write your own.", id: "Belum ada yang pas? Tulis sendiri." },
    text: { en: "Tell us who is coming, when, and what you never want to do on holiday. We reply with a day-by-day plan.", id: "Ceritakan siapa yang ikut, kapan, dan apa yang tidak mau Anda lakukan saat liburan. Kami balas dengan rencana hari per hari." },
    alt: { en: "Aerial view of terraces, river and palms", id: "Sawah berundak, sungai, dan pohon kelapa dari udara" },
  },
} as const;
