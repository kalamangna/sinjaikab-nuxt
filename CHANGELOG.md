# Changelog

Semua perubahan penting pada proyek ini dicatat di sini.

Format ini berpedoman pada [Keep a Changelog](https://keepachangelog.com/id/1.0.0/), dan penomoran versi mengikuti [Semantic Versioning](https://semver.org/lang/id/).

## [Unreleased]

### Diubah
- **Penggantian Route & Label ke `OPD & Wilayah` (`/opd-wilayah`, `pages/opd-wilayah.vue`, `data/opd-wilayah.ts`, `nuxt.config.ts`, `server/routes/sitemap.xml.ts`)**: Memindahkan `pages/instansi.vue` dan `data/instansi.ts` ke `/opd-wilayah` dengan redirect `301` dari `/instansi`. Menyeragamkan seluruh judul, breadcrumb, `aria-label`, dan sitemap ke `OPD & Wilayah`, menyingkat subjudul menjadi `Website resmi OPD, kecamatan, kelurahan, dan desa.`, mengganti istilah `"Unit"` dan `"Induk"` dengan bahasa warga, serta merapikan teks kondisi kosong dan catatan kaki.
- **Penyederhanaan Menu `Navbar.vue`**: Menghapus dua menu anchor (`Data & Investasi` dan `Layanan Digital`) beserta kode scroll-spy yang tidak terpakai sehingga tersisa tiga halaman penuh (`Beranda`, `Informasi Publik`, `OPD & Wilayah`) dengan ruang `text-sm gap-6 xl:gap-8`, serta memperbarui URL `PPID` di utility bar dari `ppidkab.sinjaikab.go.id` ke `https://ppid.sinjaikab.go.id/`.
- **Penyesuaian Responsif & Cetak `/opd-wilayah` (`pages/opd-wilayah.vue`)**: Menyembunyikan kolom `Kecamatan` pada tab `OPD` dan `Kecamatan`, menambahkan pengisi dekoratif `UiHeritageVector` (`karampuang`, `tongke-tongke`, `pulau-sembilan`) pada slot ganjil tablet `2` kolom tanpa menduplikasi `balangnipa`, mengubah strip tab mobile ke `flex-wrap` (`px-3 sm:px-4`), menyusun ulang bilah filter `640–1023px`, serta menambahkan `break-inside-avoid` dan pembersihan gaya tautan mode cetak.
- **Penghapusan Tautan WebMon dari Tampilan `/opd-wilayah`**: Menghapus tautan `Pantau status website di WebMon Sinjai` di hero dan tautan kaki halaman; catatan kaki kini menyebut tanggal snapshot dan arti label `Belum tersedia`.
- **Dokumentasi `README.md`**: Menambahkan butir direktori `OPD & Wilayah` (`/opd-wilayah`) pada bagian `Fitur Utama`.

### Diperbaiki
- **Glitch Tombol `Darurat` (`components/sections/EmergencyContacts.vue`, `components/ui/Navbar.vue`, `app/router.options.ts`)**: Menambahkan `focus:outline-none` pada `<section id="kontak-darurat">` agar fokus terprogram tidak memunculkan kotak outline browser, mengganti hover/active merah pudar dengan `hover:brightness-90 active:brightness-[0.85] transition-[filter]`, menyembunyikan ikon telepon di `< 360px` (`max-[359px]:hidden`), serta membuat `waitForElement` menunggu posisi vertikal elemen stabil `3` frame sebelum menghitung scroll.
- **Stabilitas Filter & Aksesibilitas `/opd-wilayah` (`pages/opd-wilayah.vue`)**: Menambahkan `await nextTick()` sebelum mengaktifkan watcher pada `onMounted`, membatalkan `searchTimer` saat ganti tab/reset/hapus/unmount, menambahkan `watch(() => route.query)` dengan penjaga spasi akhir (`trim()`), meng-escape `<` pada JSON-LD, mengganti `type="search"` ke `type="text"` agar tombol clear tidak ganda, membedakan `aria-label` `region` dan `table`, mengubah placeholder dropdown nonaktif menjadi `Khusus Kelurahan & Desa`, dan menghapus atribut redundan pada tombol `Reset Filter`.

### Ditambahkan
- **Halaman Direktori `OPD & Wilayah` (`pages/opd-wilayah.vue`, `data/opd-wilayah.ts`)**: Memuat snapshot 131 entri resmi (42 OPD, 9 Kecamatan, 13 Kelurahan, 67 Desa) per 28 Desember 2026 dengan 124 tautan `https://` unik dan 7 desa berlabel `Belum tersedia`. Menyediakan tab kategori berjumlah, pencarian debounce `200ms`, filter kecamatan untuk kelurahan/desa, sinkronisasi query URL (`?tab=&kecamatan=&q=`), tabel desktop + kartu mobile/tablet tanpa pagination, serta metadata SEO dan JSON-LD.
- **Tautan Navigasi & Prerender `/opd-wilayah` (`components/ui/Navbar.vue`, `nuxt.config.ts`, `server/routes/sitemap.xml.ts`)**: Menambahkan tautan `OPD & Wilayah` di desktop dan drawer mobile, mengaktifkan `prerender: true`, dan mendaftarkan route di sitemap XML (`weekly`, prioritas `0.8`).

### Diubah
- **Warna Seleksi Teks Global (`app.vue`)**: Menambahkan `bodyAttrs` `selection:bg-civic-variant selection:text-civic-emerald` (`9.13:1`) agar seleksi teks mengikuti palet `Sinjai Digital Identity 2027`.

### Diperbaiki
- **Kontras Ring Fokus Seluruh Form dan Navigasi (`Hero.vue`, `pages/informasi/index.vue`, `pages/informasi/[slug].vue`, `CustomSelect.vue`, `A11yStatsDashboard.vue`, `Navbar.vue`, `Footer.vue`, `FeaturedBanners.vue`, `LatestDocuments.vue`, `Breadcrumbs.vue`, `error.vue`)**:
  - Mengganti ring fokus input form dari `civic-gold-accent` / `civic-gold-accent/40` (`1.31–1.92:1`) ke `civic-emerald` (`10.58–11.74:1`) dengan status galat `civic-crimson` (`6.46:1`) pada `#a11y-access-key` saat `authError`.
  - Menyatukan ring fokus 39 tombol dan tautan di latar terang ke `focus-visible:ring-civic-emerald`, termasuk tombol `Cari`, `Reset`, `Lihat Statistik`, `Segarkan`, tombol hapus pencarian (`ring-inset`), serta menaikkan 3 tautan `Footer.vue` di latar gelap ke `focus-visible:ring-civic-gold-bright` (`9.87:1`).
  - Menambahkan `p-1` pada `<nav>` pagination `/informasi` serta `focus-visible:ring-offset-2 focus-visible:ring-offset-civic-paper` pada ketiga kontrol pagination agar ring fokus tidak terpotong dan tetap terlihat di tombol halaman aktif.
- **Class Redundan dan Skeleton Hero (`pages/informasi/index.vue`, `pages/informasi/[slug].vue`, `components/CustomSelect.vue`)**: Merapikan `py-8 md:py-12 pb-10 md:pb-12` ke `pt-8 pb-10 md:py-12`, memisahkan baris judul dan metadata pada skeleton hero `/informasi/[slug]` agar `space-y-3` tidak menimpa `mt-4`, serta menghapus `outline-none` duplikat pada trigger `CustomSelect.vue`.

### Ditambahkan
- **Ikon `receipt` (`components/AppIcon.vue`)**: Menambahkan path SVG solid Font Awesome Free 7.2.0 `receipt` untuk layanan `Bapenda` di beranda.

### Diubah
- **Responsivitas Hero Tablet (`components/sections/Hero.vue`, `pages/index.vue`)**: Menggeser split 2 kolom `Hero` dari `md:` ke `lg:grid-cols-12` (`lg:col-span-6`) agar tablet (`768–1023px`) menumpuk konten dan foto tanpa ruang kosong di atas potret, mengubah grid 4 layanan esensial ke `md:grid-cols-4 lg:grid-cols-2`, menyesuaikan padding tombol `Cari` (`sm:px-5 lg:px-6`), menampilkan dua kolom nama pejabat sejak `sm:grid-cols-2` (`text-[13px] lg:text-xs`), serta menyamakan atribut `sizes` dan `<link rel="preload">` `imageSizes` ke `(max-width: 639px) 100vw, 520px`.
- **Konsistensi Ikon Beranda (`components/AppIcon.vue`, `components/sections/Hero.vue`, `pages/index.vue`, `components/sections/PriorityPrograms.vue`, `components/sections/EmergencyContacts.vue`)**: Menghapus 14 definisi ikon tak terpakai (`th-large`, `table-cells-large`, `eye`, `bullseye`, `database`, `laptop-code`, `flag`, `star`, `rocket`, `map-marker-alt`, `universal-access`, `map-location-dot`, `shield`, `droplet`), mengganti ikon `MPP Online` (`id-card-clip`), `Kontak Darurat` (`phone`), dan `Bapenda` (`receipt`), serta menyeragamkan seluruh prop `icon` ke nama pendek tanpa awalan `fa-*`.

### Diperbaiki
- **Posisi Nama Pejabat di Bawah Foto (`components/sections/Hero.vue`)**: Menyamakan padding horizontal `<figcaption>` ke `px-2 sm:px-4`, membatasi lebar grid nama ke `w-full max-w-[520px] mx-auto`, dan menyetel offset `sm:pl-[4.8%] sm:pr-[2.8%]` dengan `gap-2` agar nama Bupati dan Wakil Bupati sejajar pusat wajah di foto (`27.9%` dan `74.1%`) dengan selisih `±2px` pada lebar `640px–1440px+`.
- **Fill dan Celah Vektor Kartu Wisata (`components/sections/ExploreSinjai.vue`, `components/ui/HeritageVector.vue`)**: Menambahkan `shrink-0 w-full bg-civic-surface` pada pembungkus `aspect-[24/13]` serta `preserveAspectRatio="xMidYMid slice"` pada keempat `<svg>` agar vektor memenuhi lebar kartu tanpa celah subpiksel, dan menaikkan kontras mode kartu terang pada `tongke-tongke` (pulau jauh dan lapisan air), `karampuang` (bukit latar), serta `pulau-sembilan` (dinding dan garis tepi empat rumah panggung).
- **Pemotongan Sisi Atas/Bawah Ikon (`components/AppIcon.vue`)**: Menambahkan `overflow-visible` pada `<svg>` agar ikon berkoordinat `y` negatif (`gavel`, `cart-shopping`, `id-card-clip`, `fire`, `bolt`, `receipt`) tidak terpotong.

### Diubah
- **Penguatan Hierarki Visual Beranda (`Hero.vue`, `LatestDocuments.vue`, `ExploreSinjai.vue`, `VisionMission.vue`, `PriorityPrograms.vue`, `FeaturedBanners.vue`, `Services.vue`, `EmergencyContacts.vue`)**:
  - Mempertahankan latar *Warm Ivory* sambil menyeragamkan garis kepala seksi `border-b-2 border-civic-emerald` (`border-civic-crimson` pada `EmergencyContacts`) dan garis datum emas `h-[3px] bg-civic-gold-accent` di `Hero` dan `VisionMission`.
  - **`Hero.vue`**: Memperkuat skala `h1` (`clamp(2.4rem,4.9vw,4.25rem)`, `leading-[1.02]`), menegaskan batas pencarian `border-[1.5px] border-civic-emerald/80`, meredam 4 kartu layanan esensial ke satu grid hairline, dan menguatkan garis emas frame foto ke opasitas penuh.
  - **`LatestDocuments.vue`**: Mengangkat berita utama ke kartu `bg-white` dengan judul `font-display text-2xl sm:text-[1.65rem]` dan zoom halus `group-hover:scale-[1.02]`, meredam 3 berita sekunder ke daftar baris bergaris langsung di atas `civic-paper`, menyatukan 4 dokumen PPID ke satu arsip `bg-white divide-y`, dan menyelaraskan badge `kategori` dengan `DocumentBadges`.
  - **`ExploreSinjai.vue`**: Memindahkan label `place.category` ke footer kartu `Wisata Sinjai` (menghapus *eyebrow* di atas `<h3>`) serta meredam `Warisan Budaya Takbenda` menjadi daftar datar bergaris.
  - **`VisionMission.vue` & `PriorityPrograms.vue`**: Memperkuat kutipan Visi (`clamp(2rem,4.4vw,3.5rem)`), mempertegas indeks `01`–`08` dan teks Misi (`15px`), serta mengangkat judul 5 program prioritas ke `font-display text-xl sm:text-[1.35rem]`.
  - **`FeaturedBanners.vue`, `Services.vue`, dan `EmergencyContacts.vue`**: Menyatukan 2 statistik `Satu Data` ke blok hairline `bg-white` (`text-3xl sm:text-4xl`), memindahkan `item.sector` ke footer kartu `Peluang Investasi`, mengalihkan tombol kartu `SP4N LAPOR` ke `bg-civic-gold-accent text-civic-ink` (`8.04:1`), serta menegaskan tombol nomor tunggal darurat (`min-h-[56px]`, `border-civic-crimson/40`, `text-[1.75rem]`).
- **Penguatan `Navbar.vue` dan `Footer.vue`**: Menambahkan pemisah `|` di utility bar, menaikkan berat tautan navigasi desktop ke `font-semibold` dengan garis aktif `h-[3px] bg-civic-gold-accent` (tinggi header tetap `65px`/`106px`), menambahkan `border-t-2 border-civic-gold-accent` di atas `Footer`, menaikkan judul kolom dan copyright ke `text-civic-gold-bright`, serta mengubah hover ikon media sosial ke `bg-civic-gold-accent text-civic-ink`.
- **Penguatan Halaman `/informasi`, `/informasi/[slug]`, dan `/admin/a11y-stats` (`pages/informasi/index.vue`, `pages/informasi/[slug].vue`, `components/A11yStatsDashboard.vue`)**: Menambahkan `border-b-2 border-civic-gold-accent` dan garis datum emas pada header hijau `/informasi*`, menyeragamkan `border-b-2 border-civic-emerald/80` pada header tabel dan seluruh kepala kartu/panel (termasuk skeleton), serta mempertegas judul form login dan warna angka metrik `text-civic-emerald` pada dashboard aksesibilitas.

### Diperbaiki
- **Garis Pemisah `Warisan Budaya Takbenda` di Tablet (`components/sections/ExploreSinjai.vue`)**: Mengganti `sm:divide-y-0` dan `sm:gap-y-6` dengan border per item sehingga tampilan tablet (`2×2`, `640–1023px`) memiliki garis silang `+` simetris tanpa celah `64px` antar baris, sekaligus menjaga tampilan mobile (`1×4`) dan desktop (`4×1`).

### Ditambahkan
- **Gambar Kartu Sosial `og-sinjai.jpg` dan `apple-touch-icon.png` (`public/og-sinjai.jpg`, `public/apple-touch-icon.png`)**: Membuat gambar Open Graph/Twitter baru `1200×630` RGB JPEG progresif (`98.8 KB`) dengan nama file baru untuk melewati cache `immutable` 1 tahun pada `/meta.png`, menampilkan medalion lambang resmi Sinjai, `Pemerintah Kabupaten Sinjai` (`Cormorant`), `sinjaikab.go.id` (`Spline Sans Mono`), foto resmi Bupati & Wakil Bupati, dan empat ilustrasi `HeritageVector.vue` (`Karampuang`, `Pulau Sembilan`, `Tongke-Tongke`, `Balangnipa`), serta ikon iOS solid `180×180` (`20.2 KB`, `#FCF9F0`) agar area transparan tidak berubah hitam.

### Diubah
- **Konsolidasi Metadata Gambar (`app.vue`, `pages/informasi/index.vue`, `pages/informasi/[slug].vue`)**: Memperbarui `og:image`, `twitter:image`, `og:image:type` (`image/jpeg`), dimensi `1200×630`, dan `apple-touch-icon` (`sizes="180x180"`) di `app.vue`, serta menghapus override `ogImage`/`twitterImage` redundan di `/informasi` dan `/informasi/[slug]`.

### Ditambahkan
- **Komponen Badge Dokumen (`components/ui/DocumentBadges.vue`)**: Mengekstrak tampilan `kategori` dan `jenis_dokumen` ke komponen mandiri yang memecah `jenis_dokumen` dipisah koma menjadi badge terpisah (dengan trim, deduplikasi, dan penjaga nilai kosong) serta menyamakan ukuran `text-[11px]` dan gaya Title Case `kategori` di tabel desktop, kartu mobile, dan sidebar detail.

### Diubah
- **Spacing Hero Halaman Informasi dan Detail (`pages/informasi/index.vue`, `pages/informasi/[slug].vue`)**: Menyamakan jarak atas hero desktop dengan beranda (`md:pt-[calc(6.5rem+3rem+env(safe-area-inset-top))]`) dan merapatkan padding bawah mobile ke `pb-8 md:pb-12` agar ruang atas dan bawah seimbang.
- **Lebar Kolom Tabel Informasi (`pages/informasi/index.vue`)**: Menyesuaikan lebar kolom `table-fixed` (`Kategori & Jenis` `w-52 xl:w-64`, `Instansi` `w-44 xl:w-56`, `Tgl. Publikasi` `w-36 whitespace-nowrap`, dan `Aksi` `w-20`) agar tombol sentuh `w-11` tidak overflow, menyinkronkan lebar dan padding tabel skeleton, serta menghapus class mati `min-w-[860px]`.
- **Urutan Tampilan Mobile Detail Dokumen (`pages/informasi/[slug].vue`)**: Menukar urutan mobile sehingga `Pratinjau Berkas` tampil lebih dulu (`order-2`) diikuti `Rincian Dokumen` (`order-3`), selaras dengan urutan DOM dan fokus keyboard.

### Diperbaiki
- **Hover dan Active State Dropdown Filter (`components/CustomSelect.vue`)**: Menyatukan sorotan hover mouse dan navigasi keyboard ke satu state `activeIndex` (`bg-civic-emerald text-white`), menghilangkan konflik bingkai emas ganda dan kontras centang `1.29:1` pada opsi terpilih saat di-hover, menambahkan `@mouseleave` untuk membersihkan sorotan saat kursor keluar, serta mengganti transisi chevron ke `transition-[transform,color]`.
- **Format Instansi Halaman Detail (`pages/informasi/[slug].vue`)**: Menerapkan `formatOrgName()` pada sidebar `Rincian Dokumen` dan `creator.name` JSON-LD agar nama OPD huruf kapital maupun berspasi akhir tampil konsisten.

### Diubah
- **Tata Letak dan Kartu Layanan Hero (`components/sections/Hero.vue`)**: Memindahkan empat kartu layanan esensial ke kolom kiri sebagai grid `2×2` di bawah form pencarian `w-full` agar tinggi kolom kiri sejajar kartu foto kanan tanpa memotong foto maupun membungkus nama pejabat, menaikkan jarak atas dari navbar (`4rem + 2rem` mobile / `6.5rem + 3rem` desktop), mengganti `Satu Data Sinjai` menjadi `MPP Online` (`https://mpp.sinjaikab.go.id/`, ikon `building-columns`), serta menghapus subjudul `Pengaduan publik` dan `Data terbuka daerah` agar hanya data live (`{{ docCount }} dokumen resmi` dan `110 / 119 / 123`) yang tampil.
- **Layanan Digital Berorientasi Warga (`pages/index.vue`, `components/sections/Services.vue`)**: Mengganti `Satu Data`, `SPBE`, dan `Portal ASN` dengan `MPP Online` (`mpp-online.sinjaikab.go.id`), `RSUD Sinjai` (`rsud.sinjaikab.go.id`), dan `Bapenda` (`bapendana.sinjaikab.go.id`), memakai URL efektif `ppid.sinjaikab.go.id`, menyusun ulang dua baris layanan (layanan harian warga di baris 1, transparansi/hukum/kelembagaan di baris 2), dan memadatkan subjudul menjadi 1–2 kata.
- **Kartu `SP4N LAPOR` (`components/sections/Services.vue`)**: Memadatkan judul ke `SP4N LAPOR`, deskripsi ke `Pengaduan layanan publik Pemkab Sinjai.`, padding `p-6`, dan `gap-6` agar tinggi sejajar grid kiri (`~250px`), menambahkan `active:bg-civic-emerald`, serta menampilkan `https://lapor.go.id/` pada mode cetak.
- **Kotak CTA Portal Investasi (`components/sections/FeaturedBanners.vue`)**: Memperbarui subjudul berdasarkan isi live menjadi `Dokumen kajian, IPRO, dan peta potensi investasi.`, memendekkan label tombol menjadi `Buka Portal` (dengan `sr-only`: `Investasi (buka di tab baru)`), menambahkan `active:bg-civic-forest`, dan memindahkan `print:hidden` ke pembungkus kotak.
- **Pembaruan `HeritageVector.vue` (`components/ui/HeritageVector.vue`)**: Menyebar ulang 9 pulau di `pulau-sembilan` dengan kontras lebih jelas sepanjang `y=162`, memindahkan dermaga kayu Larea-rea menjorok lurus dari pantai tengah ke laut depan lengkap dengan papan dan riak air, serta menghapus matahari dari `balangnipa` agar hanya tampil di dua ilustrasi pesisir/bahari (`tongke-tongke` dan `pulau-sembilan`).

### Diperbaiki
- **Posisi dan Garis Pembatas Seksi (`components/ui/SectionDivider.vue`, `components/sections/Services.vue`)**: Memindahkan `karampuang` rata tepi kiri layar agar selang-seling kiri–kanan dengan `pulau-sembilan`, `tongke-tongke`, dan `balangnipa`, menyelaraskan margin kanan `balangnipa` dengan padding kolom `Footer`/`EmergencyContacts` (`md:mr-6 xl:mr-[max(2rem,calc((100%-80rem)/2+2rem))]`), serta mengubah `border-b` `Services.vue` menjadi `print:border-b` agar garis merah `EmergencyContacts` tampil tunggal.
- **Perataan Baseline Header Seksi (`components/sections/LatestDocuments.vue`, `components/sections/FeaturedBanners.vue`)**: Mengganti `items-center` menjadi `items-baseline` dengan `gap-x-3 gap-y-1` pada baris header `Berita Terbaru`, `Dokumen Terbaru`, dan `Satu Data` agar garis dasar teks tautan sejajar optis dengan `Cormorant`.

### Ditambahkan
- **Komponen Pembatas Seksi `SectionDivider.vue` (`components/ui/SectionDivider.vue`, `pages/index.vue`, `layouts/default.vue`)**: Memasang pembatas vektor warisan Sinjai di empat batas utama beranda (`karampuang` di `ExploreSinjai` → `VisionMission`, `pulau-sembilan` terang di `PriorityPrograms` → `FeaturedBanners`, `tongke-tongke` di `FeaturedBanners` → `Services`, dan `balangnipa` terang di atas `Footer`), lalu memindahkan `balangnipa` ke `layouts/default.vue` agar halaman `/`, `/informasi`, dan `/informasi/[slug]` berbagi transisi `Footer` dengan langit sesuai latar tiap halaman.
- **Utilitas `formatOrgName.ts` (`utils/formatOrgName.ts`)**: Mengubah nama instansi PPID yang seluruhnya huruf kapital menjadi Title Case sambil menjaga penulisan campuran dan akronim instansi (`DPRD`, `BPBD`, `RSUD`, `SKPD`, `ASN`, dan sejenisnya) di dalam tanda baca.

### Diubah
- **Ilustrasi `HeritageVector.vue` Berdasarkan Riset (`components/ui/HeritageVector.vue`, `components/sections/ExploreSinjai.vue`, `components/sections/Services.vue`)**:
  - Menambahkan mode `cropped`, `theme` (`light`/`dark`), dan `transparentSky` agar keempat vektor seragam bertema terang pada kartu `Wisata Sinjai` dan menyatu tanpa bingkai di pembatas seksi; melepas `border-b` di `ExploreSinjai.vue` dan `border-t` di `Services.vue` agar tidak muncul garis ganda.
  - **`balangnipa`**: Mengganti laut depan menjadi halaman, kerb, dan aspal `Jl. Sungai Tangka` bermarka putus-putus, mengubah dinding ke putih kolonial berlis tipis, menyetarakan tinggi bastion depan, meratakan gerbang utama dua daun pintu (`±4 m`), dan menjaga `8` lubang bidik di dinding utara.
  - **`tongke-tongke`**: Merapatkan akar tunjang *Rhizophora* jadi 5 rumpun bercabang, menambahkan 7 tiang penyangga dan pegangan kayu sejajar kurva dek *tracking*, memberi tekstur papan kayu, serta riak permukaan air di pangkal akar, gazebo, dan tiang jembatan.
  - **`pulau-sembilan`**: Menurunkan alas 5 pulau jauh ke garis laut `y=162` (total 9 pulau), menambahkan tiang rumah panggung pada 4 rumah pesisir, dermaga kayu Larea-rea di atas lapisan laut, dan riak di bawah kedua perahu.
  - **`karampuang`**: Menambahkan susunan kedua *timpa' laja'* pada rumah Gella, mengganti puncak atap runcing menjadi silangan bubungan rendah, memperkecil jendela dengan jeruji kayu vertikal, memendekkan tiang rumah utama (`46` → `26` unit) dan rumah Gella (`54` → `28` unit), serta merapatkan `viewBox` mode `cropped` ke `0 32 480 174`.
- **Metadata Detail dan Tabel `/informasi` (`pages/informasi/[slug].vue`, `pages/informasi/index.vue`)**: Mengganti pemisah titik `·` menjadi daftar `<ul>` semantik, menerapkan `formatOrgName`, menghapus `font-mono` pada tanggal dan hitungan dengan tetap memakai `tabular-nums`, menambahkan `tabindex="0" role="region"` serta `focus-visible` pada pembungkus tabel, menyembunyikan kolom/tombol `Aksi` saat cetak, dan merapatkan padding bawah `bg-civic-paper` ke `pb-10 md:pb-12`.
- **Dropdown Tahun Dinamis (`pages/informasi/index.vue`)**: Mengganti rentang statis `2026..2000` dengan pengambilan tahun aktual dari API `informasi-pemkab` (`per_page=100`, disimpan di `useState`), digabung dengan `tahun` item aktif dan query URL, memakai zona waktu WITA untuk fallback 3 tahun saat gagal muat, dan menonaktifkan fitur pencarian pada dropdown tahun.

### Diperbaiki
- **Glitch Filter, Pagination, dan Tombol Reset (`pages/informasi/index.vue`)**: Memantau kunci serial `cleanFiltersKey` alih-alih referensi objek di `useAsyncData`, mencegah reassign `filters` identik pada `watch(route.query)`, mempertahankan `tahun` di `transform`, mengubah default `applyFilters(shouldScroll = false)`, menjaga ringkasan jumlah dokumen dan pagination tetap tampil redup saat memuat, mencegah overflow tombol `Reset` pada layar `1280px`, menambahkan `canReset` untuk menonaktifkan tombol saat kosong, serta mengembalikan fokus ke input pencarian saat reset dari kondisi kosong.
- **Form Pencarian Hero (`components/sections/Hero.vue`)**: Menambahkan penjaga klik ganda `isSubmitting` saat navigasi, atribut fallback `action="/informasi" method="get"` dan `name="search"`, serta mengganti `focus-within:ring-2` ke `has-[input:focus-visible]:ring-2` agar fokus tombol `Cari` tidak memunculkan cincin ganda.

### Diubah
- **Adaptasi Sentuh, Safe-Area, dan Cetak (`components/ui/Navbar.vue`, `components/ui/Footer.vue`, `components/sections/Hero.vue`, `components/sections/LatestDocuments.vue`, `components/sections/FeaturedBanners.vue`, `pages/informasi/index.vue`)**: Menyembunyikan header tetap dan tautan aksi saat cetak (`print:hidden`), merapikan padding dan latar putih cetak di `Hero.vue`, `Footer.vue`, dan `/informasi`, menaikkan `pb` mobile footer menjadi `max(5rem, calc(4.5rem + env(safe-area-inset-bottom)))` agar copyright tidak tertutup tombol widget `a11y-sinjaikab`, menaikkan target sentuh tautan fallback `Buka Humas Sinjai` ke `min-h-11`, serta menambahkan feedback `:active` pada kartu berita.

### Ditambahkan
- **Strip Warisan Budaya Takbenda (`components/sections/ExploreSinjai.vue`)**: Menampilkan empat penetapan WBTb Indonesia di bawah kartu wisata (`Marrimpa Salo` 2018, `Mappogau Sihanua` 2018, `Massulo Beppa` 2019, `Laha' Bete Sinjai` 2021) pada grid hairline `lg:grid-cols-4`, sambil menyatukan label `WBTb 2018` pada kartu `Saoraja Karampuang` agar tidak ada entri duplikat.

### Diubah
- **Deskripsi Wisata dan Kategori (`components/sections/ExploreSinjai.vue`)**: Memperbarui empat deskripsi destinasi dengan fakta lokasi dan tahun sejarah, memendekkan label kategori menjadi satu kata (`Sejarah`, `Ekologi`, `Budaya · WBTb 2018`, `Bahari`), serta mengganti subjudul menjadi `Destinasi unggulan dan warisan budaya daerah.`.
- **Peluang Investasi (`components/sections/FeaturedBanners.vue`)**: Memperbarui empat deskripsi proyek dengan data sektor dan wilayah (`PPI Lappa`, `Pulau Sembilan`, `Sinjai Barat` & `Sinjai Borong`, nilai MoU `USD 20 juta`), menambahkan `text-pretty`, dan memendekkan label sektor menjadi satu kata (`Perikanan`, `Budidaya`, `Perkebunan`, `Infrastruktur`).
- **Tautan Cepat Footer (`components/ui/Footer.vue`)**: Mengkhususkan daftar `Tautan Cepat` untuk delapan portal eksternal resmi dengan ikon keluar (`arrow-up-right-from-square`) yang disusun berpasangan berdasarkan fungsi (`MPP Online`/`SP4N LAPOR`, `Cek Bansos`/`Perlinsos`, `Humas Sinjai`/`Satu Data`, `Potensi Investasi`/`Pemprov Sulsel`).
- **Berita dan Dokumen Terbaru (`components/sections/LatestDocuments.vue`, `server/api/home-docs.get.ts`)**: Menghapus kartu duplikat `SP4N LAPOR Kabupaten Sinjai` di kolom dokumen dan menaikkan jumlah dokumen terbaru dari 3 menjadi 4 agar seimbang dengan kolom berita.

### Diperbaiki
- **Kartu Halaman Error dan Safe Area (`error.vue`)**: Memadatkan kartu error agar muat satu layar (`min-h-[100svh]`), mengganti `border-t-4` menjadi bar atas `h-1 bg-civic-crimson` dengan `overflow-hidden` dan bayangan elevasi, serta menambahkan `viewport-fit=cover` pada meta viewport agar aman di perangkat ber-Dynamic Island.
- **Perataan Header Seksi (`components/sections/LatestDocuments.vue`, `components/sections/FeaturedBanners.vue`)**: Mengganti `items-end` menjadi `items-center` pada baris header `Berita Terbaru`, `Dokumen Terbaru`, dan `Satu Data` agar judul sejajar tengah dengan tautan aksi di sebelahnya.

### Ditambahkan
- **Komponen `HeritageVector.vue` (`components/ui/HeritageVector.vue`)**: Menyediakan empat ilustrasi vektor Sinjai dari board Stitch (`balangnipa`, `tongke-tongke`, `karampuang`, `pulau-sembilan`) dengan warna token `civic-*` dan `aria-hidden="true"`.

### Diubah
- **Seksi Wisata Sinjai (`components/sections/ExploreSinjai.vue`)**: Mengganti tiga foto Wikimedia dengan empat kartu vektor (`Benteng Balangnipa`, `Mangrove Tongke-Tongke`, `Saoraja Karampuang`, `Pulau Sembilan`) pada grid `sm:grid-cols-2 lg:grid-cols-4`, subjudul `Sejarah, pesisir, adat, dan bahari.`, serta menghapus kredit foto Wikimedia yang tidak lagi dipakai.
- **Halaman Error dan 404 (`error.vue`)**: Menambahkan tombol `Muat Ulang` untuk error non-404, tombol `Daftar Dokumen` pada 404 umum, label `Ke Beranda`, judul `Halaman Gagal Dimuat`, pesan 404 yang menunjuk jalur lanjut, `aria-hidden` pada angka kode, dan `meta description` yang lebih ringkas.
- **Tinggi Kartu Statistik Aksesibilitas (`components/A11yStatsDashboard.vue`)**: Menyamakan tinggi kartu `Preferensi Fitur` dan `Daftar Domain` pada `357px` dengan scroll internal tabel (`lg:max-h-[306px]`) dan header tabel sticky.
- **Deskripsi Kartu Wisata dan Subjudul Informasi (`components/sections/ExploreSinjai.vue`, `pages/informasi/index.vue`)**: Meringkas tiga deskripsi destinasi `Wisata Sinjai` menjadi 1 baris (`Wisata bahari di Teluk Bone.`, `Situs megalitikum di Sinjai Utara.`, `Kubah hijau di pusat Sinjai Utara.`) dan memadatkan subjudul `/informasi` menjadi `Cari dan unduh dokumen resmi.`.
- **Teks dan Tampilan Statistik Aksesibilitas (`components/A11yStatsDashboard.vue`, `pages/admin/a11y-stats.vue`, `server/api/a11y/stats.get.ts`)**: Merapikan teks UI/galat/meta, menampilkan label form `Kunci akses` persisten (`autocomplete="current-password"`), menambahkan keterangan sampel interaksi pada 3 metrik, menyamakan tinggi header 3 kartu (`49px`) dan format angka `id-ID`, membuat lencana interaksi 1 baris (`whitespace-nowrap`), menggunakan `civic-crimson/*` menggantikan `red-50`/`red-200`, serta mengikat status domain ke `is_active`.

### Diperbaiki
- **Jeda Navigasi Klien ke Beranda (`pages/index.vue`)**: Mengubah pengambilan `home-docs`, `home-news`, dan `home-satudata` menjadi `lazy: true` dengan `await Promise.all` hanya saat `import.meta.server` agar perpindahan klien dari `/informasi` ke `/` tidak menunggu API lambat.
- **Ketahanan Sesi, Aksesibilitas, dan Validasi Telemetri (`components/A11yStatsDashboard.vue`, `server/api/a11y/telemetry.post.ts`, `server/utils/supabase.ts`)**: Mempertahankan sesi dan data saat `Segarkan` gagal karena jaringan/`5xx` (alert `role="alert"` dapat ditutup), mengganti progress bar ke `scaleX` dengan `motion-reduce:transition-none`, menambahkan `tabindex="0" role="region"` pada wrapper tabel serta `role="status"` pada `Diperbarui`, menambal fallback `total_impressions || 1` menjadi `0`, dan memvalidasi allowlist `feature`, batas panjang `value` (64 karakter), serta batas `MAX_MEMORY_DOMAINS = 200`.

### Ditambahkan
- **Scroll-Spy Navigasi dan Backdrop Menu Mobile (`components/ui/Navbar.vue`)**: Menambahkan pemantauan posisi gulir (`scroll` & `resize` dengan `requestAnimationFrame`) untuk menyorot menu aktif (`aria-current="page"` di `/informasi/*` dan `aria-current="location"` di `#data-investasi` dan `#layanan`), backdrop `bg-civic-ink/30` tanpa blur untuk menutup drawer saat ketuk luar, serta garis pemisah di atas tombol `PORTAL BERITA`.

### Diubah
- **Penyeragaman Menu Desktop dan Mobile (`components/ui/Navbar.vue`)**: Menyamakan 4 menu utama 1:1 di desktop dan drawer (`Beranda`, `Informasi Publik`, `Data & Investasi`, `Layanan Digital`) dengan menghapus tautan `Jelajah`, `Berita & Dokumen`, dan `Visi & Misi` yang kurang prioritas di navigasi atas.
- **Judul Wisata, Meta Description, dan Header Investasi (`components/sections/ExploreSinjai.vue`, `components/sections/FeaturedBanners.vue`, `app.vue`)**: Mengubah `Jelajah Sinjai` menjadi `Wisata Sinjai` dengan subjudul `Bahari, purbakala, dan religi.`, menghapus tautan duplikat `Portal Investasi` di header kolom kanan, serta memadatkan `defaultDescription` beranda ke 127 karakter yang mencakup seluruh seksi.

### Diperbaiki
- **Fallback Satu Data dari Browser (`server/api/home-satudata.get.ts`, `components/sections/FeaturedBanners.vue`, `vercel.json`)**: Menambahkan header `User-Agent`/`Referer` pada proxy server, mengizinkan `https://satudata.sinjaikab.go.id` pada `connect-src` CSP, dan menambahkan fallback fetch CORS langsung dari browser saat proxy Vercel `sin1` mengembalikan `0`.

### Ditambahkan
- **Komponen `BrandMark.vue` (`components/ui/BrandMark.vue`)**: Menyatukan lockup lambang dan wordmark `Pemkab Sinjai` / `Portal Resmi` untuk header dan footer (`variant: "light" | "dark"`, `leading-tight`, ukuran mobile seragam).

### Diubah
- **Penyeragaman 10 Heading Beranda (`components/sections/*`)**: Menetapkan ukuran dan tracking seragam `Cormorant 36px w700 ls=-0.015em` di seluruh `h2` seksi (termasuk mempromosikan `Visi Daerah` dari `12px uppercase` dan menyamakan `Jelajah Sinjai` dari `44px`), serta meringkas seluruh judul menjadi 2 kata agar tampil 1 baris dari `320px` sampai desktop (`Berita Terbaru`, `Dokumen Terbaru`, `Jelajah Sinjai`, `Visi Daerah`, `Misi Daerah`, `Program Prioritas`, `Satu Data`, `Peluang Investasi`, `Layanan Digital`, `Kontak Darurat`).
- **Tombol Darurat dan Label Drawer (`components/ui/Navbar.vue`)**: Menggabungkan 2 tautan duplikat `Darurat` menjadi 1 tombol merah `civic-crimson` dengan ikon telepon yang sejajar tinggi/gaya dengan `PORTAL BERITA` (`min-h-11 [@media(pointer:fine)]:min-h-10`, `uppercase tracking-[0.06em] font-bold`), menghapus `Siaga 110 / 119` dari utility bar desktop dan `Darurat` dari drawer mobile, serta menyelaraskan label drawer (`Berita & Dokumen`, `Jelajah`, `Visi & Misi`).
- **Resolusi Lambang WebP (`public/sinjai.webp`)**: Mengonversi ulang dari `public/sinjai.png` (`500×500`) menjadi `200×200` RGBA WebP (`11,8 KB`, alpha lossless) menggantikan berkas lama `100×100`.
- **Keterbacaan Font Mobile (`Navbar.vue`, `Hero.vue`, `LatestDocuments.vue`, `VisionMission.vue`, `FeaturedBanners.vue`, `Footer.vue`, `A11yStatsDashboard.vue`, `pages/informasi/*`)**: Menambahkan `font-medium` eksplisit pada elemen `Spline Sans Mono`, mengganti label non-data ke `font-sans`, menaikkan ukuran brand mobile (`19px`/`22px`), cuplikan berita (`13px`), nama pejabat hero (`13px` di mobile), dan 4 label `Rincian Dokumen` (`text-xs`).
- **Alamat Resmi dan Metadata (`components/ui/Footer.vue`, `app.vue`, `error.vue`, `pages/informasi/[slug].vue`)**: Melengkapi singkatan wilayah administratif (`Kel. Alehanuae, Kec. Sinjai Utara, Kab. Sinjai`), memperluas `defaultDescription` beranda ke 142 karakter, menambahkan `theme-color`, `description`, dan ikon pada `error.vue`, serta mengganti `H3` duplikat pratinjau Google Drive menjadi `Berkas di Google Drive`.

- **Pengetatan CSP (`vercel.json`)**: Menghapus direktif `'unsafe-eval'` dari `script-src` setelah verifikasi nol pemakaian `eval()`/`new Function` di aplikasi maupun widget `a11y-sinjaikab`.

### Diperbaiki
- **Anti-Cache Respons Kosong Proxy Beranda (`server/api/home-satudata.get.ts`, `server/api/home-news.get.ts`)**: Memindahkan logika fetch ke `defineCachedFunction` yang melempar error saat upstream gagal/kosong agar cache stale terakhir terjaga dan handler luar mengirim `Cache-Control: no-store` untuk fallback kosong.

### Ditambahkan
- **Proxy Berita Humas dan Satu Data (`server/api/home-news.get.ts`, `server/api/home-satudata.get.ts`)**: Menarik RSS `humas.sinjaikab.go.id/v1/rss` (cache 15 menit, validasi host `https://`) dan katalog DCAT `satudata.sinjaikab.go.id/api/dataset` untuk menampilkan data live di beranda.
- **Seksi Jelajah Identitas Sinjai (`components/sections/ExploreSinjai.vue`, `public/images/explore/*.webp`)**: Menampilkan tiga kartu destinasi daerah (Gugusan Pulau Sembilan, Taman Purbakala Batupake Gojeng, dan Masjid Agung Nujumul Ittihad) memakai foto WebP sementara `800×500` berlisensi terbuka dari Wikimedia Commons beserta atribusi sumber.
- **Tipografi Self-Host Gateway (`assets/css/fonts.css`, `public/fonts/`)**: Memuat variable font lokal `Cormorant`, `Merriweather Sans`, dan `Spline Sans Mono` (`181,5 KB` total) dengan preload khusus `Cormorant` dan `Merriweather Sans`.
- **Token `civic-on-dark` (`tailwind.config.ts`)**: Menetapkan `#F4F1E8` sebagai token terpusat untuk menggantikan 25 nilai hex berulang di komponen dan halaman.

### Diubah
- **Identitas Visual Gateway (`tailwind.config.ts`, `app.vue`, `nuxt.config.ts`, `error.vue`, `components/*`, `pages/*`)**: Mengganti palet ke `Sinjai Digital Identity 2027` (`civic-emerald #004129`, `civic-forest #075B3C`, `civic-paper #FCF9F0`, `civic-ink-soft #202B26`, `civic-gold-accent #D8AC32`, `civic-crimson #BA1A1A`).
- **Penyederhanaan dan Adaptasi Hero (`components/sections/Hero.vue`, `pages/index.vue`)**: Menghapus baris 4 chip `Akses cepat` yang menduplikasi kartu layanan, merampingkan caption foto pimpinan tanpa garis pemisah dalam kotak gelap, mengaktifkan grid 2 kolom mulai `md:` (`768px`, tinggi turun `1066px` ke `711px`), merapatkan tinggi desktop ke `712px` agar pas di fold `1280×720`, menyamakan tinggi 4 kartu (`auto-rows-fr`), meringkas placeholder ke `Cari: APBD, LHKPN`, memakai `text-base` untuk mencegah auto-zoom iOS, serta menyamakan `sizes` preload gambar pimpinan.
- **Berita, PPID Terbaru, Data, dan Investasi (`components/sections/LatestDocuments.vue`, `components/sections/FeaturedBanners.vue`, `server/api/home-docs.get.ts`, `server/data/fallback-documents.json`)**: Menampilkan berita live Humas dan 3 dokumen PPID nyata, menghapus pemotongan elipsis badge kategori panjang, menyajikan ringkasan `Dataset Terbuka` dan `Kategori Data` dengan bar proporsi dataset, menghapus kartu duplikat `Layanan Digital` dan `Dokumen PPID`, serta menyederhanakan 4 kartu proyek investasi.
- **Visi, Misi, Program Prioritas, Layanan, dan Kontak Darurat (`components/sections/VisionMission.vue`, `components/sections/PriorityPrograms.vue`, `components/sections/Services.vue`, `components/sections/EmergencyContacts.vue`)**: Menghapus blok ganda `Pimpinan Daerah`, melebarkan kutipan Visi, mengubah judul ke `Program Prioritas Daerah` dengan baseline 5 kartu sejajar (`justify-start`), menerapkan `lining-nums` dan tinggi kartu rata pada layanan, serta menghapus baris kategori dan gaya miring pada kontak darurat dengan nomor telepon multikanal `text-sm`.
- **Topbar, Footer, dan Halaman Publik (`components/ui/Navbar.vue`, `components/ui/Footer.vue`, `components/Breadcrumbs.vue`, `components/A11yStatsDashboard.vue`, `pages/informasi/*`, `error.vue`)**: Menyederhanakan utility bar (`#samasamaki`, `Kabupaten Sinjai, Sulawesi Selatan`), menyembunyikan duplikat `Siaga 110 / 119` di bawah `lg:`, menjaga tinggi sentuh `min-h-11` logo mobile, menata footer grid `4/4/4` (`Tautan Cepat`, `Media Sosial`, `Dinas Komunikasi, Informatika dan Persandian`), menyelaraskan header `#jelajah` rata kanan, dan merapikan microcopy di seluruh halaman.

### Diperbaiki
- **Tautan Mati SP4N LAPOR (`Hero.vue`, `LatestDocuments.vue`, `Services.vue`, `Footer.vue`)**: Mengganti 5 tautan `www.lapor.go.id/instansi/pemerintah-kabupaten-sinjai` yang berujung `404` ke `https://lapor.go.id/` (`HTTP 200`).
- **Navigasi Scroll-to dan Posisi Back (`composables/useScrollTo.ts`, `app/router.options.ts`, `pages/informasi/index.vue`, `pages/informasi/[slug].vue`)**: Mempertahankan `window.history.state` saat `replaceState`, menambahkan `waitForElement()` untuk scroll halus lintas halaman `/informasi` ke `/#section`, menghormati `prefers-reduced-motion`, dan menghapus `window.scrollTo` paksa di `onMounted` dan `goBack()` agar posisi scroll riwayat Back terjaga.
- **Validasi URL Berkas dan Konsistensi Tabel (`pages/informasi/[slug].vue`, `pages/informasi/index.vue`)**: Menambahkan `parseAbsoluteHttpUrl` dan `resolveSafeFileUrl` berbasis `new URL()` (menolak `//`, `..`, `javascript:`, dan spoofing host Drive), memperbaiki `#toolbar=0` untuk PDF relatif, menyamakan padding horizontal `th`/`td`, menghapus `italic` fallback instansi, serta menampilkan fallback instansi pada kartu mobile.

### Dihapus
- **Font Lama (`public/fonts/plus-jakarta-sans-latin.woff2`, `public/fonts/plus-jakarta-sans-italic-latin.woff2`)**: Dihapus setelah beralih ke keluarga font Gateway.

### Ditambahkan
- **Endpoint Dokumen Terbaru Beranda (`server/api/home-docs.get.ts`, `components/sections/LatestDocuments.vue`)**: Menyajikan 3 dokumen PPID terbaru beserta jumlah total arsip dari dataset server agar `fallback-documents.json` tidak masuk ke bundel klien beranda, lalu memperbarui daftar dari `ppidkab.sinjaikab.go.id` di browser.
- **Foto Resmi Bupati dan Wakil Bupati (`public/bupati-wakil-sinjai.webp`, `public/bupati-wakil-sinjai-mobile.webp`)**: Mengonversi foto cutout RGBA mentah 3,1 MB menjadi WebP responsif (`58 KB` ukuran `1200×765` dan `27 KB` ukuran `720×459`) untuk panel Hero.
- **Font Tunggal `Plus Jakarta Sans` Normal dan True Italic (`public/fonts/plus-jakarta-sans-latin.woff2`, `public/fonts/plus-jakarta-sans-italic-latin.woff2`, `assets/css/fonts.css`)**: Menggantikan pasangan `Hanken Grotesk` dan `Public Sans` dengan satu keluarga variable font self-host `56 KB` (normal `400..800` dan italic asli `400..700`, keduanya di-preload di `app.vue`).
- **Menu Navigasi Mobile (`components/ui/Navbar.vue`)**: Menambahkan tombol hamburger `w-11 h-11`, panel `#mobile-nav-panel` dengan batas tinggi `100dvh` dan `overflow-y-auto`, dukungan tombol `Escape`, pengembalian fokus ke tombol pemicu, serta penutupan otomatis saat rute berubah.
- **Ikon SVG `arrow-right` (`components/AppIcon.vue`)**: Menambahkan path vektor panah kanan FontAwesome 7.2.0 untuk tautan internal beranda tanpa memuat CSS FontAwesome.

### Diubah
- **Palet Warna `Sinjai Civic` (`tailwind.config.ts`, `app.vue`, `nuxt.config.ts`, `layouts/default.vue`, `error.vue`, `components/*`, `pages/*`)**: Mengganti palet `Sinjai Civic Crimson` ke `Sinjai Civic` berbasis lambang daerah (`paper #F9FAF8`, `surface #EDEEEC`, `ink #191C1B`, `ink-soft #2E3130`, `muted #3F4940`, `line #E1E3E1`, `emerald #046C3B`, `emerald-dark #00512B`, `gold #904D00`, `crimson #7B2A34` khusus darurat dan status error). Menyinkronkan `theme-color`, `NuxtLoadingIndicator`, dan warna widget `a11y-sinjaikab` ke `#046C3B`.
- **Hero Civic Command Hub (`components/sections/Hero.vue`, `pages/index.vue`)**: Menerapkan tata letak terpusat dengan judul `Pemerintah Kabupaten Sinjai #samasamaki`, kotak pencarian dokumen PPID (`Contoh: APBD atau LHKPN`), 4 chip akses cepat berikon, panel `max-w-6xl` (`lg:col-span-6`) dengan foto resmi di atas latar arang studio `civic-ink-soft` (cahaya radial atas dan garis emas `border-amber-400/75`), nama resmi `Dra. Hj. Ratnawati Arif, M.Si.` (`Bupati Sinjai`) dan `Andi Mahyanto Mazda, S.H., M.H.` (`Wakil Bupati Sinjai`) satu baris sejajar foto (`Periode 2025–2030`), 3 kartu statistik berikon, serta 2 tombol aksi.
- **Seksi Kontak Darurat dan Layanan (`components/sections/EmergencyContacts.vue`, `components/sections/Services.vue`, `components/sections/VisionMission.vue`, `components/sections/PriorityPrograms.vue`, `components/sections/FeaturedBanners.vue`)**: Mengubah Kontak Darurat ke latar `civic-surface` dengan garis atas `4px` `civic-crimson` dan grid hairline putih 5 kolom (tanpa celah kosong di tablet), memindahkan kartu `SP4N LAPOR` ke latar `civic-ink-soft` dengan tombol `civic-emerald`, merapikan Visi & 8 Misi, 5 Pilar Program Prioritas, dan banner Investasi.
- **Variasi Format Font dan Letter Case (`components/sections/*`, `components/ui/Navbar.vue`, `pages/index.vue`, `pages/informasi/*`)**: Menetapkan hirarki bobot `400–800`, indeks `italic font-bold` (`01–08` emerald, `01–05` emas), `UPPERCASE` berjarak untuk tombol komando (`CARI`, `PORTAL BERITA`), label jabatan, dan lencana kategori, `sentence case` untuk 8 deskripsi kartu layanan, serta `lowercase` untuk tagar `#samasamaki`.
- **Penyempurnaan Microcopy dan Aksesibilitas (`components/sections/*`, `components/ui/*`, `components/CustomSelect.vue`, `components/A11yStatsDashboard.vue`, `pages/informasi/*`, `README.md`)**: Menambahkan `<span class="sr-only"> (buka di tab baru)</span>` pada tautan eksternal (`Portal Berita`, chip cepat, `SP4N LAPOR`, `Portal Investasi`, media sosial, tautan dokumen, domain admin), memperjelas teks empty state dan pratinjau dokumen, mengganti placeholder berulang, dan merapikan komentar kode.

### Diperbaiki
- **Logika Pencarian Informasi Publik (`pages/informasi/index.vue`)**: Memisahkan `appliedSearch` (sudah `.trim()`) dari input ketikan agar permintaan API tidak terkirim di tiap huruf dan query spasi kosong tidak dikirim ke server, menghapus `watch` liar yang mereset pagination `Back/Forward` serta memicu scroll ganda saat `Reset Filter`, menambahkan aksi langsung saat tekan Enter dan tombol hapus pencarian, memastikan `applyFilters` aman terhadap nilai string kosong dari `CustomSelect`, membersihkan timer di `onUnmounted`, serta menyederhanakan key `useAsyncData` ke `'informasi-pemkab'`.
- **Akurasi Scroll Anchor (`composables/useScrollTo.ts`, `components/ui/Navbar.vue`, `pages/index.vue`, `components/sections/*`)**: Mengukur `header > nav` (`getBoundingClientRect().bottom`) agar tinggi drawer mobile tidak membuat scroll meleset sekitar `260 px`, menambahkan `await nextTick()` pada `onNavClick`, menyinkronkan `scroll-mt-*` ke tinggi navbar aktual (`4rem` / `4.5rem`), dan melepas prefix `Lazy` dari seksi beranda statis agar posisi `#layanan` dan `#kontak-darurat` selalu langsung akurat.
- **Responsivitas Layar Sempit dan Tablet (`components/sections/Hero.vue`, `components/sections/EmergencyContacts.vue`, `components/sections/FeaturedBanners.vue`, `components/ui/Navbar.vue`, `components/ui/Footer.vue`, `components/ui/ServiceCard.vue`, `components/CustomSelect.vue`, `components/A11yStatsDashboard.vue`, `pages/informasi/index.vue`)**: Mencegah kartu statistik Hero dan tombol `Kunjungi Portal Investasi` meluap di `320 px`, mencegah teks CTA Hero patah di `1024 px`, menghilangkan celah kosong `PLN Sinjai` dan `Kanal Resmi` di `768 px`, membatasi tinggi dropdown `CustomSelect` (`45dvh`) dan drawer mobile (`100dvh`) untuk ponsel mode lanskap, serta menyesuaikan lebar kolom tabel `/informasi` agar bebas scroll horizontal di `1024 px`.
- **Kebocoran Tabel HTML di Detail Dokumen (`pages/informasi/[slug].vue`)**: Menambahkan `overflow-x-auto` pada wadah deskripsi HTML agar tabel lebar tidak menyebabkan scroll horizontal halaman di mobile.

### Dihapus
- **Aset Font dan Poster Lama (`public/fonts/hanken-grotesk-latin.woff2`, `public/fonts/public-sans-latin.woff2`, `public/poster.webp`, `public/poster-mobile.webp`)**: Menghapus dua file font yang digantikan `Plus Jakarta Sans` serta dua poster lama yang tidak lagi direferensikan. Berkas mentah `public/bupati_wakil_sinjai.png` (3,1 MB) juga dibersihkan sebelum rilis sehingga ukuran folder `public/` turun menjadi `856 KB`.

## [Rilis Sebelumnya]

### Ditambahkan
- **Font Lokal Self-Host (`assets/css/fonts.css`, `public/fonts/`)**: Menyimpan dua variable font `latin` (`hanken-grotesk-latin.woff2` 34,7 KB dan `public-sans-latin.woff2` 26,6 KB) dengan `font-display: swap` dan `unicode-range` latin.
- **Ikon SVG `list-ul` dan `home` (`components/AppIcon.vue`)**: Menambahkan path vektor FontAwesome 7.2.0 agar `error.vue` tidak lagi memuat bundel CSS FontAwesome.
- **Token Desain Sinjai Civic Crimson (`tailwind.config.ts`)**: Menambahkan konfigurasi font (`Hanken Grotesk`, `Public Sans`, `JetBrains Mono`) serta palet warna semantik `civic.*` (`paper #FFF8F2`, `surface #F4EDE6`, `ink #1E1B17`, `ink-soft #28241F`, `muted #57534E`, `line #E8E1DB`, `crimson #991B1B`, `crimson-dark #7F1D1D`, `gold #B45309`, `emerald #15803D`).
- **Daftar Dokumen Terkait (`pages/informasi/[slug].vue`)**: Menarik hingga 3 dokumen sejenis berdasarkan `kategori` dari endpoint `/api/v1/informasi-pemkab` (di luar dokumen aktif, fail-safe jika gagal atau kosong, dan dilindungi request guard).
- **Header Content-Security-Policy (`vercel.json`)**: Menambahkan kebijakan CSP yang membatasi sumber skrip, gaya, font, koneksi API, dan iframe sesuai layanan yang dipakai portal.

### Diubah
- **Penyederhanaan Font ke 2 Family Self-Host (`nuxt.config.ts`, `app.vue`, `tailwind.config.ts`, `vercel.json`, `components/*`, `pages/informasi/*`, `error.vue`)**: Menghapus stylesheet/preconnect Google Fonts serta `JetBrains Mono` (`31,3 KB` dan 51 kelas `font-mono`), menambahkan `preload` lokal untuk `Public Sans` dan `Hanken Grotesk`, mempertahankan `tabular-nums` pada angka/tanggal/telepon/paginasi, menaikkan kode `404` di `error.vue` ke `font-display font-extrabold`, serta menghapus domain Google Fonts dari CSP `vercel.json`.
- **Keterbacaan Teks Mikro & Konsistensi Branding (`components/ui/Navbar.vue`, `components/ui/Footer.vue`, `components/sections/EmergencyContacts.vue`)**: Menaikkan teks label `text-[10px]` ke `text-[11px]`, menyamakan lockup header dan footer ke `Pemkab Sinjai` / `Portal Resmi` dengan kotak lambang `bg-civic-paper` dan tautan beranda `<NuxtLink>`, serta merapikan baris copyright menjadi `© tahun Pemerintah Kabupaten Sinjai` dan `Dikelola oleh Diskominfo-SP`.
- **Proporsi Poster Hero Desktop (`components/sections/Hero.vue`)**: Melepas batas `lg:h-[296px]` dan padding `lg:p-0` agar poster resmi mengisi penuh lebar kolom `4/12` (hingga sekitar 390 px di `xl:`) tanpa crop maupun strip kosong samping.
- **Meta Keywords Beranda (`app.vue`)**: Menghapus frase usang `sinjai bersatu` agar selaras dengan judul hero `Kabupaten Sinjai`.
- **Tata Letak Beranda Bento (`pages/index.vue`, `components/sections/Hero.vue`, `components/sections/Services.vue`, `components/ui/ServiceCard.vue`, `components/sections/EmergencyContacts.vue`, `components/sections/PriorityPrograms.vue`, `components/sections/FeaturedBanners.vue`, `components/sections/VisionMission.vue`, `components/ui/Navbar.vue`, `components/ui/Footer.vue`)**: Menerapkan tata letak Bento `8/4` di atas layar pertama dengan judul hero `Kabupaten Sinjai #samasamaki`, poster resmi utuh (`md:h-[360px] lg:h-[296px]`), grid hairline layanan digital tanpa kartu bersarang maupun nomor urut, kontak darurat ringkas 2 kolom di `sm:/xl:` dengan seluruh 5 instansi dan 8 nomor `tel:`, banner Investasi dan SP4N LAPOR kontras, serta bidang Visi dan Misi merah gelap 2 kolom di atas footer.
- **Tampilan Halaman Publik, Admin, dan Error (`pages/informasi/index.vue`, `pages/informasi/[slug].vue`, `components/CustomSelect.vue`, `components/Breadcrumbs.vue`, `components/A11yStatsDashboard.vue`, `error.vue`, `layouts/default.vue`, `app.vue`)**: Menyelaraskan seluruh komponen ke token `civic.*`, mengubah warna widget `a11y-sinjaikab` ke `#991B1B`, menyusun urutan kartu detail dokumen mobile (`Deskripsi -> Metadata -> Pratinjau -> Dokumen Terkait -> Kembali ke Daftar`), mengganti gambar logo error/admin ke `sinjai.webp`, dan menambahkan gaya `@media print`.
- **Optimasi CSS FontAwesome per Rute (`nuxt.config.ts`, `pages/informasi/index.vue`, `pages/informasi/[slug].vue`, `components/A11yStatsDashboard.vue`, `error.vue`)**: Memindahkan impor `assets/css/fontawesome.css` dari konfigurasi global ke empat berkas yang benar-benar memakai ikon `<i>`, memangkas sekitar 56,6 KB CSS inline dan 112 KB font `fa-solid-900.woff2` dari halaman beranda.
- **Perapian Microcopy & Konsistensi Istilah (`pages/index.vue`, `pages/informasi/index.vue`, `pages/informasi/[slug].vue`, `components/sections/*`, `components/ui/ServiceCard.vue`, `components/CustomSelect.vue`, `components/Breadcrumbs.vue`, `components/A11yStatsDashboard.vue`, `error.vue`)**: Memperjelas deskripsi layanan digital (`PPID` menjadi `Situs Resmi PPID`), membedakan judul 404 dokumen vs halaman, menyelaraskan istilah `Berkas`, `instansi`, `Salin Tautan`, `PSC Dinas Kesehatan`, `Pemerintah Kabupaten Sinjai`, dan `Lokasi halaman`, menambahkan tombol `Reset Filter` saat pencarian kosong, serta memisahkan pesan error `401`/`403`, `503`, dan gangguan jaringan pada login admin.

### Diperbaiki
- **Zona Waktu Tahun Copyright (`components/ui/Footer.vue`)**: Menggunakan `Intl.DateTimeFormat` dengan `timeZone: "Asia/Makassar"` untuk `currentYear` agar tidak terjadi hydration mismatch saat pergantian tahun antara server UTC dan klien WITA.
- **Kebocoran Inline CSS FontAwesome di Beranda (`error.vue`, `components/AppIcon.vue`)**: Menghapus impor `assets/css/fontawesome.css` dari `error.vue` dan mengganti ikon tombol ke `<AppIcon>` agar Nuxt berhenti menyuntikkan 52,4 KB CSS FontAwesome dan referensi `fa-solid-900.woff2` ke HTML `/`.
- **Keamanan Autentikasi Statistik Admin (`nuxt.config.ts`, `server/api/a11y/stats.get.ts`)**: Menghapus fallback rahasia hardcoded `a11yAdminSecret`, mengembalikan HTTP `503` jika `A11Y_ADMIN_SECRET` belum dikonfigurasi, menghapus autentikasi via query `?key=` (hanya menerima header `x-a11y-key`), dan membandingkan digest SHA-256 dengan `crypto.timingSafeEqual`.
- **Validasi Path Proxy PPID (`server/api/ppid/[...slug].ts`)**: Membatasi path proxy hanya ke pola `informasi-pemkab` dan menolak karakter `..`, `\`, serta `%` dengan HTTP `400`.
- **Sanitasi Deskripsi HTML & Dynamic OG Route (`pages/informasi/[slug].vue`, `nuxt.config.ts`)**: Menerapkan allowlist `sanitizeDescriptionHtml()` sebelum render `v-html`, dan mengubah `routeRules` `"/informasi/**"` menjadi `"/informasi/*"` agar query string `/informasi` tetap dinamis untuk Open Graph.
- **Scroll Anchor & Adaptasi Layar Sentuh (`composables/useScrollTo.ts`, `pages/index.vue`, `layouts/default.vue`, `components/sections/*`, `components/ui/*`, `pages/informasi/*`, `components/A11yStatsDashboard.vue`, `error.vue`)**: Menghitung offset scroll dinamis dari tinggi `<header>` ditambah 16 px (`window.scrollY`), menjadikan `SectionsServices` dan `SectionsEmergencyContacts` non-lazy, memperbarui `scroll-mt` dengan `env(safe-area-inset-top)`, menjaga safe-area horizontal/vertikal di seluruh breakpoint, mempertahankan target sentuh `min-h-11` pada layar sentuh (`pointer:fine`), menambahkan `motion-reduce:animate-none` dan `.fa-spin`, menambahkan `aria-label` pada tabel serta tombol mobile `Lihat Detail`, menyinkronkan `imageSizes` preload hero ke `400px`, dan menghapus `useRouter()` tak terpakai di `error.vue`.
- **Aksesibilitas Komponen Dropdown (`components/CustomSelect.vue`)**: Menambahkan atribut ARIA `listbox`/`option` (`aria-haspopup`, `aria-expanded`, `aria-controls`, `aria-selected`, `aria-activedescendant`), navigasi keyboard penuh (`ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Space`, `Escape`), serta pemulihan fokus ke tombol pemicu.
- **Aksesibilitas Halaman Publik & Daftar Informasi (`pages/informasi/index.vue`, `pages/informasi/[slug].vue`, `components/Breadcrumbs.vue`, `error.vue`)**: Menambahkan `aria-label` pada filter dan tombol aksi, `scope="col"` pada header tabel, `aria-busy` dan `role="status"`/`role="alert"` (`aria-live="polite"`) untuk status pemuatan serta notifikasi, penandaan ikon/SVG dekoratif dengan `aria-hidden="true"`, dan menghormati preferensi `prefers-reduced-motion`.
- **Aksesibilitas Dashboard Statistik & Halaman Utama (`components/A11yStatsDashboard.vue`, `components/ui/Navbar.vue`, `components/ui/Footer.vue`, `components/sections/Hero.vue`, `components/sections/VisionMission.vue`, `components/sections/EmergencyContacts.vue`, `components/sections/FeaturedBanners.vue`, `components/ui/ServiceCard.vue`, `layouts/default.vue`, `composables/useScrollTo.ts`)**: Menambahkan skip link, label formulir dan atribut `aria-invalid`/`aria-describedby` pada form login admin, merapikan hierarki heading, menambahkan indikator fokus `focus-visible` dan kontras teks WCAG AA, serta menonaktifkan animasi/gulir halus saat `prefers-reduced-motion: reduce` aktif.
- **Konsistensi Metadata SEO & Structured Data (`app.vue`, `pages/index.vue`, `pages/admin/a11y-stats.vue`, `pages/informasi/index.vue`, `pages/informasi/[slug].vue`, `error.vue`)**: Memindahkan `preload` gambar hero khusus ke halaman beranda, mengonsolidasikan metadata `/admin/a11y-stats` dengan `noindex, nofollow`, menyelaraskan `og:url` dengan `canonical`, menerapkan `noindex, follow` pada hasil pencarian query di `/informasi`, menyanitasi parameter query pada judul/deskripsi, menggabungkan JSON-LD `DigitalDocument` dan `BreadcrumbList` dalam satu `@graph`, serta menambahkan metadata pada halaman error.

### Diubah
- **Standarisasi Dokumentasi (`README.md`)**: Menyelaraskan struktur `README.md` menjadi empat bagian baku yaitu `Fitur Utama`, `Prasyarat Sistem`, `Langkah Instalasi`, dan `Perintah Operasional Utama`.

### Dihapus
- **Aset Duplikat `public/poster.png`**: Menghapus berkas PNG 1,5 MB yang sudah tidak direferensikan kode karena portal memakai `poster.webp` dan `poster-mobile.webp`.

### Added
- Penambahan migrasi tabel `public.ppid_documents` ([`supabase/migrations/20261124000000_create_ppid_documents_table.sql`](./supabase/migrations/20261124000000_create_ppid_documents_table.sql)) beserta helper `getPpidDocumentMetaFromSupabase` dan `getPpidDocumentsForSitemapFromSupabase` di [`server/utils/supabase.ts`](./server/utils/supabase.ts) untuk cache metadata dokumen PPID dan sitemap.
- Penambahan endpoint metadata SSR ([`server/api/document-meta/[slug].get.ts`](./server/api/document-meta/[slug].get.ts)) dengan cache SWR 10 menit dan fallback dataset lokal ([`server/data/fallback-documents.json`](./server/data/fallback-documents.json)) agar metadata dokumen tetap tersedia saat API PPID tidak dapat dijangkau dari server.
- Penambahan seksi Kontak Darurat pada halaman utama ([`components/sections/EmergencyContacts.vue`](./components/sections/EmergencyContacts.vue) dan [`pages/index.vue`](./pages/index.vue)) yang memuat akses panggilan darurat Polres Sinjai, PSC Dinas Kesehatan, Pemadam Kebakaran (Posko Induk, Sektor Bikeru, Sektor Manipi), TRC BPBD Sinjai, dan PLN Sinjai.
- Penambahan tautan pintas navigasi Kontak Darurat pada footer ([`components/ui/Footer.vue`](./components/ui/Footer.vue)).
- Penambahan data path SVG ikon kontak darurat dan dukungan fallback kelas ikon FontAwesome pada komponen ikon ([`components/AppIcon.vue`](./components/AppIcon.vue)).
- Penambahan tautan resmi dan kartu banner khusus SP4N LAPOR Pemerintah Kabupaten Sinjai pada seksi banner unggulan halaman utama ([`components/sections/FeaturedBanners.vue`](./components/sections/FeaturedBanners.vue)).
- Penambahan ikon megafon (*bullhorn*) berbasis SVG FontAwesome pada komponen ikon ([`components/AppIcon.vue`](./components/AppIcon.vue)).
- Penambahan *browser-like headers* (`User-Agent`, `Referer`, `Accept`) pada pemanggilan `$fetch` di [`server/routes/sitemap.xml.ts`](./server/routes/sitemap.xml.ts) agar request live sitemap dari Vercel dapat melewati WAF/ModSecurity server PPID Sinjai setelah IP Vercel di-whitelist, sehingga sitemap menjadi realtime tanpa bergantung pada dataset cadangan.

### Changed
- Pembaruan [`server/api/document-meta/[slug].get.ts`](./server/api/document-meta/[slug].get.ts), [`server/routes/sitemap.xml.ts`](./server/routes/sitemap.xml.ts), dan [`nuxt.config.ts`](./nuxt.config.ts) agar memprioritaskan pembacaan data *realtime* dari tabel Supabase `ppid_documents` dengan cache sitemap 15 menit (`swr: 900`) dan fallback `lastmod` dari `published_at`.
- Penetapan region serverless Vercel ke Singapura (`"regions": ["sin1"]`) pada [`vercel.json`](./vercel.json) untuk menurunkan latensi dan meningkatkan kompatibilitas *live fetch* SSR ke API PPID.
- Pembaruan snapshot dataset cadangan dokumen PPID Sinjai ([`server/data/fallback-documents.json`](./server/data/fallback-documents.json)) menjadi 79 dokumen terbaru termasuk dokumen terkini agar metadata SSR dan sitemap tetap mutakhir.
- Perombakan seksi banner potensi investasi menjadi banner unggulan berjajar 2 kolom (*grid* responsif) untuk menampilkan Peta Potensi Investasi dan Layanan Pengaduan SP4N LAPOR secara proporsional ([`components/sections/FeaturedBanners.vue`](./components/sections/FeaturedBanners.vue) dan [`pages/index.vue`](./pages/index.vue)).
- Pembaruan berkala snapshot dataset cadangan dokumen PPID Sinjai ([`server/data/fallback-documents.json`](./server/data/fallback-documents.json)) untuk keandalan sitemap publik.

### Fixed
- Penggantian kelas `blur-3xl` dan `blur-2xl` pada elemen dekoratif di [`components/sections/Hero.vue`](./components/sections/Hero.vue) dan [`components/sections/FeaturedBanners.vue`](./components/sections/FeaturedBanners.vue) menjadi gradien CSS standar tanpa `filter: blur(...)` untuk mencegah bug compositing GPU WebKit iOS yang memunculkan artefak kotak hitam di pojok kiri atas viewport.
- Perbaikan validasi domain dan tipe event pada endpoint telemetri aksesibilitas ([`server/api/a11y/telemetry.post.ts`](./server/api/a11y/telemetry.post.ts) dan [`server/utils/supabase.ts`](./server/utils/supabase.ts)): menambahkan `isAllowedTelemetryDomain` yang memvalidasi hostname serta membatasi pencatatan hanya untuk domain resmi ekosistem Kabupaten Sinjai (`sinjaikab.go.id`, `*.sinjaikab.go.id`, `*.desa.id`) di luar subdomain layanan cPanel (`mail.`, `webmail.`, `cpanel.`, dan sejenisnya).
- Perbaikan pemotongan meta description pada [`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue): menghapus tanda baca akhir (`.,;:`) sebelum menambahkan elipsis (`...`) agar tidak muncul empat titik (`....`).
- Perbaikan fallback metadata SSR untuk dokumen baru pada [`server/api/document-meta/[slug].get.ts`](./server/api/document-meta/[slug].get.ts): menambahkan `formatSlugToTitle` sebagai fallback judul dari slug saat *live fetch* terblokir dan slug belum masuk snapshot lokal, membedakan respons HTTP `404`/`422`, serta menaikkan timeout *live fetch* menjadi `5000` ms.
- Perbaikan render SSR meta title, meta description, Open Graph (`og:title`, `og:description`), Twitter Card, dan JSON-LD (`DigitalDocument` dan `BreadcrumbList`) pada halaman detail informasi publik ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)), disertai sanitasi tag serta entitas HTML pada deskripsi dokumen dan penyeragaman akhiran judul.
- Penambahan opsi filter Dokumen SAQ dan Informasi Berkala pada form filter informasi publik ([`pages/informasi/index.vue`](./pages/informasi/index.vue)): mengintegrasikan pemindaian dinamis terhadap kategori dan jenis dokumen nyata dari dataset dokumen yang aktif guna melengkapi kamus kategori API.
- Perbaikan responsivitas dan pemotongan teks panjang pada form filter informasi publik ([`pages/informasi/index.vue`](./pages/informasi/index.vue) dan [`components/CustomSelect.vue`](./components/CustomSelect.vue)): menambahkan kelas `min-w-0` pada pembungkus kolom flex dan tombol trigger dropdown agar pemotongan teks elipsis (`truncate`) berfungsi saat memilih kategori panjang seperti *"Monitoring, Evaluasi dan Pelaporan"*, sehingga tombol reset tidak terdorong keluar dari kartu.
- Penyederhanaan placeholder jenis dokumen menjadi `"Semua Jenis Dokumen"` pada [`pages/informasi/index.vue`](./pages/informasi/index.vue) guna mencegah pembengkakan lebar dropdown akibat teks kategori panjang serta menyelaraskan dengan aturan anti-tanda kurung.
- Eliminasi pesan error `[Sync Sitemap Data] Network error (will retain existing snapshot): socket hang up` saat Vercel build dengan menambahkan deteksi variabel lingkungan `VERCEL` pada [`scripts/sync-sitemap-data.mjs`](./scripts/sync-sitemap-data.mjs): script kini otomatis di-skip saat berjalan di Vercel (runtime live fetch menangani pembaruan data), dan hanya dieksekusi dari lingkungan lokal.
- Perbaikan *Cumulative Layout Shift* (CLS) dari `0.021` menuju `0` pada halaman detail dokumen ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)): (1) menghapus skeleton *Deskripsi Dokumen* dari loading state yang menyebabkan layout shift saat card tersebut tidak muncul pada data real (karena kondisional `v-if="dokumen.deskripsi"`), dan (2) mengganti URL background texture eksternal `transparenttextures.com` dengan SVG data URL inline agar tidak ada external resource yang dapat memicu layout shift.
- Perbaikan respons HTTP 404 yang benar saat dokumen PPID tidak ditemukan ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)): menambahkan `watchEffect` dengan `createError({ statusCode: 404, fatal: true })` agar Google tidak mengindeks halaman kosong dengan status `200 OK`, sehingga halaman error Nuxt ([`error.vue`](./error.vue)) dirender dengan HTTP status code yang tepat.
- Peningkatan halaman error ([`error.vue`](./error.vue)): tampilan kini kontekstual berdasarkan kode error (404 vs lainnya) dan asal rute — jika dari halaman detail PPID, menampilkan tombol *"Kembali ke Daftar Dokumen"* beserta pesan yang relevan; jika dari rute lain, menampilkan tombol *"Kembali ke Beranda"* saja.
- Sistem *Hybrid Fallback Sitemap* ([`server/routes/sitemap.xml.ts`](./server/routes/sitemap.xml.ts), [`server/data/fallback-documents.json`](./server/data/fallback-documents.json), dan [`scripts/sync-sitemap-data.mjs`](./scripts/sync-sitemap-data.mjs)): mengintegrasikan penarikan data live API prioritas dengan mekanisme fallback dataset cadangan otomatis agar seluruh 30+ halaman detail dokumen PPID Sinjai selalu 100% terdaftar pada `https://sinjaikab.go.id/sitemap.xml` untuk pengindeksan Google, terlepas dari pemblokiran firewall serverless Vercel oleh server PPID.
- Optimalisasi proxy API PPID Nitro internal ([`server/api/ppid/[...slug].ts`](./server/api/ppid/[...slug].ts)) menggunakan `defineCachedEventHandler` dengan in-memory cache (`maxAge: 600`, `swr: true`), memangkas waktu respon dari ~3.000ms menjadi ~3.7ms.
- Indikator pemuatan rute global `<NuxtLoadingIndicator color="#b91c1c" :height="3" :throttle="0" />` pada [`app.vue`](./app.vue) untuk umpan balik transisi rute instan.
- Tombol aksi eksternal *"Buka di Tab Baru"* dan atribut `allow="fullscreen"` pada header pratinjau Google Drive ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)) untuk kenyamanan pembacaan berkas.
- Persistensi peta opsi kategori dan jenis dokumen menggunakan `useState('ppid-kategori-jenis')` pada [`pages/informasi/index.vue`](./pages/informasi/index.vue) agar pilihan filter tidak hilang saat pencarian menghasilkan 0 dokumen.

### Changed
- Penyederhanaan Meta Title & Meta Description SEO ([`app.vue`](./app.vue), [`pages/informasi/index.vue`](./pages/informasi/index.vue), dan [`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)):
  - **Beranda / Global ([`app.vue`](./app.vue))**: Mengubah `pageTitle` menjadi `"Pemerintah Kabupaten Sinjai"` (menghapus slogan dan tagar) dan `pageDescription` menjadi ringkas dan minimalis (`"Portal resmi Pemerintah Kabupaten Sinjai."`).
  - **Daftar Informasi Publik ([`pages/informasi/index.vue`](./pages/informasi/index.vue) & [`nuxt.config.ts`](./nuxt.config.ts))**: Menghapus aturan cache SWR statis pada rute `/informasi` agar parameter filter query string (seperti `?jenis_dokumen=IPKD` dan `?search=...`) dievaluasi dinamis via on-demand SSR; menyederhanakan format `pageTitle` dan `pageDescription` menjadi ringkas tanpa narasi panjang/berulang; serta menyelaraskan `og:url`, `og:title`, `twitter:title`, dan `twitter:description` agar tautan yang dibagikan ke WhatsApp dan media sosial menampilkan preview judul dan deskripsi yang sesuai dengan filter aktif.
  - **Detail Dokumen ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue))**: Menghapus kalimat imbuhan dan frasa berulang pada deskripsi dokumen maupun fallback, menyajikan deskripsi ringkas dan to-the-point (`Dokumen <Judul> - Pemerintah Kabupaten Sinjai.`).
- Penataan kondisi paginasi dokumen ([`pages/informasi/index.vue`](./pages/informasi/index.vue)): kontainer paginasi beserta tombol navigasi kini otomatis disembunyikan sepenuhnya dari DOM jika jumlah data hanya mencakup 1 halaman ($\le 10$ dokumen) menggunakan *multi-guard condition* (`showPagination && visiblePages.length > 1`).
- Penyederhanaan tampilan pratinjau dokumen ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)): menghapus paragraf deskripsi dan tombol tautan berlebih pada placeholder berkas Google Drive serta memperpendek label tombol aksi menjadi *"Lihat Pratinjau"* untuk menciptakan tampilan visual yang bersih dan minimalis.
- Peningkatan kepatuhan kontras warna WCAG AA ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)): menyesuaikan warna status sifat akses dokumen dari `text-emerald-600` menjadi `text-emerald-700` (rasio kontras $> 5.2:1$) dan subteks skeleton ke `text-slate-500` guna mengeliminasi seluruh temuan isu kontras Lighthouse.
- Optimasi pratinjau dokumen on-demand ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)): menerapkan pemuatan bersyarat interaktif (*on-demand preview button*) untuk berkas iframe Google Drive guna mengeliminasi 14 third-party cookies dan pesan pelanggaran CSP framing (`frame-ancestors`) di browser console, sehingga meningkatkan skor audit Lighthouse Best Practices menuju 95-100.
- Optimasi performa webfont dan payload CSS ([`assets/css/fontawesome.css`](./assets/css/fontawesome.css) dan [`nuxt.config.ts`](./nuxt.config.ts)): menerapkan deklarasi `@font-face { font-display: swap; }` untuk mengeliminasi pemblokiran render 490ms pada audit Lighthouse, serta modularisasi pustaka FontAwesome (hanya mengimpor `fontawesome.min.css` dan `solid.min.css`) yang memangkas ukuran bundel CSS sebesar ~24 kB (~10 kB gzip).
- Peningkatan kontras warna aksesibilitas WCAG AA ([`pages/informasi/index.vue`](./pages/informasi/index.vue) dan [`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)): meningkatkan elemen berbobot kontras rendah (`text-slate-400` ke `text-slate-500` / rasio $> 4.5:1$) pada nomor urut tabel dokumen, fallback nama organisasi, tanggal kartu mobile, serta label metadata dokumen untuk meloloskan skor audit aksesibilitas (Lighthouse/Axe).
- Penyempurnaan styling dan aksesibilitas komponen paginasi ([`pages/informasi/index.vue`](./pages/informasi/index.vue)): tombol nomor dan panah kini berukuran kubus seragam presisi (`w-9 h-9 sm:w-10 sm:h-10 rounded-xl`), perbaikan perataan elipsis `...`, penyempurnaan efek bayangan aktif (`shadow-md shadow-red-700/25`), serta penambahan atribut aksesibilitas lengkap (`aria-label`, `title`, `aria-current="page"`).
- Penyelarasan desain token halaman error ([`error.vue`](./error.vue)) dengan design system Sinjai: standardisasi warna ke palet `slate-*` (`bg-slate-50`, `text-slate-900`, `text-slate-600`), tipografi angka `font-black`, sudut tombol `rounded-xl` dengan bayangan `shadow-md shadow-red-700/20`, dan focus ring `focus:ring-4 focus:ring-red-700/20`.
- Tombol *"Kembali ke Daftar"* pada [`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue) kini cerdas memprioritaskan `router.back()` untuk mempertahankan state filter pencarian dan halaman paginasi sebelumnya.
- Pembersihan parameter query URL pada `updateRoute` ([`pages/informasi/index.vue`](./pages/informasi/index.vue)) agar query string yang kosong tidak mengotori riwayat navigasi peramban.

- Penambahan konfigurasi router resmi [`app/router.options.ts`](./app/router.options.ts) untuk memastikan navigasi antar halaman selalu otomatis *scroll to top* (`top: 0, left: 0`), serta penyelarasan tombol kembali pada [`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue) dan hook `onMounted` pada [`pages/informasi/index.vue`](./pages/informasi/index.vue) agar layar selalu kembali ke posisi paling atas saat berpindah dari halaman detail ke daftar dokumen.
- Perbaikan pengambilan data produksi ([`pages/informasi/index.vue`](./pages/informasi/index.vue) dan [`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)): mengembalikan pemanggilan API langsung ke `https://ppidkab.sinjaikab.go.id/api/v1` pada produksi (`import.meta.dev ? '/api/ppid' : ...`) dan menyetel `server: false` guna mengatasi kendala data kosong akibat pemblokiran IP serverless datacenter luar negeri (Vercel) oleh firewall server PPID Sinjai, dengan tetap memanfaatkan proxy lokal saat lingkungan pengembangan (*dev*).
- Mengeliminasi *hydration mismatch* pada halaman daftar dan detail dokumen dengan standardisasi `await useAsyncData` di kedua halaman.
- Penyelarasan zona waktu `timeZone: 'Asia/Makassar'` (WITA) pada seluruh fungsi pemformat tanggal `toLocaleDateString` untuk mencegah inkonsistensi hidrasi tanggal antara server (UTC) dan peramban klien.
- Normalisasi karakter baris baru (`\r\n` ke `\n`) pada teks deskripsi dokumen untuk mengeliminasi diskrepansi text node DOM saat SSR hidrasi.
- Perbaikan sinkronisasi state antara tabel dan dropdown filter saat kembali ke halaman daftar dokumen melalui implementasi dynamic cache key `useAsyncData` berbasis hash filter aktif (`informasi-pemkab-` + query) serta verifikasi hash `_filtersHash` di `onMounted`.
- Perbaikan *label glitch* pada [`components/CustomSelect.vue`](./components/CustomSelect.vue) dengan menambahkan fallback `hasActiveValue` pada `displayLabel` agar teks filter tidak keliru kembali ke placeholder saat opsi sedang diproses.

### Changed
- Penyelarasan tombol CTA Hero ([`components/sections/Hero.vue`](./components/sections/Hero.vue)): Tombol 1 diseragamkan menjadi **"Layanan Digital"** (menuju `#layanan`) dan Tombol 2 menjadi **"Informasi Publik"** (menuju `/informasi`) dengan ikon monokrom yang selaras dengan warna teks.
- Penyederhanaan Navbar ([`components/ui/Navbar.vue`](./components/ui/Navbar.vue)): Menghapus menu tengah, tombol hamburger, dan drawer navigasi mobile; tombol aksi kanan disetel konsisten sebagai **"Portal Berita"** (`https://humas.sinjaikab.go.id/`) di desktop dan mobile.
- Penyempurnaan tabel informasi publik ([`pages/informasi/index.vue`](./pages/informasi/index.vue)): Mengubah judul kolom menjadi **"Judul Dokumen"** dan menghapus teks deskripsi pada baris tabel serta kartu mobile untuk mengeliminasi lonjakan tinggi baris (*layout shift*) saat di-hover.
- Penyesuaian jarak vertikal atas banner Hero informasi publik ([`pages/informasi/index.vue`](./pages/informasi/index.vue)) menjadi `pt-28 sm:pt-32 md:pt-36` agar proporsional dan tidak mepet terhadap *fixed navbar*.
- Penyesuaian tata letak dan padding kartu banner potensi investasi ([`components/sections/InvestmentBanner.vue`](./components/sections/InvestmentBanner.vue)).
- Penyesuaian teks tombol kembali pada halaman detail informasi publik ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)) menjadi lebih ringkas (*"Kembali ke Daftar"*).
- Pemindahan tombol aksi unduh dokumen dan bagikan ke bagian bawah kartu pratinjau dokumen ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)) tanpa teks tambahan, dengan bilah sisi (*sidebar*) kanan (kartu metadata dan tombol kembali) disetel tetap melayang (*sticky* `lg:sticky lg:top-28`).
- Pembersihan ikon-ikon dekoratif berlebihan pada tabel daftar dokumen ([`pages/informasi/index.vue`](./pages/informasi/index.vue)), kartu dokumen mobile, serta item rincian metadata halaman detail ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)) dengan tetap mempertahankan ikon identitas pada setiap header bagian.
- Pengoptimalan menyeluruh responsivitas tata letak di seluruh ukuran layar (*mobile*, tablet, desktop): penyesuaian tinggi pratinjau dokumen responsif bertingkat (`h-[480px] sm:h-[620px] md:h-[720px]`), penambahan horizontal scroll halus (`overflow-x-auto min-w-[760px]`) pada tabel desktop agar tidak tertekan di layar tablet, pengoptimalan padding kartu, penyesuaian paginasi mobile, serta penambahan badge jenis dokumen dan tombol aksi sentuh yang nyaman pada kartu mobile.
- Relokasi tombol aksi unduh dokumen dan bagikan tautan langsung ke header kartu Pratinjau Dokumen ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)), menghilangkan kartu aksi terpisah di bilah sisi (*sidebar*) sehingga posisi kartu Metadata berada di urutan teratas dan tampilan konten menjadi lebih ringkas dan terfokus.
- Standardisasi nama halaman dan entitas SEO dari `Informasi Pemkab` menjadi **`Informasi Publik`** pada judul Hero, meta title, dan skema data terstruktur JSON-LD Schema.org di [`pages/informasi/index.vue`](./pages/informasi/index.vue) dan [`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue).
- Penataan ulang tata letak halaman detail dokumen: kartu Deskripsi Dokumen diposisikan di atas kartu Pratinjau Dokumen, serta pemusatan seluruh metadata (sumber, kategori, jenis, sifat akses, tanggal) secara terstruktur pada Metadata Card di bilah sisi (*sidebar*).
- Penyesuaian jarak Hero halaman detail dokumen (`pt-32 md:pt-36 lg:pt-40` dan `pb-36 md:pb-44 lg:pb-48`) guna memberi ruang yang proporsional dan tidak rapat terhadap *fixed navbar* serta kartu dokumen.
- Penataan formulir filter dokumen pada [`pages/informasi/index.vue`](./pages/informasi/index.vue): menghilangkan label statis, menyeragamkan tinggi kontrol menjadi `h-[48px]`, dan menyelaraskan tombol Cari dan Reset.
- Penyederhanaan kolom aksi pada tabel dokumen menjadi tombol pratinjau tunggal (ikon mata).
- Penyelarasan palet warna dan radius sudut [`components/CustomSelect.vue`](./components/CustomSelect.vue) ke tema desain merah Sinjai (`red-700`, `slate-50`, `rounded-2xl`).
- Format subjudul Hero halaman informasi publik menjadi satu baris lurus yang harmonis.

### Fixed
- Perbaikan URL unduhan dokumen pada [`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue) agar mengarah langsung ke berkas fisik asli storage PPID (`https://ppidkab.sinjaikab.go.id/storage/...` atau Google Drive) guna mengatasi galat HTTP 404 dari URL redirect domain lama.
- Penanganan status error dan tidak ditemukannya dokumen pada halaman detail yang kini terbingkai rapi di dalam kontainer utama dengan tombol navigasi kembali ke daftar dokumen.

### Removed
- Menghapus tag `<picture>` logo besar di atas judul Hero banner pada [`pages/informasi/index.vue`](./pages/informasi/index.vue) untuk mengeliminasi logo ganda dan tampilan buram di layar retina.
- Menghapus logo *watermark* berulang pada latar belakang tabel dokumen ([`pages/informasi/index.vue`](./pages/informasi/index.vue)) sehingga tampilan tabel menjadi putih bersih dan menghemat request aset eksternal 143 KB.
- Menghapus komponen breadcrumbs dari banner Hero [`pages/informasi/index.vue`](./pages/informasi/index.vue) dan [`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue) demi estetika hero yang bersih, simetris, dan lapang.

### Fixed
- Mengembalikan pengambilan data daftar informasi ([`pages/informasi/index.vue`](./pages/informasi/index.vue)) dan detail dokumen ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)) ke sisi klien (`server: false` dengan pelindung `<ClientOnly>`) guna mencegah galat timeout dan daftar dokumen kosong akibat pemblokiran IP server datacenter luar negeri oleh firewall server API PPID.
- Mengaktifkan Server-Side Rendering (SSR) penuh pada halaman daftar informasi ([`pages/informasi/index.vue`](./pages/informasi/index.vue)) dan detail dokumen ([`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue)) dengan melepas pembungkus `<ClientOnly>` agar konten teks dokumen dapat dirayapi langsung oleh bot mesin pencari dalam respon HTML awal.
- Standardisasi pola `titleTemplate` (`%s - Pemerintah Kabupaten Sinjai`) dan penentuan Canonical URL dinamis yang presisi per rute aktif tanpa query string filter guna mencegah *duplicate content penalty*.
- Pembaruan berkas [`public/robots.txt`](./public/robots.txt) dengan menambahkan aturan pengecualian indeks untuk halaman internal/admin (`Disallow: /admin` dan `Disallow: /admin/`).
- Penyesuaian styling Navbar ([`components/ui/Navbar.vue`](./components/ui/Navbar.vue)): navbar otomatis berlatar belakang putih solid (`bg-white/95`) dan padding kompak (`py-3`) pada sub-halaman non-beranda (`route.path !== '/'`) guna memastikan keterbacaan teks logo dan kontras tombol di atas banner merah tua.
- Penambahan watcher rute pada Navbar untuk menutup drawer menu navigasi mobile secara otomatis saat berpindah halaman dan menyinkronkan status scroll seketika.
- Penyesuaian jarak vertikal atas konten hero (`pt-20 md:pt-24`) pada [`pages/informasi/index.vue`](./pages/informasi/index.vue) dan [`pages/informasi/[slug].vue`](./pages/informasi/[slug].vue) agar breadcrumbs dan judul dokumen tidak tertutup di bawah bilah navigasi tetap (*fixed navbar*).

### Removed
- Menghapus berkas statis `public/sitemap.xml` karena telah digantikan sepenuhnya oleh endpoint server Nitro dinamis `/sitemap.xml`.

### Added
- Sistem telemetri dan endpoint API statistik widget aksesibilitas `a11y-sinjaikab` (`server/api/a11y/telemetry.post.ts` dan `server/api/a11y/stats.get.ts`) dengan integrasi Supabase PostgreSQL (`server/utils/supabase.ts`) dan skema tabel database (`server/database/a11y_schema.sql`).
- Menghubungkan kredensial proyek Supabase resmi (`rsnxumcwrpwczatxujyr.supabase.co`) ke konfigurasi server.
- Dashboard visualisasi telemetri aksesibilitas terproteksi pada rute `/admin/a11y-stats` (`components/A11yStatsDashboard.vue`) dengan kartu KPI, distribusi fitur ramah disabilitas, tabel domain terdaftar, dan feed interaksi *realtime*.

### Changed
- Memperbaiki judul halaman (*document title*) pada rute `/admin/a11y-stats` menjadi `Statistik Aksesibilitas - Pemerintah Kabupaten Sinjai` serta menyematkan direktif meta `robots: noindex, nofollow` guna mencegah pengindeksan mesin pencari pada halaman internal.
- Menggabungkan statistik domain `www` ke apex domain utama (contoh: `www.panaikang.desa.id` otomatis disatukan ke `panaikang.desa.id`) pada saat pencatatan telemetri ([`server/api/a11y/telemetry.post.ts`](./server/api/a11y/telemetry.post.ts)) maupun agregasi visualisasi dashboard ([`server/utils/supabase.ts`](./server/utils/supabase.ts)).
- Mengecualikan domain pratinjau Vercel (`*.vercel.app`) dan path dashboard admin (`/admin/a11y-stats`) secara menyeluruh pada [`server/api/a11y/telemetry.post.ts`](./server/api/a11y/telemetry.post.ts) serta menyaring keluaran pembacaan data analitik pada [`server/utils/supabase.ts`](./server/utils/supabase.ts).
- Menghapus interval penyegaran otomatis (*auto-refresh*) pada [`components/A11yStatsDashboard.vue`](./components/A11yStatsDashboard.vue) dan mengembalikannya ke tombol segarkan manual.
- Menghapus seluruh nilai *hardcoded* kredensial Supabase pada [`nuxt.config.ts`](./nuxt.config.ts) agar konfigurasi sepenuhnya diambil dari Environment Variables (`SUPABASE_URL` dan `SUPABASE_KEY`) pada dashboard Vercel, serta menyediakan berkas acuan [`.env.example`](./.env.example).
- Mengecualikan pencatatan telemetri pada path `/admin/a11y-stats` di endpoint [`server/api/a11y/telemetry.post.ts`](./server/api/a11y/telemetry.post.ts) agar inspeksi dashboard tidak dihitung ke dalam analitik tayangan publik.
- Memperbarui daftar preferensi fitur pada [`components/A11yStatsDashboard.vue`](./components/A11yStatsDashboard.vue) agar selalu menampilkan seluruh 7 fitur aksesibilitas resmi secara lengkap beserta rasio penggunaan masing-masing.
- Mengoptimasi sistem sinkronisasi telemetri aksesibilitas dengan auto-refresh berkala (10 detik) dan penonaktifan cache browser/CDN (`Cache-Control: no-store`) pada endpoint [`server/api/a11y/stats.get.ts`](./server/api/a11y/stats.get.ts) serta [`components/A11yStatsDashboard.vue`](./components/A11yStatsDashboard.vue).
- Memperbaiki kalkulasi inkrementasi akumulasi tayangan website terpasang pada [`server/utils/supabase.ts`](./server/utils/supabase.ts) agar bertambah akurat setiap tayangan baru masuk.
- Merombak tampilan dashboard statistik `/admin/a11y-stats` (`components/A11yStatsDashboard.vue`) dengan desain minimalis terang (*light & clean*), menampilkan 4 metrik ringkas (Domain, Tayangan, Buka Panel, Fitur Digunakan), distribusi preferensi fitur ramah disabilitas, daftar website terpasang, serta tabel riwayat interaksi terkini secara terstruktur tanpa elemen berlebihan.
- Memindahkan dependensi inti `nuxt`, `@nuxtjs/tailwindcss`, dan `@fortawesome/fontawesome-free` dari `devDependencies` ke `dependencies` pada [`package.json`](./package.json) guna memastikan tersedianya binary eksekusi `nuxt` saat proses instalasi production di Vercel.
- Memperbarui posisi tombol pemicu widget aksesibilitas `a11y-sinjaikab` menjadi pojok kiri bawah (`bottom-left`) pada [`nuxt.config.ts`](./nuxt.config.ts).
- Memperbarui URL CDN integrasi widget aksesibilitas `a11y-sinjaikab` pada [`nuxt.config.ts`](./nuxt.config.ts) mengarah ke cabang `@main` agar selalu sinkron dengan rilis terbaru.

### Added
- Integrasi widget aksesibilitas `a11y-sinjaikab` (`kalamangna/a11y-sinjaikab`) via CDN jsDelivr rilis [`v1.0.0`](https://github.com/kalamangna/a11y-sinjaikab/releases/tag/v1.0.0) pada [`nuxt.config.ts`](./nuxt.config.ts) dengan standar kepatuhan ARIA/axe-core (`visibility: hidden`, `inert`, *focus trap*), enkapsulasi Shadow DOM, serta resource hint `preconnect` dan `dns-prefetch` pada [`app.vue`](./app.vue).

### Removed
- Widget aksesibilitas UserWay (`https://cdn.userway.org/widget.js`) beserta resource hint terkait.

### Changed
- Mengembalikan konfigurasi widget aksesibilitas UserWay ke setelan bawaan (*default head script*) pada [`nuxt.config.ts`](./nuxt.config.ts) dengan dukungan resource hint `preconnect` dan `dns-prefetch` pada [`app.vue`](./app.vue).

### Removed
- Menghapus komponen trigger kustom [`components/ui/AccessibilityTrigger.vue`](./components/ui/AccessibilityTrigger.vue) dan composable [`composables/useUserWay.ts`](./composables/useUserWay.ts) serta tombol pemicu aksesibilitas pada [`components/ui/Footer.vue`](./components/ui/Footer.vue).

### Performance
- Penerapan *lazy client hydration* dan *code-splitting* pada seluruh section *below-the-fold* ([`app.vue`](./app.vue) dan [`layouts/default.vue`](./layouts/default.vue)) dengan komponen `<LazySectionsVisionMission />`, `<LazySectionsPriorityPrograms />`, `<LazySectionsServices />`, dan `<LazyUiFooter />` untuk memecah bundle JavaScript klien, mengeliminasi *long tasks* hidrasi Vue pada CPU mobile, dan menekan Total Blocking Time (TBT) ke 0 ms.
- Implementasi Edge pre-rendering via `routeRules: { "/": { prerender: true } }` pada [`nuxt.config.ts`](./nuxt.config.ts) untuk menghasilkan `index.html` statis yang disajikan langsung dari Edge CDN global Vercel, memangkas *Time to First Byte* (TTFB) dari ~617 ms ke ~30–50 ms.
- Penerapan `features: { inlineStyles: true }` pada [`nuxt.config.ts`](./nuxt.config.ts) untuk menyematkan CSS kritis langsung ke dokumen HTML guna mempercepat *First Contentful Paint* (FCP < 900 ms) demi mengunci skor sempurna Lighthouse 100.
- Nonaktifkan ekstraksi payload (`experimental.payloadExtraction: false`) pada [`nuxt.config.ts`](./nuxt.config.ts) guna menghindari permintaan jaringan ekstra ke `_payload.json`.
- Tambahkan aturan caching jangka panjang `Cache-Control: public, max-age=31536000, immutable` pada [`vercel.json`](./vercel.json) untuk seluruh aset bundle `_nuxt/*` serta file `.css` dan `.js`.
- Eliminasi aset webfont Font Awesome (`fa-brands-400.woff2` 110 KB dan `fa-solid-900.woff2` 115 KB) serta bundle CSS Font Awesome (~70 KB) dari rantai kritis rendering (*critical request chain*) dengan menggantinya menggunakan komponen SVG native inline [`components/AppIcon.vue`](./components/AppIcon.vue).
- Optimasi ukuran gambar LCP poster Hero dengan menyediakan file responsif `public/poster-mobile.webp` (756×755 px, 59 KB dari 157 KB, pemangkasan ~62%), kompresi WebP desktop `public/poster.webp` (1200×1199 px, 108 KB), dan pembaruan preload responsif (`imagesrcset` dan `imagesizes`) pada [`app.vue`](./app.vue).
- Optimasi ukuran logo daerah `public/sinjai.webp` (100×100 px, 3.7 KB dari 29.8 KB, pemangkasan ~87%) untuk mengeliminasi peringatan Lighthouse Image Delivery.
- Penundaan pemuatan skrip analitik Google Tag Manager pada [`components/AppPlugins.vue`](./components/AppPlugins.vue) menggunakan strategi *User Interaction Deferred* (dimuat saat ada interaksi scroll, touch, mouse, atau klik pengguna dengan fallback aman 5000 ms) guna menekan Total Blocking Time (TBT) mendekati 0 ms.
- Nonaktifkan fitur `experimental.appManifest` pada [`nuxt.config.ts`](./nuxt.config.ts) untuk mengeliminasi permintaan latensi rantai kritis `meta/<id>.json` (~1.9 detik) pada navigasi awal halaman.

### Fixed
- Mengatasi galat Vite dev server `Pre-transform error: Failed to resolve import "#app-manifest"` dengan menonaktifkan appManifest virtual yang rentan desinkronisasi cache.

### Added
- Komponen ikon SVG mandiri [`components/AppIcon.vue`](./components/AppIcon.vue) yang memuat path vektor 28 ikon aktif secara inline, merender instan tanpa layout shift (*zero CLS/FOIT*), dan mengeliminasi audit *Reduce unused CSS*.

### Removed
- Plugin `plugins/fontawesome.ts` dan berkas penimpa `assets/css/fontawesome-display.css` karena seluruh ikon telah dimigrasikan ke SVG mandiri.
- Widget aksesibilitas pihak ketiga UserWay (`cdn.userway.org/widget.js`) beserta resource hint terkait pada [`app.vue`](./app.vue) dan [`components/AppPlugins.vue`](./components/AppPlugins.vue) untuk mengeliminasi 7 *third-party cookies* dan Hotjar tracker demi mencapai skor sempurna Lighthouse Best Practices 100 dengan tetap mempertahankan standar aksesibilitas WCAG 2.1 AA secara native.

### Performance
- Pangkas Total Blocking Time (TBT) dengan memindahkan inisialisasi script UserWay Accessibility Widget dan Google Tag Manager ke antrean browser idle (`requestIdleCallback`) pada [`components/AppPlugins.vue`](./components/AppPlugins.vue).
- Eliminasi peringatan "Font Display" dan perkecil ukuran bundle CSS Font Awesome dengan hanya mengimpor modul `solid` dan `brands`, mengeliminasi webfont `fa-regular` yang tidak terpakai, serta menerapkan `@font-face { font-display: swap; }` pada [`assets/css/fontawesome-display.css`](./assets/css/fontawesome-display.css).
- Hilangkan peringatan "Non-composited animation" pada Lighthouse dengan menambahkan layer GPU akselerasi `[will-change:transform,opacity]` pada elemen radar animasi `Hero.vue`.
- Optimasi Core Web Vitals (LCP) melalui kompresi format modern WebP untuk poster Hero (`public/poster.webp` 157 KB dari 1.5 MB, pemangkasan ~90%) dan logo Pemkab Sinjai (`public/sinjai.webp` 30 KB dari 118 KB, pemangkasan ~75%).
- Implementasi elemen responsif `<picture>` pada `Hero.vue`, `Navbar.vue`, dan `Footer.vue` dengan prioritas WebP dan fallback PNG.
- Penambahan resource hint `<link rel="preload">` untuk `poster.webp` pada `app.vue` guna memicu pengunduhan dini aset LCP utama.

### Fixed
- Perbaikan rasio kontras warna (*Color Contrast*) standar WCAG AAA/AA pada teks deskripsi kartu layanan [`components/ui/ServiceCard.vue`](./components/ui/ServiceCard.vue) (`text-slate-600`), teks copyright & kredit footer [`components/ui/Footer.vue`](./components/ui/Footer.vue) (`text-slate-400`), serta subtitle section guna meraih skor sempurna Lighthouse Accessibility 100.
- Penanganan variasi *trailing slash* (`/cpanel/`, `/webmail/`, `/whm/`, `/spbe/`, `/agenda/`) pada aturan pengalihan [`vercel.json`](./vercel.json) agar tidak jatuh kembali ke beranda Nuxt.
- Tautan menu layanan SPBE pada [`app.vue`](./app.vue) diperbarui dari `https://sinjaikab.go.id/spbe/` menjadi `https://spbe.sinjaikab.go.id/`.
- Validasi rute pada [`app.vue`](./app.vue) untuk melempar error 404 nyata saat mengakses rute selain root (`/`).

### Added
- Berkas penanganan galat kustom [`error.vue`](./error.vue) bertema resmi Pemerintah Kabupaten Sinjai untuk merespons status HTTP 404 pada URL yang tidak valid dan mencegah *Soft 404* pada Google Search Console.
- Aturan caching jangka panjang (`Cache-Control: public, max-age=31536000, immutable`) pada [`vercel.json`](./vercel.json) untuk file aset statis gambar dan font (`.ico`, `.png`, `.jpg`, `.svg`, `.webp`, `.woff2`, `.ttf`).
- Aturan redirect pada [`vercel.json`](./vercel.json) untuk rute `/spbe` dan `/spbe/:path+` ke `https://spbe.sinjaikab.go.id` serta rute warisan `/agenda` dan `/agenda/:path+` ke `https://apps.sinjaikab.go.id/agenda`.
- Optimasi Technical & On-Page SEO pada `app.vue`: implementasi Schema.org JSON-LD `@graph` (entitas `WebSite`, `GovernmentOrganization`, `AdministrativeArea` beserta `GeoCoordinates` Kantor Bupati Sinjai), metadata Geotagging lokal (`geo.region`, `geo.placename`, `geo.position`, `ICBM`), meta `keywords` daerah, serta metadata dimensi Open Graph dan akun Twitter/X.
- Proteksi *crawl budget* mesin pencari dengan menambahkan aturan `Disallow: /cpanel`, `Disallow: /webmail`, dan `Disallow: /whm` pada `public/robots.txt`.
- Integrasi paket dan modul resmi [`@vercel/analytics`](https://vercel.com/docs/analytics) pada `nuxt.config.ts` untuk pemantauan pengunjung dan *page views* secara real-time.
- Konfigurasi aturan redirect di [`vercel.json`](./vercel.json) untuk rute administratif server (`/cpanel` ke `https://cpanel.sinjaikab.go.id`, `/webmail` ke `https://webmail.sinjaikab.go.id`, dan `/whm` ke `https://whm.sinjaikab.go.id:2087`).
- Berkas konfigurasi Vercel ([`vercel.json`](./vercel.json)) dengan HTTP Security Headers lengkap untuk platform Vercel.
- Structured Data Schema.org (`GovernmentOrganization`) via JSON-LD di `app.vue` untuk pengenalan entitas resmi dan Knowledge Graph Google.
- Tautan aksesibilitas *Skip to Content* (`Lewati ke konten utama`) dan target `id="main-content"` pada `layouts/default.vue` (standar WCAG 2.1 AA).
- Resource hint `rel="preconnect"` dan `rel="dns-prefetch"` pada `app.vue` untuk mempercepat koneksi ke CDN UserWay dan Google Tag Manager.
- Meta tags pendukung di `app.vue`: `author`, `robots` (`index, follow, max-image-preview:large`), `theme-color` (`#b91c1c`), `og:locale` (`id_ID`), `og:site_name`, `og:image:alt`, dan `twitter:image:alt`.
- Divider aksen merah (`w-20 h-1.5 bg-red-700 mx-auto rounded-full`) pada header section Layanan Digital di `Services.vue`.
- Composable `composables/useScrollTo.ts` sebagai single source of truth untuk smooth scroll dengan offset navbar.
- Tag `<link rel="canonical">` pada `useHead` di `app.vue` untuk mencegah *duplicate content* di mesin pencari.
- Atribut `width` dan `height` pada `<NuxtImg>` logo di `Navbar.vue` dan `Footer.vue` untuk mencegah Cumulative Layout Shift (CLS).

### Security
- Penambahan HTTP Security Headers pada `public/.htaccess`: `X-Content-Type-Options` ("nosniff"), `X-Frame-Options` ("SAMEORIGIN"), `Referrer-Policy` ("strict-origin-when-cross-origin"), dan `Permissions-Policy` ("camera=(), microphone=(), geolocation=()").
- Tambahkan `rel="noopener noreferrer"` pada semua tautan `target="_blank"` di `Navbar.vue`, `Footer.vue`, `Hero.vue`, dan `ServiceCard.vue` untuk mencegah *tabnapping attack*.
- Hapus `@nuxt/devtools` (GHSA-279x-mwfv-vcqv: unauthenticated RPC — critical) karena tidak kompatibel dengan patch yang membutuhkan Nuxt 4, dan fitur devtools memang tidak dipakai di production.
- Perbaiki kerentanan `picomatch` (GHSA-3v7f-55p6-f55p, GHSA-c2c7-rcm5-vvqj — high) via `npm audit fix`. Total kerentanan berkurang dari 50 → 0.

### Fixed
- Perbaiki alur build & deploy di `.github/workflows/deploy.yml` dengan menambahkan langkah persiapan artefak lengkap: menyalin bundle klien JavaScript/CSS (`_nuxt/`), seluruh aset publik (gambar, robots.txt, sitemap), konfigurasi `.htaccess`, dan `.nojekyll` ke `.output/public` sebelum dipublikasikan ke branch `deploy`. Perbaikan ini mengaktifkan kembali hidrasi Vue, event listener scroll navbar, dan interaktivitas menu mobile di production.
- Panggil `handleScroll()` saat `onMounted` pada `Navbar.vue` dengan opsi `{ passive: true }` agar status latar belakang navbar sinkron seketika saat halaman dimuat atau dimuat ulang pada posisi ter-scroll.
- Gunakan tag gambar native untuk logo dan poster agar berkas langsung terlayani secara statis dari web server Apache cPanel tanpa ketergantungan pada runtime server Node.js IPX.
- Tata letak grid Program Prioritas diubah ke CSS Grid murni (`grid-cols-2 lg:grid-cols-5` dengan kartu ke-5 di tengah) untuk mengatasi masalah overflow lebar desktop pada rumus flex kalkulasi sebelumnya.
- Kembalikan langkah instalasi pada workflow GitHub Actions (`.github/workflows/deploy.yml`) ke `npm install` untuk mencegah galat `EUSAGE` akibat perbedaan resolusi pohon dependensi lintas sistem operasi (Linux runner vs macOS).

### Changed
- Penyesuaian deskripsi meta SEO pada [`app.vue`](./app.vue) menjadi lebih ringkas ("Website Resmi Pemerintah Kabupaten Sinjai.") agar pas dan tidak terpotong pada cuplikan hasil pencarian mesin pencari.
- Reposisi tautan aksesibilitas *Skip to Content* pada [`layouts/default.vue`](./layouts/default.vue) ke posisi tengah atas layar (*top center floating pill*) dengan outline fokus bundar agar tidak menutupi logo Pemkab Sinjai saat menerima navigasi keyboard.
- Penyederhanaan tampilan antarmuka halaman galat 404 pada [`error.vue`](./error.vue) dengan menghapus teks deskripsi pengalihan agar lebih bersih dan minimalis.
- Perbarui dokumentasi [`README.md`](./README.md) sesuai konteks migrasi Nuxt 3, Tailwind CSS, dan deployment Vercel.
- Perluas deskripsi meta pada `app.vue` (~155 karakter) memuat kata kunci layanan publik, transparansi, dan program daerah.
- Sempurnakan alt text gambar: Hero poster menjadi "Poster Visi dan Program Prioritas Kabupaten Sinjai", logo di Navbar & Footer menjadi "Lambang Daerah Kabupaten Sinjai".
- Konsistensikan gaya logo dan teks "Pemkab Sinjai" serta "Official Website" antara `Navbar.vue` dan `Footer.vue` (elemen `<span>`, gap, ukuran responsif, warna).
- Perbarui label menu di `Navbar.vue` menjadi "Program Prioritas" dan "Layanan Digital" agar selaras dengan judul section dan tautan cepat footer.
- Sederhanakan Tautan Cepat di `Footer.vue` dengan menghapus tautan Beranda dan Portal Berita yang redundan.
- Penyeragaman gaya icon container pada `ServiceCard.vue` (`bg-red-50` default -> hover `bg-red-700` dengan ikon teks putih) dan border-radius konsisten `rounded-3xl`.
- Penyeragaman durasi transisi (`duration-200` pada tautan/menu, `duration-300` pada tombol/kartu/sosial media) di seluruh komponen.
- Konsolidasi fungsi `scrollToSection` yang duplikat di `Hero.vue`, `Navbar.vue`, dan `Footer.vue` ke dalam composable bersama `composables/useScrollTo.ts`.
- Ganti URL Portal ASN dari `http://` ke `https://` pada `app.vue`.
- Ganti `npm install` menjadi `npm ci` pada workflow GitHub Actions untuk instalasi yang lebih deterministik di CI.
- Hapus konfigurasi `devtools: { enabled: false }` dari `nuxt.config.ts` karena paket sudah dihapus.
- Hapus padding `py-8 md:py-12` dari `<main>` di `layouts/default.vue` — tiap section sudah mengatur padding vertikal sendiri.
- Navbar: klik logo scroll to top halaman secara smooth.
- Navbar: perbaiki glitch hamburger — pisahkan padding bar dari `<nav>` ke container inner agar logo tidak bergeser saat menu dibuka, stabilkan transisi dropdown, fix ikon hamburger `w-5 block` agar tidak layout shift.
- Navbar: dropdown mobile menggunakan `container mx-auto px-4 md:px-6` agar sejajar dengan konten navbar.
- Navbar: ubah breakpoint dari `md` ke `lg` — hamburger menu tampil di mobile **dan tablet**, desktop menu hanya di `lg+`.
- Navbar: `handleResize` threshold diubah dari 768px ke 1024px sesuai breakpoint `lg`.
- Footer: rapikan grid gap (`gap-8 md:gap-10 lg:gap-12`), heading section, ukuran teks, dan copyright row.
- Hero: `pt-20` diganti `pt-24 sm:pt-28 md:pt-32` agar konten tidak tertutup navbar di semua ukuran layar.
- Hero: layout 1 kolom di mobile dan tablet, 2 kolom (`lg:flex-row`) di desktop.
- Hero: gambar poster `max-w-sm sm:max-w-md` di mobile/tablet, bebas di desktop.
- VisionMission: layout 1 kolom di mobile dan tablet, 2 kolom (`lg:grid-cols-2`) di desktop.
- PriorityPrograms: ganti grid dengan flex wrap `justify-center` dan lebar fixed per breakpoint agar 5 item selalu tampil simetris tanpa sel kosong.
- Services (Layanan Digital): grid `grid-cols-2 md:grid-cols-4` — 8 item terbagi rata 4+4 di tablet dan desktop.

### Removed
- Aturan redirect rute `/web` dan `/web/*` pada [`vercel.json`](./vercel.json).
- Modul `@nuxt/image` dari dependensi proyek (`package.json`) dan `nuxt.config.ts` karena seluruh aset gambar menggunakan tag `<img>` native responsif.
- Berkas konfigurasi cPanel (`.cpanel.yml`), Apache `.htaccess` (`public/.htaccess`), dan workflow GitHub Actions (`.github/workflows/deploy.yml`) setelah migrasi penuh ke platform Vercel.
- Symlink usang `dist` di direktori root proyek.
- Berkas `.npmrc` usang (pnpm config) untuk membersihkan log peringatan build npm.
- `@nuxt/devtools` dari `devDependencies` (kerentanan critical, tidak dipakai di production).
- `@nuxtjs/color-mode` dari `devDependencies` (terdaftar tapi tidak diimplementasikan).
- `@nuxtjs/sitemap` dari `dependencies` (terdaftar tapi tidak diaktifkan di `nuxt.config.ts`).
- `composables/useVoice.ts` — dead code, tidak digunakan di mana pun.

### Changed
- Konfigurasi `baseURL` pada `nuxt.config.ts` diubah dari `/web/` ke root domain (`/`).
- Konfigurasi `runtimeConfig.public.baseUrl` pada `nuxt.config.ts` disesuaikan ke root domain `https://sinjaikab.go.id` dengan dukungan *fallback environment variable*.
- Penyederhanaan teks pada footer menjadi "Diskominfo-SP Sinjai".
- Penyesuaian perintah penyalinan berkas `.htaccess` pada `.cpanel.yml`.
- Kurasi daftar layanan digital menjadi 8 layanan utama yang relevan dan terkini (memperbarui LPSE ke INAPROC, DPRD, Satu Data, menyatukan kepegawaian ke Portal ASN, serta menghapus layanan non-aktif).
- Peningkatan tata letak responsif pada kartu `ServiceCard.vue` dan centering item ke-5 pada grid tablet `PriorityPrograms.vue`.

### Performance
- Optimasi elemen hero poster: konversi ke WebP responsif (`sizes`, `width`, `height`) dan penurunan drastis bobot transfer dari 1.9MB menjadi 32KB–130KB.
- Penghapusan `maximum-scale=1` pada meta viewport agar ramah aksesibilitas pengguna seluler.

### Fixed
- Kendala koneksi TLS timeout pada GitHub Actions FTP deploy dengan menambahkan `protocol: ftp`, pengaturan `port: 21`, dan peningkatan timeout.
- Pembaruan versi Node.js runner pada workflow ke versi 22.
