# Portal Resmi Pemerintah Kabupaten Sinjai

Website resmi Pemerintah Kabupaten Sinjai berbasis Nuxt 3 dan Tailwind CSS untuk menyajikan dokumen publik PPID, layanan digital, program prioritas, dan kontak darurat.

## Fitur Utama

- Portal berita daerah, berita nasional Kemkomdigi, direktori layanan digital, dan kontak darurat 24 jam
- Arsip dokumen publik PPID dengan pencarian, filter, dan pratinjau berkas
- Direktori website resmi OPD, kecamatan, kelurahan, dan desa di `/opd-wilayah`
- Publikasi visi, misi, serta lima pilar program prioritas daerah
- Integrasi widget aksesibilitas web, mode terang/gelap, tautan pengaduan SP4N LAPOR, dan peta peluang investasi
- Metadata JSON-LD, Open Graph, manifest web, dan sitemap dinamis
- Halaman kepatuhan `/kebijakan-privasi` dan `/aksesibilitas`
- Halaman `/profil` (sejarah, wilayah, lambang daerah, pimpinan) dan `/kontak` (alamat, email, jam layanan)

## Prasyarat Sistem

- Node.js 20 atau lebih baru dan npm

## Langkah Instalasi

```bash
npm install
cp .env.example .env
```

## Perintah Operasional Utama

```bash
# Jalankan server pengembangan lokal
npm run dev

# Sinkronkan data sitemap lalu kompilasi produksi
npm run build

# Hasilkan situs statis
npm run generate

# Pratinjau hasil build produksi
npm run preview

# Periksa tipe TypeScript Nuxt
npm run typecheck
```
