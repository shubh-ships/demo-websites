import type { Text } from "@/lib/i18n";

export const fields = {
  name: { en: "Your name", id: "Nama Anda" },
  email: { en: "Email", id: "Email" },
  phone: { en: "Phone or WhatsApp", id: "Telepon atau WhatsApp" },
  checkIn: { en: "Check-in", id: "Tanggal masuk" },
  checkOut: { en: "Check-out", id: "Tanggal keluar" },
  guests: { en: "Guests", id: "Jumlah tamu" },
  villa: { en: "Villa", id: "Vila" },
  requests: { en: "Anything we should know? (optional)", id: "Ada yang perlu kami ketahui? (opsional)" },
} satisfies Record<string, Text>;

export const errors = {
  name: { en: "Enter your full name.", id: "Isi nama lengkap Anda." },
  email: { en: "Enter an email address like name@example.com.", id: "Isi alamat email, misalnya nama@contoh.com." },
  phone: { en: "Enter a phone number with 9 to 15 digits, such as 0812 0000 0218.", id: "Isi nomor telepon 9 sampai 15 angka, misalnya 0812 0000 0218." },
  checkIn: { en: "Choose a check-in date from today onwards.", id: "Pilih tanggal masuk mulai hari ini." },
  checkOut: { en: "Check-out must be after check-in.", id: "Tanggal keluar harus setelah tanggal masuk." },
  villa: { en: "Choose a villa.", id: "Pilih vila." },
  requests: { en: "Keep this under 600 characters.", id: "Maksimal 600 karakter." },
  tooMany: { en: "This villa sleeps {n}. Choose fewer guests or a larger villa.", id: "Vila ini untuk {n} tamu. Kurangi tamu atau pilih vila yang lebih besar." },
  send: { en: "That did not go through. Check your connection and try again.", id: "Pengiriman gagal. Periksa koneksi Anda lalu coba lagi." },
} satisfies Record<string, Text>;

export const booking = {
  title: { en: "Book a stay", id: "Pesan menginap" },
  text: { en: "Tell us your dates. In a live site, reservations would reply within the hour.", id: "Beri tahu tanggal Anda. Di situs yang aktif, tim reservasi akan membalas dalam satu jam." },
  alt: { en: "Covered terrace outside a villa", id: "Teras beratap di luar vila" },
  choose: { en: "Choose a villa", id: "Pilih vila" },
  sleeps: { en: "sleeps", id: "maks." },
  phoneHint: { en: "We only call if something about your booking is unclear.", id: "Kami hanya menelepon jika ada yang kurang jelas." },
  submit: { en: "Send booking request", id: "Kirim permintaan pemesanan" },
  sending: { en: "Sending your request", id: "Mengirim permintaan" },
  estimate: { en: "Estimate", id: "Perkiraan biaya" },
  estimateEmpty: { en: "Choose a villa and dates to see the price.", id: "Pilih vila dan tanggal untuk melihat harga." },
  nights: { en: "nights", id: "malam" },
  night: { en: "night", id: "malam" },
  tax: { en: "Tax and service, 21%", id: "Pajak dan layanan, 21%" },
  total: { en: "Total", id: "Total" },
  direct: { en: "Prefer to talk?", id: "Lebih suka bicara langsung?" },
  doneTitle: { en: "Your request is ready, {name}", id: "Permintaan Anda siap, {name}" },
  doneText: {
    en: "This is a demo, so nothing was sent and no villa is held. On a live site the guest would see this summary and receive it by email.",
    id: "Ini situs demo, jadi tidak ada yang dikirim dan tidak ada vila yang dipesan. Di situs aktif, tamu melihat ringkasan ini dan menerimanya lewat email.",
  },
  again: { en: "Make another request", id: "Buat permintaan lain" },
  sendWa: { en: "Open this in WhatsApp", id: "Buka di WhatsApp" },
} satisfies Record<string, Text>;
