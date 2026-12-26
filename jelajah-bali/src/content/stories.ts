import type { Text } from "@/lib/i18n";
import { photos, type Photo } from "./photos";

export type Story = { slug: string; title: Text; intro: Text; by: string; photo: Photo; alt: Text; body: Text[] };

export const stories: Story[] = [
  {
    slug: "market-before-dawn",
    title: { en: "The market is over by seven", id: "Jam tujuh, pasarnya sudah selesai" },
    intro: { en: "What you see at Ubud market at nine is the second market. The first one runs on headlamps.", id: "Yang Anda lihat di Pasar Ubud jam sembilan adalah pasar kedua. Pasar pertama berjalan dengan senter kepala." },
    by: "Putu Ayu Laksmi",
    photo: photos.market,
    alt: { en: "Woman carrying offerings through a morning market", id: "Perempuan membawa sesajen di pasar pagi" },
    body: [
      { en: "At four in the morning the trucks come down from Bedugul with cabbages still cold from the hills. There are no souvenirs yet. The women at the front sell flowers for offerings by the plastic bag: marigold, blue hydrangea, pandan cut into threads.", id: "Jam empat pagi, truk turun dari Bedugul membawa kol yang masih dingin dari pegunungan. Belum ada oleh-oleh. Ibu-ibu di depan menjual bunga untuk sesajen per kantong plastik: gemitir, pacar air biru, pandan yang diiris halus." },
      { en: "My mother has bought from the same three sellers for thirty years. She never asks the price. She asks about their children, and the price arrives somewhere in the middle of the answer.", id: "Ibu saya sudah tiga puluh tahun membeli dari tiga penjual yang sama. Beliau tidak pernah bertanya harga. Beliau bertanya soal anak-anak mereka, dan harganya muncul di tengah jawaban." },
      { en: "Eat before you leave. In the back corner a woman sells bubur with grated coconut and palm sugar from one pot. When the pot is empty she goes home, and so should you. By seven the flowers are gone, the floor is being washed, and the first sarong stall is opening its shutters.", id: "Makanlah sebelum pulang. Di pojok belakang, seorang ibu menjual bubur dengan kelapa parut dan gula merah dari satu panci. Kalau pancinya kosong beliau pulang, dan sebaiknya Anda juga. Jam tujuh bunganya habis, lantainya disiram, dan kios sarung pertama mulai buka." },
    ],
  },
  {
    slug: "learn-to-ride-pillion",
    title: { en: "In praise of the back seat", id: "Enaknya dibonceng" },
    intro: { en: "You will see more of Bali from the back of a scooter than from the front of one.", id: "Anda akan melihat lebih banyak Bali dari jok belakang motor daripada dari jok depannya." },
    by: "Komang Aditya",
    photo: photos.scooter,
    alt: { en: "Scooter parked beside rice fields and palms at golden hour", id: "Motor terparkir di tepi sawah dan pohon kelapa saat sore keemasan" },
    body: [
      { en: "Visitors ask me where to rent a scooter. I ask whether they have a motorcycle licence, and whether their insurance knows about it. Then I offer them my back seat.", id: "Tamu sering bertanya di mana menyewa motor. Saya balik bertanya apakah mereka punya SIM C, dan apakah asuransinya menanggung. Lalu saya tawarkan jok belakang saya." },
      { en: "From there you can look sideways. You see the kite in the tree, the man painting a temple guardian's teeth, the duck farmer moving two hundred ducks with one bamboo pole. The driver sees the car in front.", id: "Dari sana Anda bisa menoleh. Anda melihat layangan di pohon, orang yang mengecat gigi patung penjaga pura, peternak yang menggiring dua ratus bebek dengan sebatang bambu. Pengemudinya hanya melihat mobil di depan." },
      { en: "My favourite route is Sidemen to Klungkung in the last hour of light, slowly, with one stop for jagung bakar. It is twenty kilometres. We usually need two hours.", id: "Rute favorit saya dari Sidemen ke Klungkung di satu jam terakhir sebelum gelap, pelan-pelan, dengan satu kali berhenti untuk jagung bakar. Jaraknya dua puluh kilometer. Biasanya kami butuh dua jam." },
    ],
  },
  {
    slug: "jukung-at-sunrise",
    title: { en: "One hour in a jukung", id: "Satu jam di atas jukung" },
    intro: { en: "The outrigger boats at Sanur still go out for fish. They have room for one quiet passenger.", id: "Jukung di Sanur masih melaut mencari ikan. Masih ada tempat untuk satu penumpang yang tenang." },
    by: "Wayan Sudiarta",
    photo: photos.boat,
    alt: { en: "Traditional outrigger boat on calm water at sunrise", id: "Jukung tradisional di laut tenang saat matahari terbit" },
    body: [
      { en: "A jukung has eyes painted on the bow so it can find its way home. Pak Nyoman's has needed repainting for two years. He says it knows the way by now.", id: "Jukung punya mata yang dilukis di haluannya agar bisa menemukan jalan pulang. Mata jukung Pak Nyoman sudah dua tahun perlu dicat ulang. Katanya, jukungnya sudah hafal jalan." },
      { en: "We push off at five thirty. For ten minutes there is only the sound of the bamboo floats. Then the sky turns orange behind Nusa Penida, and Mount Agung comes out of the dark on the left, all at once, much bigger than you expected.", id: "Kami berangkat jam setengah enam. Selama sepuluh menit hanya terdengar suara cadik bambu. Lalu langit menjadi jingga di belakang Nusa Penida, dan Gunung Agung muncul dari gelap di sebelah kiri, tiba-tiba, jauh lebih besar dari yang Anda bayangkan." },
      { en: "He may catch something, he may not. Either way there is coffee in a thermos, and by half past six you are back on the sand with the whole day still in front of you.", id: "Kadang beliau dapat ikan, kadang tidak. Yang pasti ada kopi di termos, dan jam setengah tujuh Anda sudah kembali di pasir dengan seluruh hari masih di depan." },
    ],
  },
];

export const story = (slug: string) => stories.find((s) => s.slug === slug);
