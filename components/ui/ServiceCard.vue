<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="group bg-white hover:bg-civic-paper active:bg-civic-surface p-3.5 sm:p-4 xl:p-5 flex flex-col justify-between gap-4 min-h-[124px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-emerald"
    :title="`Buka ${title} di tab baru`"
  >
    <div class="flex items-start justify-between gap-2">
      <AppIcon
        :name="icon"
        class="text-lg sm:text-xl text-civic-emerald"
      />
      <AppIcon
        name="arrow-up-right-from-square"
        class="text-[11px] text-stone-400 group-hover:text-civic-emerald transition-colors duration-200 shrink-0"
      />
    </div>

    <div>
      <h3 class="font-display font-semibold text-sm sm:text-base text-civic-ink group-hover:text-civic-emerald transition-colors leading-tight mb-1">
        {{ title }}
      </h3>
      <p class="text-xs text-civic-muted leading-snug">
        {{ description }}
      </p>
    </div>
  </a>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  icon: string;
  href: string;
}>();
</script>
