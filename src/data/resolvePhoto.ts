import type { ImageMetadata } from "astro";

const modules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/product/**/*.{webp,jpg,jpeg,png}",
  { eager: true },
);

/** Metadata gambar dari src/assets/product — dipakai dengan <Image> / getImage() agar dioptimasi. */
export function resolveImage(relativePath: string): ImageMetadata {
  const normalized = relativePath.replace(/^\/+/, "");
  const key = `../assets/product/${normalized}`;
  const mod = modules[key];
  if (!mod) {
    throw new Error(`Foto tidak ditemukan di src/assets/product/: "${relativePath}"`);
  }
  return mod.default;
}

/** URL file asli (tanpa optimasi). Gunakan resolveImage() untuk tampilan di halaman. */
export function resolvePhoto(relativePath: string): string {
  return resolveImage(relativePath).src;
}
