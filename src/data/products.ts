import type { ImageMetadata } from "astro";
import photos from "./photos.json";
import { resolveImage } from "./resolvePhoto";

export interface ProductGalleryImage {
  src: ImageMetadata;
  alt: string;
}

export interface ProductTerm {
  icon: string;
  label: string;
  value: string;
}

export interface ProductItem {
  slug: string;
  category: string;
  title: string;
  description: string;
  longDescription: string;
  price: string;
  priceNote: string;
  badge?: string;
  image: ImageMetadata;
  gallery: ProductGalleryImage[];
  variantLabel?: string;
  variants?: string[];
  variantNotesTitle?: string;
  variantNotes?: string[];
  terms: ProductTerm[];
  checklist: string[];
  relatedSlugs: string[];
}

type MenuPhotoKey = keyof typeof photos.menu;

function media(slug: MenuPhotoKey) {
  const entry = photos.menu[slug];
  return {
    image: resolveImage(entry.image),
    gallery: entry.gallery.map((g) => ({
      src: resolveImage(g.file),
      alt: g.alt,
    })),
  };
}

const defaultTerms: ProductTerm[] = [
  { icon: "calendar", label: "Pemesanan", value: "Booking minimal H-4 via WhatsApp" },
  { icon: "gift", label: "Cake topper", value: "Pesan minimal H-5" },
  { icon: "truck", label: "Pengiriman", value: "Antar se-Bandung Raya" },
];

const preOrderTerms: ProductTerm[] = [
  { icon: "calendar", label: "Pemesanan", value: "Pre-order minimal H-1 via WhatsApp" },
  { icon: "store", label: "Ambil di toko", value: "Senin–Sabtu · 11.00–18.00" },
  { icon: "truck", label: "Pengiriman", value: "Antar se-Bandung Raya" },
];

const cakeChecklist = [
  "Tema / foto referensi",
  "Ukuran kue",
  "Tulisan di atas kue",
  "Tanggal & jam ambil atau antar",
];

const quickChecklist = [
  "Pilihan menu & jumlah",
  "Tulisan ucapan (jika ada)",
  "Tanggal & jam ambil atau antar",
];

export const products: ProductItem[] = [
  {
    slug: "custom-cake",
    category: "Custom Cake",
    title: "Custom Cake",
    description:
      "Full decor cream, bebas request tema, warna, dan tulisan. Ukuran 14–20 cm, 1 atau 2 layer.",
    longDescription:
      "Kue custom dengan tema, desain, warna, dan tulisan sesuai permintaanmu — untuk ulang tahun, anniversary, wedding, atau kejutan spesial.",
    price: "Mulai Rp75.000",
    priceNote:
      "Harga cake untuk full decor cream; topper, pita, stroberi, cokelat, dan aksesori lain dihitung terpisah.",
    badge: "Booking min. H-4",
    ...media("custom-cake"),
    variantLabel: "Pilih ukuran (diameter)",
    variants: ["14 cm", "16 cm", "20 cm"],
    variantNotesTitle: "Harga per ukuran (full decor cream)",
    variantNotes: [
      "14 cm · 2 layer — Rp95.000",
      "16 cm · 1 layer — Rp75.000",
      "16 cm · 2 layer — Rp130.000",
      "20 cm · 1 layer — Rp105.000",
      "20 cm · 2 layer — Rp195.000",
    ],
    terms: defaultTerms,
    checklist: cakeChecklist,
    relatedSlugs: ["cake-2-tier", "italian-cake", "cupcake-karakter", "paket-happy"],
  },
  {
    slug: "cake-2-tier",
    category: "Custom Cake",
    title: "Cake 2 Tier",
    description: "Kue bertingkat: bawah 14–20 cm, atas 10–14 cm.",
    longDescription:
      "Kue custom 2 tingkat untuk ulang tahun spesial, lamaran, atau acara keluarga. Bebas request warna, tema, dan tulisan.",
    price: "Rp130.000–270.000",
    priceNote:
      "Harga tergantung kombinasi ukuran bawah dan atas untuk full decor cream; aksesori tambahan dihitung terpisah.",
    ...media("cake-2-tier"),
    variantLabel: "Pilih kombinasi ukuran",
    variants: ["14 + 10 cm", "16 + 10 cm", "20 + 14 cm"],
    variantNotesTitle: "Keterangan ukuran",
    variantNotes: [
      "Tier bawah: 14–20 cm",
      "Tier atas: 10–14 cm",
      "Kisaran harga: Rp130.000–270.000",
    ],
    terms: defaultTerms,
    checklist: cakeChecklist,
    relatedSlugs: ["custom-cake", "italian-cake", "cake-long", "paket-happy"],
  },
  {
    slug: "bento-cake",
    category: "Custom Cake",
    title: "Bento Cake",
    description: "Kue mini 10 cm dalam box, pas untuk kejutan kecil.",
    longDescription:
      "Bento cake ukuran 10 cm dikemas rapi dalam lunch box dengan dekorasi cream dan tulisan singkat sesuai keinginan.",
    price: "Rp45.000",
    priceNote: "Sudah termasuk box bento. Tambahan topper atau aksesori khusus dikonfirmasi ke admin.",
    ...media("bento-cake"),
    variantLabel: "Pilih ukuran",
    variants: ["10 cm (Bento Box)"],
    terms: defaultTerms,
    checklist: cakeChecklist,
    relatedSlugs: ["mini-cake", "custom-cake", "paket-happy", "cupcake"],
  },
  {
    slug: "mini-cake",
    category: "Custom Cake",
    title: "Mini Cake",
    description: "Kue mini 10 cm dengan dekor cream.",
    longDescription:
      "Kue mini diameter 10 cm dengan dekorasi full cream yang cantik untuk hadiah ulang tahun, wisuda, atau ucapan terima kasih.",
    price: "Rp50.000",
    priceNote: "Harga untuk full decor cream diameter 10 cm.",
    ...media("mini-cake"),
    variantLabel: "Pilih ukuran",
    variants: ["10 cm"],
    terms: defaultTerms,
    checklist: cakeChecklist,
    relatedSlugs: ["bento-cake", "custom-cake", "paket-happy", "cupcake-karakter"],
  },
  {
    slug: "cake-long",
    category: "Custom Cake",
    title: "Cake Long",
    description: "Kue panjang 45 × 25 cm untuk acara ramai-ramai.",
    longDescription:
      "Kue ukuran panjang 45 × 25 cm yang pas untuk acara kantor, syukuran, ulang tahun bersama teman, atau perayaan keluarga besar.",
    price: "Rp240.000",
    priceNote: "Ukuran 45 × 25 cm full decor cream; topper dan hiasan tambahan dihitung terpisah.",
    ...media("cake-long"),
    variantLabel: "Pilih ukuran",
    variants: ["45 × 25 cm"],
    terms: defaultTerms,
    checklist: cakeChecklist,
    relatedSlugs: ["custom-cake", "cake-2-tier", "italian-cake", "brownies-cake"],
  },
  {
    slug: "italian-cake",
    category: "Italian & Wedding",
    title: "Italian Cake",
    description:
      "Tersedia 3 model: classic dan custom. Sponge lembut, cream, dan stroberi segar.",
    longDescription:
      "Italian Cake dengan sponge lembut, lapisan cream ringan, dan taburan stroberi segar. Tersedia 3 pilihan model — classic maupun custom untuk wedding dan acara spesial.",
    price: "Tanya admin",
    priceNote: "Harga menyesuaikan model (classic / custom) dan ukuran yang dipilih.",
    ...media("italian-cake"),
    variantLabel: "Pilih model",
    variants: ["Model Classic", "Model Custom"],
    terms: defaultTerms,
    checklist: cakeChecklist,
    relatedSlugs: ["custom-cake", "cake-2-tier", "cake-long", "hampers-spesial"],
  },
  {
    slug: "paket-happy",
    category: "Cupcake",
    title: "Paket Happy",
    description: "Cake 10 cm + 2 cupcake dalam satu box.",
    longDescription:
      "Paket hemat berisi 1 mini cake diameter 10 cm dan 2 cupcake dengan tema senada dalam satu box cantik.",
    price: "Rp75.000",
    priceNote: "Isi 1 cake 10 cm + 2 cupcake dekor cream.",
    ...media("paket-happy"),
    variantLabel: "Isi paket",
    variants: ["Cake 10 cm + 2 Cupcake"],
    terms: defaultTerms,
    checklist: cakeChecklist,
    relatedSlugs: ["bento-cake", "mini-cake", "cupcake", "cupcake-in-tray"],
  },
  {
    slug: "cupcake",
    category: "Cupcake",
    title: "Cupcake",
    description: "Isi 6 pcs dengan dekor cream dalam box.",
    longDescription:
      "Set berisi 6 pcs cupcake lembut dengan dekorasi cream custom warna dan tema, dikemas dalam box.",
    price: "Rp60.000",
    priceNote: "Harga untuk 1 box isi 6 pcs dekor cream standar.",
    ...media("cupcake"),
    variantLabel: "Pilih kemasan",
    variants: ["Box isi 6 pcs"],
    terms: defaultTerms,
    checklist: cakeChecklist,
    relatedSlugs: ["cupcake-in-tray", "cupcake-karakter", "paket-happy", "bento-cake"],
  },
  {
    slug: "cupcake-in-tray",
    category: "Cupcake",
    title: "Cupcake in Tray",
    description: "Isi 6 pcs dalam tray, bisa ditambah tulisan ucapan.",
    longDescription:
      "Cupcake isi 6 pcs yang ditata dalam tray sehingga lebih rapi dan bisa ditambahkan tulisan ucapan di bagian atasnya.",
    price: "Rp65.000",
    priceNote: "Harga untuk 1 tray isi 6 pcs termasuk dekor cream dan tulisan ucapan.",
    ...media("cupcake-in-tray"),
    variantLabel: "Pilih kemasan",
    variants: ["Tray isi 6 pcs"],
    terms: defaultTerms,
    checklist: cakeChecklist,
    relatedSlugs: ["cupcake", "cupcake-karakter", "paket-happy", "custom-cake"],
  },
  {
    slug: "cupcake-karakter",
    category: "Cupcake",
    title: "Cupcake Karakter",
    description: "Cupcake berhias karakter hewan lucu. Harga per pcs.",
    longDescription:
      "Cupcake dengan hiasan karakter hewan menggemaskan — cocok untuk hadiah anak-anak, goodie bag, atau pelengkap meja ulang tahun.",
    price: "Rp13.000",
    priceNote: "Harga per pcs. Bisa pesan satuan maupun dalam jumlah banyak.",
    ...media("cupcake-karakter"),
    variantLabel: "Pilih jumlah",
    variants: ["Satuan (per pcs)", "Isi 6 pcs"],
    terms: preOrderTerms,
    checklist: quickChecklist,
    relatedSlugs: ["cupcake", "cupcake-in-tray", "paket-happy", "mini-cake"],
  },
  {
    slug: "brownies-cake",
    category: "Brownies & Dessert",
    title: "Brownies Cake",
    description: "Ukuran 16 cm Rp85.000 · 20 cm Rp115.000.",
    longDescription:
      "Brownies lembut berlapis yang bisa didekorasi sebagai kue ulang tahun atau sajian acara spesial.",
    price: "Rp85.000–115.000",
    priceNote: "Pilih ukuran 16 cm atau 20 cm.",
    ...media("brownies-cake"),
    variantLabel: "Pilih ukuran",
    variants: ["16 cm", "20 cm"],
    variantNotesTitle: "Harga per ukuran",
    variantNotes: ["16 cm — Rp85.000", "20 cm — Rp115.000"],
    terms: defaultTerms,
    checklist: cakeChecklist,
    relatedSlugs: ["fudgy-brownies", "cheesekut", "custom-cake", "cake-long"],
  },
  {
    slug: "fudgy-brownies",
    category: "Brownies & Dessert",
    title: "Fudgy Brownies",
    description: "Brownies fudgy padat dan nyoklat dalam box.",
    longDescription:
      "Fudgy brownies dengan tekstur padat, shiny crust, dan rasa cokelat pekat dalam kemasan box siap dibawa untuk hantaran maupun camilan keluarga.",
    price: "Rp110.000",
    priceNote: "Dikemas dalam box.",
    ...media("fudgy-brownies"),
    variantLabel: "Kemasan",
    variants: ["1 Box"],
    terms: preOrderTerms,
    checklist: quickChecklist,
    relatedSlugs: ["brownies-cake", "cheesekut", "roti-garlic-blueberry", "hampers-spesial"],
  },
  {
    slug: "cheesekut",
    category: "Brownies & Dessert",
    title: "Cheesekut",
    description:
      "5 varian: Tiramisu Almond, Strawberry, Choco Oreo, Blueberry, Greentea Almond.",
    longDescription:
      "Dessert cup cheesekut creamy dengan 5 pilihan rasa favorit — selalu ready stock setiap mini store buka.",
    price: "Rp17.000/pcs",
    priceNote: "Ready stock setiap store buka (Senin–Sabtu 11.00–18.00).",
    badge: "Ready tiap store buka",
    ...media("cheesekut"),
    variantLabel: "Pilih varian rasa",
    variants: ["Tiramisu Almond", "Strawberry", "Choco Oreo", "Blueberry", "Greentea Almond"],
    terms: [
      { icon: "store", label: "Ketersediaan", value: "Ready stock setiap store buka" },
      { icon: "clock", label: "Jam buka", value: "Senin–Sabtu · 11.00–18.00" },
      { icon: "truck", label: "Pengiriman", value: "Antar se-Bandung Raya" },
    ],
    checklist: quickChecklist,
    relatedSlugs: ["fudgy-brownies", "brownies-cake", "roti-garlic-blueberry", "cupcake-karakter"],
  },
  {
    slug: "roti-garlic-blueberry",
    category: "Roti",
    title: "Roti Garlic & Blueberry",
    description: "Garlic bread dan blueberry crumble, gurih dan manis.",
    longDescription:
      "Pilihan roti hangat dari etalase mini store: garlic bread yang gurih dan wangi mentega bawang, serta blueberry crumble yang manis lembut.",
    price: "Rp13.000",
    priceNote: "Harga per pcs. Bisa pilih varian Garlic atau Blueberry.",
    ...media("roti-garlic-blueberry"),
    variantLabel: "Pilih varian",
    variants: ["Garlic Bread", "Blueberry Crumble"],
    terms: preOrderTerms,
    checklist: quickChecklist,
    relatedSlugs: ["cheesekut", "fudgy-brownies", "cupcake-karakter", "hampers-spesial"],
  },
  {
    slug: "hampers-spesial",
    category: "Hampers",
    title: "Hampers Spesial",
    description:
      "Rutin launching tiap tahun: hampers Hari Raya, Hari Guru, dan Hari Ibu.",
    longDescription:
      "Paket hampers edisi musiman yang rutin dibuka setiap momen Hari Raya, Hari Guru, dan Hari Ibu dengan kemasan spesial dan kuota terbatas.",
    price: "Info saat launching",
    priceNote: "Daftar tunggu & info slot edisi terbaru dikonfirmasi langsung ke admin WhatsApp.",
    badge: "Edisi event",
    ...media("hampers-spesial"),
    variantLabel: "Pilih edisi",
    variants: ["Hari Raya", "Hari Guru", "Hari Ibu"],
    terms: [
      { icon: "calendar", label: "Pemesanan", value: "Pre-order sesuai jadwal launching" },
      { icon: "gift", label: "Kemasan", value: "Sudah termasuk box & kartu ucapan" },
      { icon: "truck", label: "Pengiriman", value: "Antar se-Bandung Raya" },
    ],
    checklist: quickChecklist,
    relatedSlugs: ["italian-cake", "fudgy-brownies", "custom-cake", "paket-happy"],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return products.find((p) => p.slug === slug);
}
