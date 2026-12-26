import type { Text } from "@/lib/i18n";

/** Lunch and dinner seatings. The kitchen closes on Mondays. */
export const seatings = [
  { name: { en: "Lunch", id: "Makan siang" }, times: ["11.30", "12.00", "12.30", "13.00", "13.30"] },
  { name: { en: "Dinner", id: "Makan malam" }, times: ["17.30", "18.00", "18.30", "19.00", "19.30", "20.00", "20.30"] },
] satisfies { name: Text; times: string[] }[];

export const MAX_GUESTS = 12;

export const copy = {
  title: { en: "Reserve a table", id: "Reservasi meja" },
  text: { en: "Tables are held for fifteen minutes. For more than twelve people, chat with us on WhatsApp.", id: "Meja kami simpan selama lima belas menit. Untuk lebih dari dua belas orang, chat kami di WhatsApp." },
  guests: { en: "Guests", id: "Jumlah tamu" },
  fewer: { en: "One guest fewer", id: "Kurangi satu tamu" },
  more: { en: "One guest more", id: "Tambah satu tamu" },
  date: { en: "Date", id: "Tanggal" },
  time: { en: "Time", id: "Jam" },
  name: { en: "Name", id: "Nama" },
  phone: { en: "Phone number", id: "Nomor telepon" },
  requests: { en: "Special requests (optional)", id: "Permintaan khusus (opsional)" },
  requestsHint: { en: "Allergies, a birthday, a high chair.", id: "Alergi, ulang tahun, kursi bayi." },
  submit: { en: "Reserve this table", id: "Reservasi meja ini" },
  sending: { en: "Reserving", id: "Memproses" },
  wa: { en: "Reserve on WhatsApp instead", id: "Reservasi lewat WhatsApp" },
  doneTitle: { en: "See you soon, {name}", id: "Sampai jumpa, {name}" },
  doneText: {
    en: "This is a demo, so no table is held and nothing was sent. On a live site the guest sees this screen and gets a WhatsApp confirmation.",
    id: "Ini situs demo, jadi tidak ada meja yang dipesan dan tidak ada yang dikirim. Di situs aktif, tamu melihat layar ini dan menerima konfirmasi lewat WhatsApp.",
  },
  again: { en: "Make another reservation", id: "Buat reservasi lain" },
  sendWa: { en: "Open this in WhatsApp", id: "Buka di WhatsApp" },
  waIntro: { en: "Hello Kopi & Kala, I would like to reserve a table.", id: "Halo Kopi & Kala, saya ingin reservasi meja." },
  people: { en: "people", id: "orang" },
  person: { en: "person", id: "orang" },
} satisfies Record<string, Text>;

export const errors = {
  date: { en: "Choose a date from today onwards.", id: "Pilih tanggal mulai hari ini." },
  monday: { en: "We are closed on Mondays. Choose another day.", id: "Hari Senin kami tutup. Pilih hari lain." },
  time: { en: "Choose a time.", id: "Pilih jam." },
  past: { en: "That time has passed today. Choose a later one.", id: "Jam itu sudah lewat hari ini. Pilih yang lebih malam." },
  name: { en: "Enter a name for the table.", id: "Isi nama pemesan." },
  phone: { en: "Enter an Indonesian mobile number, such as 0812 0000 0817.", id: "Isi nomor HP Indonesia, misalnya 0812 0000 0817." },
  requests: { en: "Keep this under 400 characters.", id: "Maksimal 400 karakter." },
  send: { en: "The reservation did not go through. Check your connection and try again.", id: "Reservasi gagal. Periksa koneksi Anda lalu coba lagi." },
} satisfies Record<string, Text>;
