<template>
  <section
    id="program-prioritas"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+env(safe-area-inset-top))] py-12 md:py-16 bg-civic-emerald text-white border-t border-white/15 print:bg-white print:text-civic-ink print:border-b print:border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="flex flex-wrap items-end justify-between gap-2 mb-6">
        <h2 class="font-display font-bold text-3xl sm:text-4xl text-white print:text-civic-ink tracking-[-0.015em]">
          Program Prioritas Daerah
        </h2>
        <span class="font-mono text-xs font-medium text-civic-gold-bright print:text-civic-muted tabular-nums">
          2025–2030
        </span>
      </div>

      <div class="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div
          v-for="(program, index) in programs"
          :key="program.title"
          class="bg-civic-forest/70 border border-white/20 print:bg-civic-paper print:border-civic-line rounded-xl p-4 sm:p-5 flex flex-col justify-start gap-4"
          :class="[
            index === programs.length - 1 ? 'min-[360px]:col-span-2 lg:col-span-1' : '',
          ]"
        >
          <div class="flex items-start justify-between gap-2">
            <span aria-hidden="true" class="font-mono text-sm font-semibold text-civic-gold-bright print:text-civic-gold tabular-nums">
              {{ String(index + 1).padStart(2, "0") }}
            </span>
            <AppIcon :name="program.icon" class="text-xl text-civic-sage-light print:text-civic-emerald" />
          </div>
          <h3 class="font-sans font-semibold text-sm sm:text-[15px] text-white print:text-civic-ink leading-snug">
            {{ program.title }}
          </h3>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const programs = [
  { title: "Ramah Keagamaan", icon: "fas fa-hands-praying" },
  { title: "Ramah Pendidikan", icon: "fas fa-graduation-cap" },
  { title: "Ramah Kesehatan", icon: "fas fa-heart-pulse" },
  { title: "Ramah Infrastruktur", icon: "fas fa-road" },
  { title: "Ramah Ekonomi Kerakyatan", icon: "fas fa-store" },
];
</script>
