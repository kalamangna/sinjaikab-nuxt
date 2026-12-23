<template>
  <section class="pt-5 md:pt-6 pb-12 md:pb-16 bg-civic-paper">
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <!-- Potensi Investasi -->
        <div
          class="bg-white border border-civic-line rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-8"
        >
          <div class="space-y-3">
            <h2 class="font-display font-extrabold text-xl sm:text-2xl text-civic-ink tracking-[-0.02em]">
              Peta Potensi &amp; Peluang Investasi
            </h2>
            <p class="text-sm sm:text-base text-civic-muted leading-relaxed max-w-md">
              Lihat sektor unggulan dan peluang investasi di Kabupaten Sinjai.
            </p>
          </div>

          <div>
            <a
              href="https://potensi-investasi.sinjaikab.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 min-h-11 w-full sm:w-auto px-5 bg-civic-paper hover:bg-civic-surface text-civic-ink border border-stone-300 rounded-lg font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-2"
            >
              <span>Kunjungi Portal Investasi</span>
              <AppIcon name="arrow-up-right-from-square" class="text-xs text-civic-crimson" />
            </a>
          </div>
        </div>

        <!-- SP4N LAPOR -->
        <div
          class="bg-civic-ink text-white border border-stone-800 rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-8"
        >
          <div class="space-y-3">
            <h2 class="font-display font-extrabold text-xl sm:text-2xl text-white tracking-[-0.02em]">
              Layanan Pengaduan SP4N LAPOR
            </h2>
            <p class="text-sm sm:text-base text-stone-300 leading-relaxed max-w-md">
              Kirim laporan atau keluhan layanan publik ke Pemerintah Kabupaten Sinjai.
            </p>
          </div>

          <div>
            <a
              href="https://www.lapor.go.id/instansi/pemerintah-kabupaten-sinjai"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 min-h-11 w-full sm:w-auto px-5 bg-civic-crimson hover:bg-civic-crimson-dark text-white rounded-lg font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-civic-ink"
            >
              <span>Sampaikan Pengaduan</span>
              <AppIcon name="arrow-up-right-from-square" class="text-xs" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Seksi banner unggulan untuk Potensi Investasi dan SP4N LAPOR Sinjai
</script>
