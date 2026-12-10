/** Data bisnis tunggal — dipakai untuk meta tag & structured data (JSON-LD). */
export const SITE = {
  name: "Zona Gift Cake",
  url: "https://zonagiftcake.my.id",
  locale: "id_ID",
  description:
    "Custom cake, italian wedding cake, dessert, roti, dan hampers dari mini store Zona Gift Cake, depan SMAN 1 Majalaya, Kab. Bandung.",
  phone: "+62-882-0014-56760",
  whatsapp: "https://wa.me/62882001456760",
  address: {
    streetAddress: "Jl. Panyadap (depan SMAN 1 Majalaya)",
    addressLocality: "Solokanjeruk",
    addressRegion: "Jawa Barat",
    postalCode: "40376",
    addressCountry: "ID",
  },
  geo: { latitude: -7.0297363, longitude: 107.7686517 },
  maps: "https://www.google.com/maps/search/?api=1&query=-7.0297363,107.7686517",
  priceRange: "Rp13.000–Rp270.000",
  sameAs: [
    "https://instagram.com/zonagiftcake_bdg",
    "https://instagram.com/katalogzonagiftcake",
    "https://tiktok.com/@zonagiftcake_bdg",
  ],
} as const;

export const BUSINESS_ID = `${SITE.url}/#bakery`;

/** Ubah path relatif menjadi URL absolut di domain produksi. */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).href;
}
