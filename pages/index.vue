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

interface HomeSatuDataSummary {
  datasetCount: number;
  themeCount: number;
  themes: Array<{ name: string; count: number }>;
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
const satuDataAsync = useAsyncData<HomeSatuDataSummary>(
  "home-satudata",
  () => $fetch("/api/home-satudata"),
  { lazy: true, default: () => ({ datasetCount: 0, themeCount: 0, themes: [] }) }
);

// Tunggu hanya saat SSR/prerender agar navigasi klien dari /informasi ke / tidak terblokir API lambat
if (import.meta.server) {
  await Promise.all([docsAsync, newsAsync, satuDataAsync]);
}

const { data: homeDocs } = docsAsync;
const { data: homeNews } = newsAsync;
const { data: homeSatuData } = satuDataAsync;

useHead({
  link: [
    {
      rel: "preload",
      as: "image",
      href: `${config.app.baseURL}bupati-wakil-sinjai-mobile.webp`,
      imageSrcset: `${config.app.baseURL}bupati-wakil-sinjai-mobile.webp 720w, ${config.app.baseURL}bupati-wakil-sinjai.webp 1200w`,
      imageSizes: "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 520px",
      type: "image/webp",
      fetchpriority: "high",
    },
  ],
});

const services = [
  {
    name: "pemkab",
    label: "Berita",
    href: "https://humas.sinjaikab.go.id/",
    voice: "Kabar dan siaran pers",
    icon: "fa-solid fa-newspaper",
  },
  {
    name: "ppid",
    label: "PPID",
    href: "https://ppidkab.sinjaikab.go.id/",
    voice: "Arsip dokumen publik",
    icon: "fa-solid fa-circle-info",
  },
  {
    name: "sdi",
    label: "Satu Data",
    href: "https://satudata.sinjaikab.go.id/",
    voice: "Data terbuka daerah",
    icon: "fa-solid fa-database",
  },
  {
    name: "jdih",
    label: "JDIH",
    href: "https://jdih.sinjaikab.go.id/",
    voice: "Produk hukum daerah",
    icon: "fa-solid fa-gavel",
  },
  {
    name: "lpse",
    label: "LPSE",
    href: "https://spse.inaproc.id/sinjaikab/",
    voice: "Pengadaan barang/jasa",
    icon: "fa-solid fa-cart-shopping",
  },
  {
    name: "spbe",
    label: "SPBE",
    href: "https://spbe.sinjaikab.go.id/",
    voice: "Pemerintahan digital",
    icon: "fa-solid fa-laptop-code",
  },
  {
    name: "dprd",
    label: "DPRD",
    href: "https://dprd.sinjaikab.go.id/web/",
    voice: "Portal legislatif daerah",
    icon: "fa-solid fa-building-columns",
  },
  {
    name: "asn",
    label: "Portal ASN",
    href: "https://apps.sinjaikab.go.id/gateway/public/login",
    voice: "Layanan kepegawaian",
    icon: "fa-solid fa-id-card-clip",
  },
];
</script>

<template>
  <div class="bg-civic-paper">
    <SectionsHero :service-count="services.length" :doc-count="homeDocs?.count || 0" />
    <SectionsLatestDocuments
      :initial-docs="homeDocs?.items || []"
      :initial-news="homeNews?.items || []"
    />
    <SectionsExploreSinjai />
    <UiSectionDivider variant="to-forest" />
    <SectionsVisionMission />
    <SectionsPriorityPrograms />
    <UiSectionDivider variant="from-emerald" />
    <SectionsFeaturedBanners
      :initial-satudata="homeSatuData || { datasetCount: 0, themeCount: 0, themes: [] }"
    />
    <UiSectionDivider variant="to-services" />
    <SectionsServices :services="services" />
    <SectionsEmergencyContacts />
    <AppPlugins />
  </div>
</template>
