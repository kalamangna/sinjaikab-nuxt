<template>
  <section
    id="program-prioritas"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+env(safe-area-inset-top))] py-12 md:py-16 bg-civic-emerald text-white border-t border-white/15 print:bg-white print:text-civic-ink print:border-b print:border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
      <div class="flex flex-wrap items-baseline justify-between gap-2 pb-3.5 mb-7 border-b border-white/25 print:border-civic-line">
        <h2 class="font-display font-bold text-3xl sm:text-4xl text-white print:text-civic-ink tracking-[-0.015em]">
          Program Prioritas
        </h2>
        <span class="font-mono text-xs font-semibold text-civic-gold-bright print:text-civic-muted tabular-nums">
          2025–2030
        </span>
      </div>

      <div class="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 2xl:gap-5">
        <div
          v-for="(program, index) in programs"
          :key="program.title"
          class="bg-civic-forest/70 border border-white/25 print:bg-civic-paper print:border-civic-line rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-6"
          :class="[
            index === programs.length - 1 ? 'min-[360px]:col-span-2 lg:col-span-1' : '',
          ]"
        >
          <div class="flex items-start justify-between gap-2">
            <span aria-hidden="true" class="font-mono text-base font-semibold text-civic-gold-bright print:text-civic-gold tabular-nums">
              {{ String(index + 1).padStart(2, "0") }}
            </span>
            <AppIcon :name="program.icon" class="text-2xl text-civic-sage-light print:text-civic-emerald" />
          </div>
          <h3 class="font-display font-bold text-xl sm:text-[1.35rem] text-white print:text-civic-ink leading-[1.15] tracking-[-0.01em] text-balance">
            {{ program.title }}
          </h3>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const programs = [
  { title: "Ramah Keagamaan", icon: "hands-praying" },
  { title: "Ramah Pendidikan", icon: "graduation-cap" },
  { title: "Ramah Kesehatan", icon: "heart-pulse" },
  { title: "Ramah Infrastruktur", icon: "road" },
  { title: "Ramah Ekonomi Kerakyatan", icon: "store" },
];
</script>
