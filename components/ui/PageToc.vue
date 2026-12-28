<template>
  <details
    v-if="collapsible"
    ref="detailsRef"
    class="group/toc bg-white rounded-xl border border-civic-line overflow-hidden"
  >
    <summary class="min-h-11 px-4 sm:px-5 py-3 bg-civic-surface border-b-2 border-transparent group-open/toc:border-civic-emerald/80 flex items-center justify-between gap-2 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm font-semibold text-civic-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-emerald">
      <span class="inline-flex items-center gap-2">
        <AppIcon name="list-ul" class="text-xs text-civic-emerald shrink-0" />
        <span>{{ title }}</span>
      </span>
      <AppIcon
        name="chevron-down"
        class="text-base text-civic-muted shrink-0 transition-transform duration-200 group-open/toc:rotate-180 motion-reduce:transition-none"
      />
    </summary>
    <nav :aria-label="ariaLabel || title">
      <ul class="divide-y divide-civic-line text-sm">
        <li v-for="section in items" :key="section.id">
          <a
            :href="`#${section.id}`"
            :aria-current="activeId === section.id ? 'location' : undefined"
            @click="onLinkClick($event, section.id)"
            class="group min-h-11 px-4 sm:px-5 py-2.5 flex items-center justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-emerald"
            :class="activeId === section.id ? 'bg-civic-surface-low text-civic-emerald font-semibold' : 'text-civic-ink hover:bg-civic-paper hover:text-civic-emerald'"
          >
            <span>{{ section.label }}</span>
            <AppIcon name="arrow-right" class="text-[10px] shrink-0 transition-[transform,color] duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" :class="activeId === section.id ? 'text-civic-emerald' : 'text-civic-muted group-hover:text-civic-emerald'" />
          </a>
        </li>
      </ul>
    </nav>
  </details>

  <nav
    v-else
    :aria-label="ariaLabel || title"
    class="bg-white rounded-xl border border-civic-line overflow-hidden"
  >
    <div class="bg-civic-surface border-b-2 border-civic-emerald/80 px-5 py-3.5">
      <h2 class="font-sans text-sm font-semibold text-civic-ink">
        {{ title }}
      </h2>
    </div>
    <ul class="divide-y divide-civic-line text-sm">
      <li v-for="section in items" :key="section.id">
        <a
          :href="`#${section.id}`"
          :aria-current="activeId === section.id ? 'location' : undefined"
          @click="onLinkClick($event, section.id)"
          class="group min-h-11 [@media(pointer:fine)]:min-h-10 px-5 py-2.5 flex items-center justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-emerald"
          :class="activeId === section.id ? 'bg-civic-surface-low text-civic-emerald font-semibold' : 'text-civic-ink hover:bg-civic-paper hover:text-civic-emerald'"
        >
          <span>{{ section.label }}</span>
          <AppIcon name="arrow-right" class="text-[10px] shrink-0 transition-[transform,color] duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" :class="activeId === section.id ? 'text-civic-emerald' : 'text-civic-muted group-hover:text-civic-emerald'" />
        </a>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";

interface TocItem {
  id: string;
  label: string;
}

const props = withDefaults(
  defineProps<{
    items: TocItem[];
    title?: string;
    ariaLabel?: string;
    collapsible?: boolean;
  }>(),
  {
    title: "Isi Halaman",
    ariaLabel: undefined,
    collapsible: false,
  }
);

const { scrollToSection } = useScrollTo();
const detailsRef = ref<HTMLDetailsElement | null>(null);
const activeId = ref<string>(props.items[0]?.id || "");
let observer: IntersectionObserver | null = null;
let observerLockedUntil = 0;

const onLinkClick = (event: MouseEvent, id: string) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  activeId.value = id;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  observerLockedUntil = reducedMotion ? 0 : Date.now() + 700;
  if (props.collapsible && detailsRef.value) {
    detailsRef.value.open = false;
  }
  scrollToSection(`#${id}`);
};

onMounted(() => {
  if (typeof IntersectionObserver === "undefined" || props.items.length === 0) return;

  const targets = props.items
    .map((item) => document.getElementById(item.id))
    .filter((el): el is HTMLElement => Boolean(el));

  if (targets.length === 0) return;

  observer = new IntersectionObserver(
    (entries) => {
      if (Date.now() < observerLockedUntil) return;
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]?.target?.id) {
        activeId.value = visible[0].target.id;
      }
    },
    {
      rootMargin: "-115px 0px -50% 0px",
      threshold: 0,
    }
  );

  for (const target of targets) {
    observer.observe(target);
  }
});

onBeforeUnmount(() => {
  observer?.disconnect();
  observer = null;
});
</script>
