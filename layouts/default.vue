<template>
  <div class="min-h-screen bg-civic-paper text-civic-ink flex flex-col font-sans antialiased">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-[60] focus:px-5 focus:py-2.5 focus:bg-civic-emerald focus:text-white focus:font-semibold focus:rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-civic-emerald"
    >
      Lewati ke konten utama
    </a>
    <UiNavbar />
    <main id="main-content" tabindex="-1" class="flex-grow focus:outline-none">
      <slot />
    </main>
    <UiSectionDivider variant="to-footer" :sky="footerSky" />
    <LazyUiFooter />
  </div>
</template>

<script setup lang="ts">
// Layout standar halaman publik Portal Pemerintah Kabupaten Sinjai
const route = useRoute();
const footerSky = computed(() => (route.path === "/" ? "surface" : "paper"));
</script>

<style>
html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .fa-spin {
    animation: none !important;
  }
}

@media print {
  body,
  main {
    background: #fff !important;
  }

  header,
  footer,
  a[href="#main-content"],
  nav[aria-label="Lokasi halaman"] {
    display: none !important;
  }

  main {
    padding-top: 0 !important;
  }
}
</style>