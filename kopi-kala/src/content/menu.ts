import type { Text } from "@/lib/i18n";
import { photos, type Photo } from "./photos";

export const categories = [
  { slug: "starters", name: { en: "Starters", id: "Pembuka" } },
  { slug: "traditional", name: { en: "Traditional Indonesian", id: "Masakan Nusantara" } },
  { slug: "mains", name: { en: "Main course", id: "Hidangan utama" } },
  { slug: "desserts", name: { en: "Desserts", id: "Pencuci mulut" } },
  { slug: "drinks", name: { en: "Beverages", id: "Minuman" } },
] as const satisfies { slug: string; name: Text }[];

export type Category = (typeof categories)[number]["slug"];

export type Dish = {
  slug: string;
  category: Category;
  name: string;
  text: Text;
  price: number;
  photo: Photo;
  spicy?: boolean;
  veg?: boolean;
};

export const dishes: Dish[] = [
  { slug: "sate-ayam", category: "starters", name: "Sate Ayam Madura", price: 68_000, photo: photos.sate, text: { en: "Chicken thigh over coconut charcoal, peanut sauce ground to order.", id: "Paha ayam di atas arang batok, bumbu kacang diulek saat dipesan." } },
  { slug: "tempe", category: "starters", name: "Tempe Bacem Bakar", price: 48_000, photo: photos.tempe, veg: true, text: { en: "House-made tempeh braised in palm sugar and coriander, then grilled.", id: "Tempe buatan sendiri, dibacem gula aren dan ketumbar, lalu dibakar." } },
  { slug: "tahu", category: "starters", name: "Tahu Cabe Garam", price: 46_000, photo: photos.tahu, veg: true, spicy: true, text: { en: "Crisp tofu, fried garlic, salt, and a chilli dip that builds slowly.", id: "Tahu renyah, bawang putih goreng, garam, dan saus cabai yang pedasnya pelan-pelan." } },
  { slug: "martabak", category: "starters", name: "Martabak Telur Bebek", price: 74_000, photo: photos.martabak, text: { en: "Folded crisp pastry with duck egg, minced beef and leek.", id: "Kulit renyah berisi telur bebek, daging sapi cincang, dan daun bawang." } },
  { slug: "nasi-goreng", category: "traditional", name: "Nasi Goreng Kampung", price: 82_000, photo: photos.nasgor, spicy: true, text: { en: "Day-old rice, shrimp paste, bird's eye chilli, and a very hot wok.", id: "Nasi semalam, terasi, cabai rawit, dan wajan yang sangat panas." } },
  { slug: "rendang", category: "traditional", name: "Rendang Delapan Jam", price: 145_000, photo: photos.rendang, spicy: true, text: { en: "Beef shin cooked down in coconut milk for eight hours, until dark and dry.", id: "Sengkel sapi dimasak dalam santan delapan jam, sampai hitam dan kering." } },
  { slug: "soto", category: "traditional", name: "Soto Medan", price: 78_000, photo: photos.soto, text: { en: "Turmeric and coconut broth with chicken, lime, sambal and rice.", id: "Kuah kunyit santan dengan ayam, jeruk nipis, sambal, dan nasi." } },
  { slug: "nasi-campur", category: "traditional", name: "Nasi Campur Kala", price: 98_000, photo: photos.campur, text: { en: "Purple rice in a bamboo tray with six small things. They change daily.", id: "Nasi ungu di tampah bambu dengan enam lauk kecil. Isinya berganti setiap hari." } },
  { slug: "mie-goreng", category: "traditional", name: "Mie Goreng Jawa", price: 76_000, photo: photos.mie, veg: true, text: { en: "Hand-pulled noodles, sweet soy, candlenut and cabbage. Ask for it wet.", id: "Mie tarik, kecap manis, kemiri, dan kol. Bisa juga nyemek." } },
  { slug: "ikan-bakar", category: "mains", name: "Ikan Bakar Jimbaran", price: 185_000, photo: photos.ikan, spicy: true, text: { en: "Whole fish on banana leaf, basted five times with chilli and shrimp paste.", id: "Ikan utuh di atas daun pisang, lima kali diolesi cabai dan terasi." } },
  { slug: "bebek", category: "mains", name: "Bebek Panggang Kecap", price: 195_000, photo: photos.bebek, text: { en: "Duck cured overnight, dried half a day, lacquered with sweet soy.", id: "Bebek dibumbui semalam, dikeringkan setengah hari, dilapisi kecap manis." } },
  { slug: "iga", category: "mains", name: "Iga Bakar Kluwek", price: 210_000, photo: photos.iga, text: { en: "Beef short ribs glazed with black kluwek nut, spring onion on top.", id: "Iga sapi berlapis bumbu kluwek hitam, dengan taburan daun bawang." } },
  { slug: "udang", category: "mains", name: "Gulai Udang", price: 178_000, photo: photos.udang, spicy: true, text: { en: "River prawns in a Padang curry of coconut, lemongrass and torch ginger.", id: "Udang galah dalam gulai Padang dengan santan, serai, dan kecombrang." } },
  { slug: "pisang", category: "desserts", name: "Pisang Goreng Gula Aren", price: 52_000, photo: photos.pisang, veg: true, text: { en: "Fried banana dusted with smoked palm sugar and salt.", id: "Pisang goreng dengan taburan gula aren asap dan garam." } },
  { slug: "mangga", category: "desserts", name: "Puding Santan Mangga", price: 62_000, photo: photos.mangga, veg: true, text: { en: "Harum manis mango under cold coconut pudding.", id: "Mangga harum manis di bawah puding santan dingin." } },
  { slug: "dadar", category: "desserts", name: "Dadar Gulung Pandan", price: 45_000, photo: photos.dadar, veg: true, text: { en: "Pandan crêpes rolled with coconut and palm sugar.", id: "Dadar pandan berisi kelapa dan gula aren." } },
  { slug: "es-kopi", category: "drinks", name: "Es Kopi Susu Kala", price: 42_000, photo: photos.eskopi, veg: true, text: { en: "Double Gayo espresso, fresh milk, palm sugar.", id: "Dua shot espresso Gayo, susu segar, gula aren." } },
  { slug: "v60", category: "drinks", name: "Toraja V60", price: 48_000, photo: photos.v60, veg: true, text: { en: "Single-origin Sapan, poured by hand in four minutes.", id: "Kopi Sapan, diseduh dengan tangan selama empat menit." } },
  { slug: "kunyit", category: "drinks", name: "Susu Kunyit", price: 38_000, photo: photos.jamu, veg: true, text: { en: "Warm turmeric milk with ginger, after the jamu sellers' recipe.", id: "Susu kunyit hangat dengan jahe, dari resep mbok jamu." } },
  { slug: "kopi-susu", category: "drinks", name: "Kopi Susu Panas", price: 38_000, photo: photos.kopisusu, veg: true, text: { en: "The hot one, for people who stay past ten.", id: "Yang panas, untuk yang masih duduk lewat jam sepuluh." } },
];

export const dish = (slug: string) => dishes.find((d) => d.slug === slug)!;

/** Signature dishes with the time each one takes, which is what "kala" means. */
export const signatures: { dish: Dish; minutes: number; time: Text; how: Text }[] = [
  {
    dish: dish("bebek"),
    minutes: 720,
    time: { en: "12 hours", id: "12 jam" },
    how: { en: "Cured from midnight, hung to dry from six in the morning, in the oven when the first guests sit down.", id: "Dibumbui sejak tengah malam, digantung dari jam enam pagi, masuk oven saat tamu pertama duduk." },
  },
  {
    dish: dish("rendang"),
    minutes: 480,
    time: { en: "8 hours", id: "8 jam" },
    how: { en: "Stirred every ten minutes. The coconut milk splits, fries the beef in its own oil, and turns black.", id: "Diaduk setiap sepuluh menit. Santannya pecah minyak, menggoreng dagingnya sendiri, lalu menghitam." },
  },
  {
    dish: dish("iga"),
    minutes: 240,
    time: { en: "4 hours", id: "4 jam" },
    how: { en: "Three and a half hours of low heat, then half an hour of very high heat.", id: "Tiga setengah jam api kecil, lalu setengah jam api besar." },
  },
  {
    dish: dish("sate-ayam"),
    minutes: 40,
    time: { en: "40 minutes", id: "40 menit" },
    how: { en: "Thirty-six to marinate, four on the charcoal. Nobody walks away from the grill.", id: "Tiga puluh enam menit direndam bumbu, empat menit di arang. Tidak ada yang boleh meninggalkan panggangan." },
  },
];
