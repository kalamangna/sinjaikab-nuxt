<template>
  <section
    id="program-prioritas"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] py-12 md:py-16 bg-white border-b border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="flex flex-wrap items-end justify-between gap-2 mb-6">
        <h2 class="font-display font-bold text-2xl sm:text-3xl text-civic-ink tracking-[-0.02em]">
          5 Pilar Program Prioritas
        </h2>
        <span class="text-[11px] font-semibold uppercase tracking-[0.1em] text-civic-muted tabular-nums">
          2025–2030
        </span>
      </div>

      <div class="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-5 gap-4">
        <div
          v-for="(program, index) in programs"
          :key="program.title"
          class="bg-civic-paper border border-civic-line rounded-lg p-4 flex flex-col justify-between gap-4"
          :class="[
            index === programs.length - 1 ? 'min-[360px]:col-span-2 lg:col-span-1' : '',
          ]"
        >
          <div class="flex items-start justify-between gap-2">
            <span aria-hidden="true" class="text-sm italic font-bold text-civic-gold tabular-nums">
              {{ String(index + 1).padStart(2, "0") }}
            </span>
            <AppIcon :name="program.icon" class="text-xl text-civic-emerald" />
          </div>
          <h3 class="font-display font-semibold text-sm sm:text-base text-civic-ink leading-snug">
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
