import type { Text } from "@/lib/i18n";

export const brand = "Kopi & Kala";
export const routes = ["/", "/menu", "/reservation"];

export const nav: { path: string; label: Text }[] = [
  { path: "/menu", label: { en: "Menu", id: "Menu" } },
  { path: "/#rooms", label: { en: "The rooms", id: "Ruangan" } },
  { path: "/#chef", label: { en: "Our chef", id: "Chef kami" } },
];

export const contact = {
  phone: "+62 21 0000 0817",
  whatsapp: "+62 811-0000-0817",
  email: "halo@kopikala.example",
  address: "Jalan Senopati 00, Kebayoran Baru, Jakarta Selatan 12190",
  hours: [
    { days: { en: "Tuesday to Thursday", id: "Selasa sampai Kamis" }, time: "11.00 – 22.00" },
    { days: { en: "Friday to Sunday", id: "Jumat sampai Minggu" }, time: "11.00 – 23.00" },
    { days: { en: "Monday", id: "Senin" }, time: { en: "Closed", id: "Tutup" } },
  ] as { days: Text; time: string | Text }[],
};

export const ui = {
  demo: { en: "Demo website. Kopi & Kala is a fictional restaurant.", id: "Situs demo. Kopi & Kala adalah restoran fiktif." },
  skip: { en: "Skip to content", id: "Langsung ke isi" },
  reserve: { en: "Reserve a table", id: "Reservasi meja" },
  menu: { en: "Menu", id: "Menu" },
  open: { en: "Open navigation", id: "Buka navigasi" },
  close: { en: "Close navigation", id: "Tutup navigasi" },
  whatsapp: { en: "Chat on WhatsApp", id: "Chat di WhatsApp" },
  waHello: { en: "Hello Kopi & Kala, I have a question.", id: "Halo Kopi & Kala, saya mau bertanya." },
  home: { en: "Kopi & Kala home", id: "Beranda Kopi & Kala" },
  hours: { en: "Open", id: "Jam buka" },
  find: { en: "Find us", id: "Lokasi" },
} satisfies Record<string, Text>;
