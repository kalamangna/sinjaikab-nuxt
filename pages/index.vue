<script lang="ts" setup>
const config = useRuntimeConfig();

interface HomeDocItem {
  id: number | string;
  slug: string;
  judul: string;
  date: string;
  kategori?: string;
}

interface HomeNewsItem {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  image: string;
}

interface HomeGprItem {
  title: string;
  link: string;
  pubDate: string;
  isHoaxCheck: boolean;
}

interface HomeSatuDataSummary {
  datasetCount: number;
  themeCount: number;
  themes: Array<{ name: string; count: number }>;
}

interface HomeInvestmentItem {
  id: string;
  title: string;
  sector: string;
  location: string;
  description: string;
  url: string;
}

interface HomeInvestmentSummary {
  totalDocuments: number;
  totalCategories: number;
  items: HomeInvestmentItem[];
}

const docsAsync = useAsyncData<{ count: number; items: HomeDocItem[] }>(
  "home-docs",
  () => $fetch("/api/home-docs"),
  { lazy: true, default: () => ({ count: 0, items: [] }) }
);
const newsAsync = useAsyncData<{ items: HomeNewsItem[] }>(
  "home-news",
  () => $fetch("/api/home-news"),
  { lazy: true, default: () => ({ items: [] }) }
);
const gprAsync = useAsyncData<{ items: HomeGprItem[] }>(
  "home-gpr",
  () => $fetch("/api/home-gpr"),
  { lazy: true, default: () => ({ items: [] }) }
);
const satuDataAsync = useAsyncData<HomeSatuDataSummary>(
  "home-satudata",
  () => $fetch("/api/home-satudata"),
  { lazy: true, default: () => ({ datasetCount: 0, themeCount: 0, themes: [] }) }
);
const investmentAsync = useAsyncData<HomeInvestmentSummary>(
  "home-investment",
  () => $fetch("/api/home-investment"),
  { lazy: true, default: () => ({ totalDocuments: 0, totalCategories: 0, items: [] }) }
);

// Tunggu hanya saat SSR/prerender agar navigasi klien dari /informasi ke / tidak terblokir API lambat
if (import.meta.server) {
  await Promise.all([docsAsync, newsAsync, gprAsync, satuDataAsync, investmentAsync]);
}

const { data: homeDocs } = docsAsync;
const { data: homeNews } = newsAsync;
const { data: homeGpr } = gprAsync;
const { data: homeSatuData } = satuDataAsync;
const { data: homeInvestment } = investmentAsync;

useHead({
  link: [
    {
      rel: "preload",
      as: "image",
      href: `${config.app.baseURL}bupati-wakil-sinjai-mobile.webp`,
      imageSrcset: `${config.app.baseURL}bupati-wakil-sinjai-mobile.webp 720w, ${config.app.baseURL}bupati-wakil-sinjai.webp 1200w`,
      imageSizes: "(max-width: 639px) 100vw, (min-width: 1920px) 660px, (min-width: 1536px) 580px, 520px",
      type: "image/webp",
      fetchpriority: "high",
    },
  ],
});

const services = [
  // Baris 1: Layanan langsung harian warga
  {
    name: "mpp",
    label: "MPP Online",
    href: "https://mpp-online.sinjaikab.go.id/",
    voice: "Perizinan",
    icon: "id-card-clip",
  },
  {
    name: "rsud",
    label: "RSUD Sinjai",
    href: "https://rsud.sinjaikab.go.id/",
    voice: "Jadwal dokter",
    icon: "hospital",
  },
  {
    name: "bapenda",
    label: "Bapenda",
    href: "https://bapendana.sinjaikab.go.id/",
    voice: "Pajak daerah",
    icon: "receipt",
  },
  {
    name: "pemkab",
    label: "Berita",
    href: "https://humas.sinjaikab.go.id/",
    voice: "Siaran pers",
    icon: "newspaper",
  },
  // Baris 2: Transparansi, hukum & kelembagaan
  {
    name: "ppid",
    label: "PPID",
    href: "https://ppid.sinjaikab.go.id/",
    voice: "Dokumen publik",
    icon: "circle-info",
  },
  {
    name: "jdih",
    label: "JDIH",
    href: "https://jdih.sinjaikab.go.id/",
    voice: "Produk hukum",
    icon: "gavel",
  },
  {
    name: "lpse",
    label: "LPSE",
    href: "https://spse.inaproc.id/sinjaikab/",
    voice: "Pengadaan",
    icon: "cart-shopping",
  },
  {
    name: "dprd",
    label: "DPRD",
    href: "https://dprd.sinjaikab.go.id/web/",
    voice: "Legislatif",
    icon: "building-columns",
  },
];
</script>

<template>
  <div class="bg-civic-paper">
    <SectionsHero :service-count="services.length" :doc-count="homeDocs?.count || 0" />
    <SectionsLatestDocuments
      :initial-docs="homeDocs?.items || []"
      :initial-news="homeNews?.items || []"
      :initial-gpr="homeGpr?.items || []"
    />
    <SectionsExploreSinjai />
    <UiSectionDivider variant="to-forest" />
    <SectionsVisionMission />
    <SectionsPriorityPrograms />
    <UiSectionDivider variant="from-emerald" />
    <SectionsFeaturedBanners
      :initial-satudata="homeSatuData || { datasetCount: 0, themeCount: 0, themes: [] }"
      :initial-investment="homeInvestment || { totalDocuments: 0, totalCategories: 0, items: [] }"
    />
    <UiSectionDivider variant="to-services" />
    <SectionsServices :services="services" />
    <SectionsEmergencyContacts />
    <AppPlugins />
  </div>
</template>
