<script lang="ts" setup>
const config = useRuntimeConfig();

useHead({
  link: [
    {
      rel: "preload",
      as: "image",
      href: `${config.app.baseURL}poster-mobile.webp`,
      imageSrcset: `${config.app.baseURL}poster-mobile.webp 756w, ${config.app.baseURL}poster.webp 1200w`,
      imageSizes: "(max-width: 1023px) 100vw, 400px",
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
    voice: "Kabar & Siaran Pers",
    icon: "fa-solid fa-newspaper",
  },
  {
    name: "ppid",
    label: "PPID",
    href: "https://ppidkab.sinjaikab.go.id/",
    voice: "Situs Resmi PPID",
    icon: "fa-solid fa-circle-info",
  },
  {
    name: "sdi",
    label: "Satu Data",
    href: "https://satudata.sinjaikab.go.id/",
    voice: "Data Terbuka Daerah",
    icon: "fa-solid fa-database",
  },
  {
    name: "jdih",
    label: "JDIH",
    href: "https://jdih.sinjaikab.go.id/",
    voice: "Produk & Peraturan Hukum",
    icon: "fa-solid fa-gavel",
  },
  {
    name: "lpse",
    label: "LPSE",
    href: "https://spse.inaproc.id/sinjaikab/",
    voice: "Pengadaan Barang & Jasa",
    icon: "fa-solid fa-cart-shopping",
  },
  {
    name: "spbe",
    label: "SPBE",
    href: "https://spbe.sinjaikab.go.id/",
    voice: "Pemerintahan Digital",
    icon: "fa-solid fa-laptop-code",
  },
  {
    name: "dprd",
    label: "DPRD",
    href: "https://dprd.sinjaikab.go.id/web/",
    voice: "Portal Legislatif Daerah",
    icon: "fa-solid fa-building-columns",
  },
  {
    name: "asn",
    label: "Portal ASN",
    href: "https://apps.sinjaikab.go.id/gateway/public/login",
    voice: "Layanan Kepegawaian",
    icon: "fa-solid fa-id-card-clip",
  },
];
</script>

<template>
  <div class="bg-civic-paper">
    <!-- Baris Bento Utama (Above the fold) -->
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl pt-20 sm:pt-24 md:pt-28 pb-5 md:pb-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <SectionsHero />

        <!-- Kartu Bento Layanan Digital & Kontak Darurat -->
        <div class="lg:col-span-8 flex">
          <SectionsServices :services="services" class="w-full" />
        </div>
        <div class="lg:col-span-4 flex">
          <SectionsEmergencyContacts class="w-full" />
        </div>
      </div>
    </div>

    <LazySectionsPriorityPrograms />
    <LazySectionsFeaturedBanners />
    <LazySectionsVisionMission />
    <AppPlugins />
  </div>
</template>
