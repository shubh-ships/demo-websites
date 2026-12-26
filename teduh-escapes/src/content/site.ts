import type { Text } from "@/lib/i18n";

export const brand = "Teduh Escapes";
export const routes = ["/", "/villas", "/experiences", "/booking"];

export const nav: { path: string; label: Text }[] = [
  { path: "/villas", label: { en: "Villas", id: "Vila" } },
  { path: "/experiences", label: { en: "Experiences", id: "Pengalaman" } },
  { path: "/booking", label: { en: "Contact", id: "Kontak" } },
];

export const contact = {
  phone: "+62 361 0000 218",
  whatsapp: "+62 812-0000-0218",
  email: "stay@teduh-escapes.example",
  address: { en: "Jalan Pantai Teduh 18, Pecatu, Badung, Bali 80361", id: "Jalan Pantai Teduh 18, Pecatu, Badung, Bali 80361" },
};

export const ui = {
  demo: {
    en: "Demo website. Teduh Escapes is a fictional resort.",
    id: "Situs demo. Teduh Escapes adalah resor fiktif.",
  },
  skip: { en: "Skip to content", id: "Langsung ke isi" },
  book: { en: "Book a stay", id: "Pesan menginap" },
  menu: { en: "Menu", id: "Menu" },
  close: { en: "Close menu", id: "Tutup menu" },
  whatsapp: { en: "Ask on WhatsApp", id: "Tanya lewat WhatsApp" },
  waHello: {
    en: "Hello Teduh Escapes, I would like to ask about a stay.",
    id: "Halo Teduh Escapes, saya ingin bertanya tentang menginap.",
  },
  perNight: { en: "per night", id: "per malam" },
  from: { en: "from", id: "mulai" },
  home: { en: "Teduh Escapes home", id: "Beranda Teduh Escapes" },
} satisfies Record<string, Text>;
