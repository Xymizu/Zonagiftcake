# UI.md — Template Prompt Figma per Tahap

> Kerangka prompt **kosong** (isi `{...}`) untuk membangun UI lengkap di Figma via FigCraft.
> Tiap tahap: **Template** (salin & isi) + **Contoh** (ilustrasi terisi).
> Prinsip: token-first → component-first → lint/verify di akhir.

---

## Tahap 0 — Discovery & Content Inventory

**Template**
```
Bantu susun content inventory untuk {nama_bisnis} ({industri}, {kota}).
Sumber: {instagram/tiktok/maps/poster}.

Output tabel: [Section | Konten wajib | Sumber | Status]
Status: ada | perlu konfirmasi | placeholder.

Tandai data yang TIDAK boleh dikarang: {daftar_data_sensitif}.
Ringkas {n} asumsi yang harus dikonfirmasi pemilik.
```

**Contoh**
```
Bantu susun content inventory untuk Zona Gift Cake (toko kue, Majalaya, Bandung).
Sumber: Instagram @zonagiftcake_bdg, TikTok @zonagiftcake_bdg, Google Maps.

Output tabel: [Section | Konten wajib | Sumber | Status].
Tandai sebagai placeholder: testimoni, tahun berdiri, foto Bento Cake, harga per ukuran.
Ringkas 3 asumsi yang harus dikonfirmasi pemilik (mis. jam buka).
```

---

## Tahap 1 — Foundations (Design Tokens)

**Template**
```
get_mode dulu. Siapkan fondasi design system {nama_bisnis}. Mood: {mood}.
1) Primitives: {kelompok_warna} + hex.
2) Semantic tokens memetakan ke primitives: {bg, surface, text, border, action, accent}.
3) Text styles: {font_judul}/{font_aksen}/{font_body} + skala {display..body..label}.
4) Spacing scale {nilai}; radius {nilai}; effect {shadow/blur}.
Pakai variable Figma, tanpa hex hardcode. Tampilkan proposal token dulu, tunggu konfirmasi.
```

**Contoh**
```
get_mode dulu. Fondasi design system Zona Gift Cake. Mood: warm, elegant, appetizing.
1) Primitives: cocoa/cream/blush/rose/berry/green + hex.
2) Semantic: bg/page, surface/card, text/primary|secondary|inverse, border/default|strong, action/primary|whatsapp, accent/rose|blush.
3) Text styles: Playfair Display / Pinyon Script / DM Sans — Desktop/Display 72, H1 56, H2 44, Body/M 16, Label/S 13, Overline 12.
4) Spacing 4..128; radius 8..999; shadow-float.
Pakai variable, tanpa hex hardcode. Tampilkan proposal dulu.
```

---

## Tahap 2 — Komponen Atomik

**Template**
```
Buat komponen dasar sebagai variant set (token-first):
- {Button}: variant {..} × size {..}, property {Label/Icon}.
- {Input}: state {default/focused/error/disabled}.
- {SectionHeader}: property {overline/title/description}, align {left/center}.
- {Icon wrapper}: size {..}.
Batch creation. Lint tiap komponen. Tampilkan proposal dulu.
```

**Contoh**
```
Buat komponen dasar sebagai variant set (token-first):
- Button: variant {primary, secondary, ghost, whatsapp} × size {L, M}.
- Input: state {default, focused, error, disabled}.
- SectionHeader: align {left, center}, property overline/title/description.
- Icon wrapper: size {20, 24}.
Batch creation. Lint tiap komponen. Tampilkan proposal dulu.
```

---

## Tahap 3 — Komponen Domain (Kartu & Baris)

**Template**
```
Buat komponen domain dari atom di atas (auto-layout + named properties):
- {Card}: elemen {image/title/desc/price/badge}.
- {Testimonial}: {quote/nama/sumber/rating}.
- {ListRow}: {icon/label/value}.
- {Navbar} & {Footer}.
Pakai token semantic. Lint tiap komponen. Tampilkan proposal dulu.
```

**Contoh**
```
Buat komponen domain (auto-layout + properties):
- ProductCard: image 4:5, category, title, description, price, badge opsional.
- TestimonialCard: quote, avatar, nama, sumber, rating 5.
- InfoRow: icon, label, value, link opsional.
- Navbar (desktop) + Footer (bg-inverse).
Lint tiap komponen. Tampilkan proposal dulu.
```

---

## Tahap 4 — Komposisi Halaman (Desktop)

**Template**
```
Susun halaman {nama} di frame {lebar}: {n} kolom, gutter {x}, margin {y}, konten {z}.
Section: {daftar_section_berurutan}.
Rakit dari komponen + bind token, jangan hardcode. Selesai: verify_design + export_image.
```

**Contoh**
```
Susun Beranda di frame 1440: 12 kolom, gutter 24, margin 80, konten 1280.
Section: Navbar, Hero (2 kolom teks 560 + kolase foto), Menu Favorit (grid 4), Kenapa Kami, Galeri (6), Cerita, Testimoni (stats 4 + cards 3), Lokasi (info + map), CTA band, Footer.
Rakit dari komponen + bind token. verify_design + export_image.
```

---

## Tahap 5 — Responsif

**Template**
```
Buat varian responsif dari {halaman}:
- Tablet {lebar}: {kolom/gutter/margin/konten}, {aturan_layout}.
- Mobile {lebar}: {kolom/gutter/margin/konten}, {aturan_layout}.
Cek overflow & touch target ≥ 44px. verify_design + export_image.
```

**Contoh**
```
Buat varian responsif Beranda:
- Tablet 768: 8 kol, margin 40, konten 688; produk 2 kol; hero bertumpuk.
- Mobile 390: 4 kol, margin 20, konten 350; CTA full-width; produk carousel; FAB WhatsApp.
Cek overflow & touch target ≥ 44px. verify_design + export_image.
```

---

## Tahap 6 — States & Edge Cases

**Template**
```
Lengkapi state {komponen}: {default/hover/pressed/focused/disabled}.
Buat content-states: {varian_konten_pendek/panjang/kosong/error/success}.
Data belum pasti → placeholder, jangan dikarang.
```

**Contoh**
```
Lengkapi state Button, Input, CategoryChip, nav link.
Content-states: ProductCard (ready/booking/tanya admin), Testimonial pendek vs panjang, Galeri isi vs kosong, Form Kontak (default/error/success).
Data belum pasti → placeholder garis putus-putus rose.
```

---

## Tahap 7 — QA, Audit & Lint

**Template**
```
Audit + lint semua frame & komponen:
- token: tidak ada hex hardcode
- wcag: kontras ≥ {rasio}, target ≥ {px}
- layout: tidak overflow / frame kosong
- naming: tanpa "Frame 123"
Tampilkan laporan per severity + auto-fix aman, lalu export_image.
```

**Contoh**
```
Audit + lint Beranda (desktop/tablet/mobile):
- token: tidak ada hex hardcode
- wcag: kontras ≥ 4.5:1, target ≥ 44px
- layout: tidak overflow / frame kosong
- naming: tanpa "Frame 123"
Laporan per severity + auto-fix, lalu export_image.
```

---

## Tahap 8 — Handoff & Dokumentasi

**Template**
```
Buat dokumentasi design system {nama} (markdown siap repo):
- Tabel token (semantic → primitive → hex).
- Tabel text style + spacing/radius.
- Aturan grid per breakpoint.
- Daftar komponen + property + varian.
- Catatan placeholder & data perlu konfirmasi.
```

**Contoh**
```
Buat dokumentasi design system Zona Gift Cake (markdown):
- Tabel token semantic → primitive → hex.
- Text style Playfair/Pinyon/DM Sans + spacing/radius.
- Grid 1440/768/390.
- Daftar komponen (Button, ProductCard, TestimonialCard, ...).
- Catatan placeholder & data perlu konfirmasi pemilik.
```

---

## Checklist

- [ ] Tahap 0 — Content inventory
- [ ] Tahap 1 — Tokens + text styles + spacing/radius
- [ ] Tahap 2 — Komponen atomik
- [ ] Tahap 3 — Komponen domain
- [ ] Tahap 4 — Halaman desktop
- [ ] Tahap 5 — Responsif
- [ ] Tahap 6 — State & edge cases
- [ ] Tahap 7 — Lint & audit
- [ ] Tahap 8 — Handoff & dokumentasi
