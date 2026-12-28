<script setup lang="ts">
// Pembatas seksi memakai geometri & tema terang HeritageVector.vue agar menyatu dengan latar section
withDefaults(
  defineProps<{
    variant: "to-forest" | "from-emerald" | "to-services" | "to-footer";
    sky?: "surface" | "paper";
  }>(),
  { sky: "surface" }
);
</script>

<template>
  <!-- Karampuang: ExploreSinjai (surface-low) → VisionMission (forest) -->
  <div
    v-if="variant === 'to-forest'"
    aria-hidden="true"
    class="print:hidden relative z-10 pointer-events-none select-none overflow-hidden leading-none pt-3 sm:pt-4 -mt-px -mb-px bg-civic-surface-low"
  >
    <div class="w-full flex justify-start">
      <UiHeritageVector
        name="karampuang"
        cropped
        class="block h-auto w-[min(100%,240px)] sm:w-[270px] md:w-[300px] 2xl:w-[340px] 3xl:w-[400px]"
      />
    </div>
  </div>

  <!-- Pulau Sembilan (versi terang, utuh): PriorityPrograms (emerald) → FeaturedBanners (paper) -->
  <div
    v-else-if="variant === 'from-emerald'"
    aria-hidden="true"
    class="print:hidden pointer-events-none select-none overflow-hidden leading-none bg-civic-surface border-b border-civic-line"
  >
    <div class="relative w-full flex justify-end">
      <div class="absolute inset-x-0 bottom-0 h-[37.69%] bg-civic-variant dark:bg-civic-surface-low" />
      <div class="absolute inset-x-0 bottom-0 h-[24.62%] bg-civic-forest/15 dark:bg-civic-ink-soft/40" />
      <UiHeritageVector
        name="pulau-sembilan"
        theme="light"
        class="relative z-10 block w-[min(100%,300px)] sm:w-[340px] md:w-[380px] 2xl:w-[420px] 3xl:w-[480px] h-auto"
      />
    </div>
  </div>

  <!-- Tongke-Tongke: FeaturedBanners (paper) → Services (surface-low) -->
  <div
    v-else-if="variant === 'to-services'"
    aria-hidden="true"
    class="print:hidden pointer-events-none select-none overflow-hidden leading-none pt-3 sm:pt-4 bg-civic-paper border-b border-civic-line -mt-px"
  >
    <div class="relative w-full flex justify-start">
      <div class="absolute inset-x-0 bottom-0 h-[50.47%] bg-civic-variant dark:bg-civic-surface-low" />
      <div class="absolute inset-x-0 bottom-0 h-[34.58%] bg-civic-forest/15 dark:bg-civic-ink-soft/40" />
      <UiHeritageVector
        name="tongke-tongke"
        cropped
        class="relative z-10 block w-[min(100%,280px)] sm:w-[320px] md:w-[360px] 2xl:w-[400px] 3xl:w-[460px] h-auto"
      />
    </div>
  </div>

  <!-- Benteng Balangnipa (versi terang, utuh, tanpa bingkai): halaman publik → Footer (ink-soft) -->
  <div
    v-else
    aria-hidden="true"
    class="print:hidden relative z-10 pointer-events-none select-none overflow-hidden leading-none -mt-px -mb-px"
    :class="sky === 'paper' ? 'bg-civic-paper' : 'bg-civic-surface'"
  >
    <div class="relative w-full flex justify-center md:justify-end">
      <div class="absolute inset-x-0 bottom-0 h-[23.85%] bg-civic-sage-light dark:bg-civic-forest" />
      <div class="absolute inset-x-0 bottom-0 h-[16.15%] bg-civic-line/75" />
      <div class="absolute inset-x-0 bottom-0 h-[15%] bg-civic-ink-soft" />
      <UiHeritageVector
        name="balangnipa"
        theme="light"
        transparent-sky
        class="relative z-10 block w-[min(100%,280px)] sm:w-[320px] md:w-[360px] 2xl:w-[400px] 3xl:w-[460px] h-auto md:mr-6 xl:mr-[max(2rem,calc((100%-80rem)/2+2rem))] 2xl:mr-[max(2rem,calc((100%-90rem)/2+2rem))] 3xl:mr-[max(2rem,calc((100%-110rem)/2+2rem))]"
      />
    </div>
  </div>
</template>
