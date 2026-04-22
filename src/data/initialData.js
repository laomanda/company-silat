import { buildWhatsAppLink } from "../lib/utils";

export const NAVIGATION = [
  { label: "Beranda", path: "#home" },
  { label: "Mengenai Buku", path: "#about-book" },
  { label: "Akar Sejarah", path: "#historical-roots" },
  { label: "Isi & Filosofi", path: "#philosophy" },
  { label: "Kupas Buku", path: "#preview" },
  { label: "Tiras Pewaris", path: "#audience" }
];

export const WA_PHONE = "6285221202158";
export const WA_MESSAGE = "Halo, saya tertarik untuk memesan buku Silat Klasik. Boleh minta info detailnya?";
export const CTA_LINK = buildWhatsAppLink(WA_PHONE, WA_MESSAGE);

export const CHAPTER_LIST = [
  { id: "ch1", title: "Bab I: Akar Sejarah Tumbuh Kembang", desc: "Menelusuri jejak awal silat di nusantara dari prasasti dan tradisi lisan." },
  { id: "ch2", title: "Bab II: Ragam Aliran dan Karakteristik", desc: "Mengenal berbagai aliran besar dari barat hingga timur Nusantara." },
  { id: "ch3", title: "Bab III: Anatomi Gerak dan Aplikasi", desc: "Membedah struktur gerak, kuda-kuda, dan prinsip biomekanik pertarungan." },
  { id: "ch4", title: "Bab IV: Senjata Pusaka", desc: "Keris, Golok, Karambit, dan senjata tradisi sebagai kepanjangan tangan pesilat." },
  { id: "ch5", title: "Bab V: Dimensi Spiritual dan Kebatinan", desc: "Mengupas konsep tenaga dalam, laku prihatin, dan falsafah hidup pendekar." },
];

export const PLACEHOLDER_QUOTE = {
  text: "Silat bukan semata tentang melukai lawan, melainkan seni menaklukkan diri sendiri sebelum menaklukkan dunia.",
  author: "Pendekar Anonim",
};
