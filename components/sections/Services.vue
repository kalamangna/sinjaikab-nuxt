<template>
  <section
    id="layanan"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+env(safe-area-inset-top))] py-12 md:py-16 bg-civic-surface-low print:border-b print:border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
      <div class="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-3.5 mb-7 border-b-2 border-civic-accent">
        <h2 class="font-display font-bold text-3xl sm:text-4xl text-civic-ink tracking-[-0.015em]">
          Layanan Digital
        </h2>
        <p class="text-sm text-civic-muted">
          Pilih layanan untuk membuka situs resmi.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 2xl:gap-6 items-stretch">
        <!-- 8 Layanan Digital (Hairline Grid) -->
        <div class="lg:col-span-8 grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-4 auto-rows-fr gap-px bg-civic-line border border-civic-line rounded-xl overflow-hidden">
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
        <div class="lg:col-span-4 bg-civic-ink-soft text-civic-on-dark print:bg-white print:text-civic-ink border border-civic-line print:border-civic-line rounded-xl p-6 flex flex-col justify-between gap-6">
          <div class="space-y-3">
            <div class="w-10 h-10 rounded-lg bg-white/10 print:bg-civic-surface flex items-center justify-center">
              <AppIcon name="bullhorn" class="text-lg text-civic-gold-accent print:text-civic-emerald" />
            </div>
            <h3 class="font-display font-bold lining-nums text-3xl leading-[1.08] tracking-[-0.015em]">
              SP4N LAPOR
            </h3>
            <p class="text-sm text-civic-on-dark/90 print:text-civic-muted leading-relaxed">
              Pengaduan layanan publik Pemkab Sinjai.
            </p>
            <p class="hidden print:block text-xs font-mono text-civic-muted">
              https://lapor.go.id/
            </p>
          </div>

          <div class="print:hidden">
            <a
              href="https://lapor.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 min-h-11 w-full sm:w-auto px-5 bg-civic-gold-accent hover:bg-civic-gold-bright active:bg-civic-gold-bright text-civic-on-gold rounded-lg font-bold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-civic-ink-soft"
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
