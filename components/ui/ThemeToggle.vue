<template>
  <button
    v-if="variant === 'row'"
    type="button"
    @click="toggleTheme"
    class="w-full min-h-11 px-3 rounded-lg flex items-center justify-between gap-2 text-sm font-medium border border-civic-outline/70 bg-civic-card hover:bg-civic-surface text-civic-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-surface-low"
  >
    <span>
      <span class="dark:hidden">Mode Gelap</span>
      <span class="hidden dark:inline">Mode Terang</span>
    </span>
    <span class="inline-flex dark:hidden text-civic-ink shrink-0">
      <AppIcon name="moon" class="text-base" />
    </span>
    <span class="hidden dark:inline-flex text-civic-gold-bright shrink-0">
      <AppIcon name="sun" class="text-base" />
    </span>
  </button>

  <button
    v-else
    type="button"
    @click="toggleTheme"
    :aria-label="isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'"
    :title="isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'"
    class="inline-flex items-center justify-center w-11 h-11 [@media(pointer:fine)]:w-10 [@media(pointer:fine)]:h-10 rounded-lg border border-civic-outline/70 bg-civic-card hover:bg-civic-surface text-civic-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-card"
  >
    <span class="inline-flex dark:hidden">
      <AppIcon name="moon" class="text-base" />
    </span>
    <span class="hidden dark:inline-flex text-civic-gold-bright">
      <AppIcon name="sun" class="text-base" />
    </span>
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "icon" | "row";
  }>(),
  { variant: "icon" }
);

const { isDark, toggleTheme } = useTheme();
</script>
