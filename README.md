# Portal Resmi Pemerintah Kabupaten Sinjai

Website resmi Pemerintah Kabupaten Sinjai berbasis Nuxt 3 dan Tailwind CSS untuk menyajikan dokumen publik PPID, layanan digital, program prioritas, dan kontak darurat.

## Fitur Utama

- Portal berita daerah, direktori layanan digital, dan kontak darurat 24 jam
- Arsip dokumen publik PPID dengan pencarian, filter, dan pratinjau berkas
- Publikasi visi, misi, serta lima pilar program prioritas daerah
- Integrasi widget aksesibilitas web, tautan pengaduan SP4N LAPOR, dan peta peluang investasi
- Optimasi SEO dengan JSON-LD, Open Graph, dan sitemap dinamis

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
```
