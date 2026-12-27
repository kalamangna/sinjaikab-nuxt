<template>
  <div v-if="category || parsedTypes.length > 0" class="flex flex-wrap items-center gap-1.5">
    <span
      v-if="category"
      class="inline-block px-2 py-0.5 bg-civic-surface text-civic-ink text-[11px] font-semibold leading-snug rounded border border-civic-line"
    >
      {{ category }}
    </span>
    <span
      v-for="item in parsedTypes"
      :key="item"
      class="inline-block px-2 py-0.5 bg-civic-variant text-civic-emerald text-[11px] font-medium leading-snug rounded border border-civic-line"
    >
      {{ item }}
    </span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  category?: string | null;
  types?: string | null;
}>();

// API mengirim beberapa jenis dokumen sebagai string tunggal dipisah koma
const parsedTypes = computed(() => {
  if (!props.types) return [];
  const unique = new Set<string>();
  for (const part of props.types.split(",")) {
    const trimmed = part.trim();
    if (trimmed) unique.add(trimmed);
  }
  return Array.from(unique);
});
</script>
