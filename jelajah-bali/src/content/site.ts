import type { Text } from "@/lib/i18n";
import { stories } from "./stories";

export const brand = "Jelajah Bali";
export const routes = ["/", "/destinations", "/packages", "/plan", ...stories.map((s) => `/stories/${s.slug}`)];

export const nav: { path: string; label: Text }[] = [
  { path: "/destinations", label: { en: "Destinations", id: "Destinasi" } },
  { path: "/packages", label: { en: "Tour packages", id: "Paket wisata" } },
  { path: "/#stories", label: { en: "Stories", id: "Cerita" } },
];

export const contact = {
  phone: "+62 361 0000 455",
  whatsapp: "+62 813-0000-0455",
  email: "halo@jelajahbali.example",
  address: "Jalan Raya Penestanan 00, Ubud, Gianyar, Bali 80571",
};

export const ui = {
  demo: { en: "Demo website. Jelajah Bali is a fictional travel company.", id: "Situs demo. Jelajah Bali adalah perusahaan wisata fiktif." },
  skip: { en: "Skip to content", id: "Langsung ke isi" },
  plan: { en: "Plan my trip", id: "Rancang liburan" },
  menu: { en: "Menu", id: "Menu" },
  close: { en: "Close menu", id: "Tutup menu" },
  whatsapp: { en: "Ask on WhatsApp", id: "Tanya di WhatsApp" },
  waHello: { en: "Hello Jelajah Bali, I would like to ask about a trip.", id: "Halo Jelajah Bali, saya mau tanya soal liburan." },
  home: { en: "Jelajah Bali home", id: "Beranda Jelajah Bali" },
  day: { en: "day", id: "hari" },
  days: { en: "days", id: "hari" },
  person: { en: "per person", id: "per orang" },
  enquire: { en: "Enquire", id: "Tanyakan" },
} satisfies Record<string, Text>;

export const dayCount = (n: number, lang: "en" | "id") => `${n} ${n === 1 ? ui.day[lang] : ui.days[lang]}`;
