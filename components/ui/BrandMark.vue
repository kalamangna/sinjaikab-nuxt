<template>
  <div class="inline-flex items-center gap-2 min-[360px]:gap-3">
    <div
      class="bg-civic-logo-bg p-1 rounded-lg shrink-0"
      :class="variant === 'light' ? 'border border-civic-line' : ''"
    >
      <picture>
        <source srcset="/sinjai.webp" type="image/webp" />
        <img
          src="/sinjai.png"
          alt="Lambang Daerah Kabupaten Sinjai"
          width="36"
          height="36"
          class="h-7 min-[360px]:h-8 md:h-9 w-auto object-contain"
          :loading="loading"
          decoding="async"
        />
      </picture>
    </div>
    <div class="flex flex-col">
      <span
        class="font-display font-bold text-[19px] min-[360px]:text-[22px] tracking-[-0.01em] leading-tight whitespace-nowrap"
        :class="variant === 'dark' ? 'text-white' : 'text-civic-ink'"
      >
        Pemkab Sinjai
      </span>
      <span
        class="text-[11px] font-semibold uppercase tracking-[0.1em] min-[360px]:tracking-[0.12em] leading-tight mt-0.5 whitespace-nowrap"
        :class="variant === 'dark' ? 'text-civic-gold-accent' : 'text-civic-accent'"
      >
        Portal Resmi
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "light" | "dark";
    loading?: "eager" | "lazy";
  }>(),
  {
    variant: "light",
    loading: "eager",
  }
);
</script>
