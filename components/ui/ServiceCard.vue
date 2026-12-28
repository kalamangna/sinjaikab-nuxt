<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="group bg-civic-card hover:bg-civic-paper active:bg-civic-surface p-3.5 sm:p-4 xl:p-5 flex flex-col justify-between gap-4 min-h-[124px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
    :title="`Buka ${title} di tab baru`"
  >
    <div class="flex items-start justify-between gap-2">
      <AppIcon
        :name="icon"
        class="text-lg sm:text-xl text-civic-accent"
      />
      <AppIcon
        name="arrow-up-right-from-square"
        class="text-[11px] text-civic-muted group-hover:text-civic-accent transition-colors duration-200 shrink-0"
      />
    </div>

    <div>
      <h3 class="font-sans font-semibold text-sm sm:text-[15px] text-civic-ink group-hover:text-civic-accent transition-colors leading-tight mb-1">
        {{ title }}<span class="sr-only"> (buka di tab baru)</span>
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
