<template>
  <section
    aria-label="Potensi Investasi Daerah"
    class="py-10 md:py-12 bg-civic-paper"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="bg-white border border-civic-line rounded-lg p-6 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="space-y-2.5 max-w-2xl">
          <h2 class="font-display font-bold text-2xl sm:text-3xl text-civic-ink tracking-[-0.02em]">
            Peta Potensi &amp; Peluang Investasi
          </h2>
          <p class="text-sm sm:text-base text-civic-muted leading-relaxed">
            Lihat sektor unggulan dan peluang investasi di Kabupaten Sinjai.
          </p>
        </div>

        <div class="shrink-0">
          <a
            href="https://potensi-investasi.sinjaikab.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 min-h-11 w-full sm:w-auto px-4 sm:px-6 py-2.5 bg-civic-emerald hover:bg-civic-emerald-dark text-white rounded-lg font-semibold text-[13px] sm:text-sm whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
          >
            <AppIcon name="map-location-dot" class="text-sm" />
            <span>Kunjungi Portal Investasi<span class="sr-only"> (buka di tab baru)</span></span>
            <AppIcon name="arrow-up-right-from-square" class="text-xs opacity-90" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Seksi Peta Potensi & Peluang Investasi resmi Kabupaten Sinjai
</script>
