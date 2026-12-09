import type { ImageMetadata } from "astro";

const modules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/product/**/*.{webp,jpg,jpeg,png}",
  { eager: true },
);

export function resolvePhoto(relativePath: string): string {
  const normalized = relativePath.replace(/^\/+/, "");
  const key = `../assets/product/${normalized}`;
  const mod = modules[key];
  if (!mod) {
    throw new Error(`Foto tidak ditemukan di src/assets/product/: "${relativePath}"`);
  }
  return mod.default.src;
}
