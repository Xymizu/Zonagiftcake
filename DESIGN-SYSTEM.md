# Zona Gift Cake — Design System & Website

> Company profile mini store kue di Majalaya, Kab. Bandung.
> **Warm · Elegant · Appetizing.** Foto produk = elemen visual utama.

_Made with love for your special day._

---

## Catatan

### Sumber data
JSON hasil scraping publik: Instagram `@zonagiftcake_bdg` & `@katalogzonagiftcake`, TikTok `@zonagiftcake_bdg`, Google Maps. Nama produk, harga, alamat, dan kontak tidak diubah.

### Perlu konfirmasi pemilik
Jam buka berbeda antar sumber (bio IG "buka 11.00, Minggu libur" · Maps tutup 18.00 · poster soft opening 08.30–18.30) — desain memakai **Senin–Sabtu 11.00–18.00**. PO H-1 (bio) vs booking custom min. H-4 (katalog).

### Placeholder (garis putus-putus rose)
Kutipan testimoni, cerita & tahun berdiri, nama pemilik, foto Bento Cake & Brownies, daftar ukuran/harga per ukuran, embed Google Maps. **Jangan diisi dengan data karangan.**

### Privasi & aset
Foto berwajah anak pelanggan tidak dipakai. Logo = foto profil IG 150px — minta file HD/vektor. Harga Cheesekut (± Rp17.000) berasal dari ulasan pihak ketiga.

---

## Warna

Token semantik (koleksi **"Color"**) mengacu ke palet **"Primitives"**. Selalu gunakan token semantik di desain & kode.

### Palet Primitives

| Token | Hex |
| --- | --- |
| `cocoa/900` | `#2E1E14` |
| `cocoa/800` | `#3F2A1D` |
| `cocoa/700` | `#5B3B28` |
| `cocoa/500` | `#7E5B46` |
| `cocoa/300` | `#C9B3A2` |
| `cream/50` | `#FFFCF8` |
| `cream/100` | `#FAF4EC` |
| `cream/200` | `#F3E8DB` |
| `cream/300` | `#E8D8C6` |
| `blush/100` | `#FBEDEB` |
| `blush/200` | `#F2D3D0` |
| `rose/500` | `#C2697A` |
| `rose/600` | `#A34E5C` |
| `berry/600` | `#B23A3F` |
| `green/600` | `#1E7D4E` |
| `green/700` | `#16633D` |
| `white` | `#FFFFFF` |

### Token Semantik

| Token semantik | Primitives | Hex | Kegunaan |
| --- | --- | --- | --- |
| `color/bg/page` | `cream/50` | `#FFFCF8` | Latar halaman |
| `color/bg/section` | `cream/100` | `#FAF4EC` | Latar section |
| `color/bg/subtle` | `cream/200` | `#F3E8DB` | Latar halus |
| `color/bg/accent` | `blush/100` | `#FBEDEB` | Latar aksen |
| `color/bg/inverse` | `cocoa/800` | `#3F2A1D` | Latar gelap (footer) |
| `color/surface/card` | `white` | `#FFFFFF` | Permukaan kartu |
| `color/text/primary` | `cocoa/900` | `#2E1E14` | Teks utama |
| `color/text/secondary` | `cocoa/500` | `#7E5B46` | Teks sekunder |
| `color/text/inverse` | `cream/50` | `#FFFCF8` | Teks di atas gelap |
| `color/text/accent` | `rose/600` | `#A34E5C` | Teks aksen |
| `color/text/muted-inverse` | `cocoa/300` | `#C9B3A2` | Teks redup di gelap |
| `color/border/default` | `cream/300` | `#E8D8C6` | Border default |
| `color/border/strong` | `cocoa/300` | `#C9B3A2` | Border tegas |
| `color/action/primary` | `cocoa/700` | `#5B3B28` | Aksi utama |
| `color/action/primary-hover` | `cocoa/900` | `#2E1E14` | Aksi utama (hover) |
| `color/action/secondary-hover` | `cream/200` | `#F3E8DB` | Aksi sekunder (hover) |
| `color/action/whatsapp` | `green/600` | `#1E7D4E` | Aksi WhatsApp |
| `color/action/whatsapp-hover` | `green/700` | `#16633D` | Aksi WhatsApp (hover) |
| `color/accent/rose` | `rose/500` | `#C2697A` | Aksen rose |
| `color/accent/blush` | `blush/200` | `#F2D3D0` | Aksen blush |
| `color/accent/berry` | `berry/600` | `#B23A3F` | Aksen berry |

---

## Tipografi

**Playfair Display** (judul) · **Pinyon Script** (aksen, maks. 1 per section) · **DM Sans** (teks & UI). Mobile memakai skala `Mobile/*`.

| Style | Font | Ukuran | Catatan |
| --- | --- | --- | --- |
| `Desktop/Display` | Playfair Display Regular | 72px | Letter-spacing -1.5 |
| `Desktop/H1` | Playfair Display Regular | 56px | Letter-spacing -1 |
| `Desktop/H2` | Playfair Display Regular | 44px | Letter-spacing -0.5 |
| `Desktop/H3` | Playfair Display Medium | 28px | |
| `Desktop/H4` | Playfair Display Medium | 22px | |
| `Mobile/Display` | Playfair Display Regular | 42px | Letter-spacing -0.8 |
| `Mobile/H1` | Playfair Display Regular | 36px | Letter-spacing -0.5 |
| `Mobile/H2` | Playfair Display Regular | 30px | Letter-spacing -0.3 |
| `Mobile/H3` | Playfair Display Medium | 22px | |
| `Accent/Script L` | Pinyon Script Regular | 44px | |
| `Accent/Script M` | Pinyon Script Regular | 30px | |
| `Body/L` | DM Sans Regular | 18px | Line-height 160% |
| `Body/M` | DM Sans Regular | 16px | Line-height 160% |
| `Body/S` | DM Sans Regular | 14px | Line-height 155% |
| `Label/M` | DM Sans Medium | 15px | |
| `Label/S` | DM Sans Medium | 13px | |
| `Overline` | DM Sans SemiBold | 12px | UPPER, letter-spacing 14% |
| `Button/L` | DM Sans SemiBold | 16px | Letter-spacing 0.2 |
| `Button/M` | DM Sans SemiBold | 14px | Letter-spacing 0.2 |
| `Price` | DM Sans Bold | 18px | |

---

## Spacing & Radius

Skala **4/8**. Section padding vertikal: **Desktop 112 · Tablet 88 · Mobile 64**. Radius kartu **24**, foto **24–32**, tombol & chip **full**.

### Spacing scale

| Token | Nilai |
| --- | --- |
| `spacing/2xs` | 4 |
| `spacing/xs` | 8 |
| `spacing/sm` | 12 |
| `spacing/md` | 16 |
| `spacing/lg` | 24 |
| `spacing/xl` | 32 |
| `spacing/2xl` | 48 |
| `spacing/3xl` | 64 |
| `spacing/4xl` | 96 |
| `spacing/5xl` | 128 |

### Radius scale

| Token | Nilai |
| --- | --- |
| `radius/sm` | 8 |
| `radius/md` | 16 |
| `radius/lg` | 24 |
| `radius/xl` | 32 |
| `radius/full` | 999 |

---

## Aturan Responsif

Grid kolom tersimpan (tersembunyi) di setiap frame layar — tampilkan dengan **Ctrl/Cmd + Shift + 4**.

### Desktop · 1440
12 kolom · gutter 24 · margin 80 · konten 1280. Navbar penuh + CTA WhatsApp. Grid produk 4 kolom (302px). Hero 2 kolom: teks 560 + kolase foto.

### Tablet · 768
8 kolom · gutter 24 · margin 40 · konten 688. Navbar: logo + CTA + tombol menu (overlay). Grid produk 2 kolom. Hero bertumpuk.

### Mobile · 390
4 kolom · gutter 16 · margin 20 · konten 350. Navbar: logo + tombol menu. Produk 1 kolom / carousel geser horizontal. Tombol utama full-width. FAB WhatsApp tetap di kanan bawah.
