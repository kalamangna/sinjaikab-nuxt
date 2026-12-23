<template>
  <section
    id="layanan"
    class="scroll-mt-[calc(5.5rem+env(safe-area-inset-top))] bg-white border border-civic-line rounded-lg p-4 sm:p-6 flex flex-col"
  >
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
      <h2 class="font-display font-extrabold text-xl sm:text-2xl text-civic-ink tracking-[-0.02em]">
        Layanan Digital
      </h2>
      <span class="font-mono text-[11px] font-medium text-civic-muted bg-civic-paper border border-civic-line px-2.5 py-1 rounded-md uppercase tracking-wider tabular-nums shrink-0">
        {{ String(services.length).padStart(2, "0") }} Kanal Resmi
      </span>
    </div>

    <div class="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-px bg-civic-line border border-civic-line rounded-lg overflow-hidden flex-1">
      <ServiceCard
        v-for="service in services"
        :key="service.name"
        :title="service.label"
        :description="service.voice"
        :icon="service.icon"
        :href="service.href"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import ServiceCard from "../ui/ServiceCard.vue";

defineProps<{
  services: Array<{
    name: string;
    label: string;
    href: string;
    voice: string;
    icon: string;
  }>;
}>();
</script>
