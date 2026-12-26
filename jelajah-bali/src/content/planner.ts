import type { Text } from "@/lib/i18n";

export const budgets = [
  { slug: "a", name: { en: "Under Rp 3 million", id: "Di bawah Rp 3 juta" } },
  { slug: "b", name: { en: "Rp 3 to 7 million", id: "Rp 3 sampai 7 juta" } },
  { slug: "c", name: { en: "Rp 7 to 15 million", id: "Rp 7 sampai 15 juta" } },
  { slug: "d", name: { en: "Over Rp 15 million", id: "Di atas Rp 15 juta" } },
  { slug: "e", name: { en: "Not sure yet", id: "Belum tahu" } },
] satisfies { slug: string; name: Text }[];

export const copy = {
  title: { en: "Plan my trip", id: "Rancang liburan" },
  text: { en: "Eight questions, about two minutes. You get a first plan, not a sales call.", id: "Delapan pertanyaan, sekitar dua menit. Anda mendapat rencana awal, bukan telepon penjualan." },
  alt: { en: "Pale evening sea with surfers waiting for a wave", id: "Laut sore yang pucat dengan peselancar menunggu ombak" },
  trip: { en: "The trip", id: "Perjalanannya" },
  you: { en: "You", id: "Tentang Anda" },
  destination: { en: "Preferred destination", id: "Destinasi pilihan" },
  surprise: { en: "Surprise me", id: "Terserah kalian" },
  date: { en: "Travel date", id: "Tanggal berangkat" },
  travellers: { en: "Number of travellers", id: "Jumlah orang" },
  budget: { en: "Estimated budget per person", id: "Perkiraan anggaran per orang" },
  name: { en: "Name", id: "Nama" },
  email: { en: "Email", id: "Email" },
  whatsapp: { en: "WhatsApp number", id: "Nomor WhatsApp" },
  whatsappHint: { en: "With country code if you are outside Indonesia.", id: "Sertakan kode negara jika di luar Indonesia." },
  notes: { en: "Anything else we should know? (optional)", id: "Ada lagi yang perlu kami tahu? (opsional)" },
  notesHint: { en: "Children's ages, food, fears, things you have already seen.", id: "Umur anak, makanan, yang ditakuti, tempat yang sudah pernah dikunjungi." },
  about: { en: "I am interested in", id: "Saya tertarik dengan" },
  submit: { en: "Send my trip request", id: "Kirim permintaan" },
  sending: { en: "Sending your request", id: "Mengirim permintaan" },
  draft: { en: "Your trip so far", id: "Rencana sejauh ini" },
  open: { en: "Not chosen yet", id: "Belum dipilih" },
  doneTitle: { en: "Got it, {name}. Start packing.", id: "Siap, {name}. Mulai berkemas." },
  doneText: {
    en: "This is a demo, so nothing was sent and nobody will contact you. On a live site this request goes to the travel desk and the guest gets a copy by email.",
    id: "Ini situs demo, jadi tidak ada yang dikirim dan tidak ada yang akan menghubungi Anda. Di situs aktif, permintaan ini masuk ke tim perjalanan dan tamu menerima salinannya lewat email.",
  },
  sendWa: { en: "Open this in WhatsApp", id: "Buka di WhatsApp" },
  again: { en: "Plan another trip", id: "Rancang perjalanan lain" },
} satisfies Record<string, Text>;

export const errors = {
  name: { en: "Enter your name.", id: "Isi nama Anda." },
  email: { en: "Enter an email address like name@example.com.", id: "Isi alamat email, misalnya nama@contoh.com." },
  whatsapp: { en: "Enter 9 to 15 digits, such as 0813 0000 0455 or +91 90000 00000.", id: "Isi 9 sampai 15 angka, misalnya 0813 0000 0455." },
  destination: { en: "Choose a destination, or let us surprise you.", id: "Pilih destinasi, atau serahkan pada kami." },
  date: { en: "Choose a date from tomorrow onwards.", id: "Pilih tanggal mulai besok." },
  travellers: { en: "Enter a number from 1 to 30.", id: "Isi angka 1 sampai 30." },
  budget: { en: "Choose a budget. \"Not sure yet\" is fine.", id: "Pilih anggaran. \"Belum tahu\" juga boleh." },
  notes: { en: "Keep this under 800 characters.", id: "Maksimal 800 karakter." },
  send: { en: "Your request did not go through. Check your connection and try again.", id: "Permintaan gagal dikirim. Periksa koneksi Anda lalu coba lagi." },
} satisfies Record<string, Text>;
