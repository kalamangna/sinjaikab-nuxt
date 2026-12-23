<template>
  <section id="program-prioritas" class="scroll-mt-[calc(5.5rem+env(safe-area-inset-top))] py-5 md:py-6 bg-civic-paper">
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <h2 class="font-display font-extrabold text-xl sm:text-2xl lg:text-[26px] text-civic-ink tracking-[-0.02em]">
          Program Prioritas
        </h2>
        <span class="font-mono text-xs text-civic-muted uppercase tracking-wider tabular-nums">
          5 Pilar · 2025–2030
        </span>
      </div>

      <div class="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-5 gap-4">
        <div
          v-for="(program, index) in programs"
          :key="program.title"
          class="bg-white border border-civic-line rounded-lg p-4 sm:p-5 flex flex-col justify-between gap-6"
          :class="[
            index === programs.length - 1 ? 'min-[360px]:col-span-2 lg:col-span-1' : '',
          ]"
        >
          <div class="flex items-start justify-between gap-2">
            <span aria-hidden="true" class="font-mono text-xs font-medium text-civic-muted tabular-nums">
              {{ String(index + 1).padStart(2, "0") }}
            </span>
            <AppIcon :name="program.icon" class="text-xl text-civic-crimson" />
          </div>
          <h3 class="font-display font-bold text-sm sm:text-base text-civic-ink leading-snug">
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
