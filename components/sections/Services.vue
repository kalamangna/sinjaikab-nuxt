<template>
  <section
    id="layanan"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] py-12 md:py-16 bg-white border-y border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="flex flex-wrap items-end justify-between gap-3 mb-6">
        <h2 class="font-display font-bold text-2xl sm:text-3xl text-civic-ink tracking-[-0.02em]">
          Layanan Digital &amp; Aspirasi
        </h2>
        <span class="text-[11px] font-semibold uppercase tracking-[0.1em] text-civic-muted tabular-nums">
          {{ services.length }} Layanan
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <!-- 8 Layanan Digital (Hairline Grid) -->
        <div class="lg:col-span-8 grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-4 gap-px bg-civic-line border border-civic-line rounded-lg overflow-hidden">
          <ServiceCard
            v-for="service in services"
            :key="service.name"
            :title="service.label"
            :description="service.voice"
            :icon="service.icon"
            :href="service.href"
          />
        </div>

        <!-- Kartu Aspirasi SP4N LAPOR -->
        <div class="lg:col-span-4 bg-civic-ink-soft text-white print:bg-white print:text-civic-ink print:border print:border-civic-line rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div class="space-y-3">
            <div class="w-10 h-10 rounded-lg bg-white/10 print:bg-civic-surface flex items-center justify-center">
              <AppIcon name="bullhorn" class="text-lg text-amber-300 print:text-civic-emerald" />
            </div>
            <h3 class="font-display font-bold text-xl sm:text-2xl leading-tight tracking-[-0.02em] text-balance">
              Layanan Pengaduan SP4N LAPOR
            </h3>
            <p class="text-sm text-stone-200 print:text-civic-muted leading-relaxed">
              Kirim laporan atau keluhan layanan publik ke Pemerintah Kabupaten Sinjai.
            </p>
          </div>

          <div class="print:hidden">
            <a
              href="https://www.lapor.go.id/instansi/pemerintah-kabupaten-sinjai"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 min-h-11 w-full sm:w-auto px-5 bg-civic-emerald hover:bg-civic-emerald-dark text-white rounded-lg font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-civic-ink-soft"
            >
              <span>Kirim Pengaduan<span class="sr-only"> (buka di tab baru)</span></span>
              <AppIcon name="arrow-up-right-from-square" class="text-xs" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ServiceCard from "../ui/ServiceCard.vue";

defineProps<{
  services: Array<{
    name: string;
    label: string;
    href: string;
    voice: string;
    icon: string;
  }>;
}>();
</script>
