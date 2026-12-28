<template>
  <section
    id="data-investasi"
    aria-label="Satu Data dan Peluang Investasi Daerah"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+env(safe-area-inset-top))] py-14 md:py-20 bg-civic-paper"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <!-- Kiri: Sinjai dalam Data (Data nyata dari Satu Data & PPID) -->
        <div class="lg:col-span-5 flex flex-col gap-5">
          <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pb-3.5 border-b-2 border-civic-emerald">
            <h2 class="font-display font-bold text-3xl sm:text-4xl text-civic-ink tracking-[-0.015em]">
              Satu Data
            </h2>
            <a
              href="https://satudata.sinjaikab.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="print:hidden inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-9 text-xs sm:text-sm font-semibold text-civic-emerald hover:text-civic-forest transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent"
            >
              <span>Portal Satu Data<span class="sr-only"> (buka di tab baru)</span></span>
              <AppIcon name="arrow-up-right-from-square" class="text-[11px]" />
            </a>
          </div>

          <ul class="grid grid-cols-2 gap-px bg-civic-line border border-civic-line rounded-xl overflow-hidden">
            <li class="p-4 sm:p-5 bg-white flex flex-col gap-1.5">
              <span class="text-xs font-medium text-civic-muted">Dataset Terbuka</span>
              <span class="font-mono text-3xl sm:text-4xl font-semibold text-civic-emerald tabular-nums leading-none">
                <template v-if="satuData.datasetCount > 0">{{ satuData.datasetCount }}</template>
                <template v-else><span aria-hidden="true">–</span><span class="sr-only">Belum tersedia</span></template>
              </span>
              <span class="text-[11px] text-civic-muted">Satu Data</span>
            </li>
            <li class="p-4 sm:p-5 bg-white flex flex-col gap-1.5">
              <span class="text-xs font-medium text-civic-muted">Kategori Data</span>
              <span class="font-mono text-3xl sm:text-4xl font-semibold text-civic-emerald tabular-nums leading-none">
                <template v-if="satuData.themeCount > 0">{{ satuData.themeCount }}</template>
                <template v-else><span aria-hidden="true">–</span><span class="sr-only">Belum tersedia</span></template>
              </span>
              <span class="text-[11px] text-civic-muted">Satu Data</span>
            </li>
          </ul>

          <div
            v-if="satuData.themes.length > 0"
            class="p-4 sm:p-5 rounded-xl bg-white border border-civic-line flex flex-col gap-3 flex-1"
          >
            <p class="text-xs font-semibold text-civic-gold">
              Kategori Dataset Terbanyak
            </p>
            <ul class="space-y-3 text-xs sm:text-sm">
              <li
                v-for="theme in satuData.themes"
                :key="theme.name"
                class="flex flex-col gap-1.5"
              >
                <div class="flex items-center justify-between gap-3">
                  <span class="text-civic-ink truncate font-medium">{{ theme.name }}</span>
                  <span class="font-mono text-xs font-semibold text-civic-emerald tabular-nums shrink-0 whitespace-nowrap">
                    {{ theme.count }} dataset
                  </span>
                </div>
                <div aria-hidden="true" class="w-full h-1.5 rounded-full bg-civic-variant overflow-hidden">
                  <div
                    class="h-full rounded-full bg-civic-emerald"
                    :style="{ width: `${themePercent(theme.count)}%` }"
                  ></div>
                </div>
              </li>
            </ul>
            <p
              v-if="satuData.themeCount > satuData.themes.length"
              class="pt-2.5 mt-auto border-t border-civic-line text-xs text-civic-muted"
            >
              <span class="font-mono font-medium tabular-nums">{{ satuData.themeCount - satuData.themes.length }}</span> kategori lainnya ada di Portal Satu Data.
            </p>
          </div>
          <div
            v-else
            class="p-4 sm:p-5 rounded-xl bg-white border border-dashed border-civic-outline/60 flex flex-col gap-1.5"
          >
            <p class="text-xs font-semibold text-civic-gold">
              Daftar Kategori Belum Tersedia
            </p>
            <p class="text-xs sm:text-sm text-civic-muted leading-relaxed">
              Katalog sedang tidak merespons. Buka Portal Satu Data untuk melihat seluruh kategori.
            </p>
          </div>
        </div>

        <!-- Kanan: Potensi & Peluang Investasi -->
        <div class="lg:col-span-7 flex flex-col gap-5">
          <div class="pb-3.5 border-b-2 border-civic-emerald">
            <h2 class="font-display font-bold text-3xl sm:text-4xl text-civic-ink tracking-[-0.015em]">
              Peluang Investasi
            </h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch flex-1">
            <article
              v-for="item in investmentSlots"
              :key="item.title"
              class="h-full p-5 sm:p-6 rounded-xl bg-white border border-dashed border-civic-outline/60 flex flex-col gap-2"
            >
              <h3 class="font-display font-bold text-xl text-civic-ink leading-snug tracking-[-0.01em]">
                {{ item.title }}
              </h3>
              <p class="text-xs sm:text-sm text-civic-muted leading-relaxed text-pretty">
                {{ item.description }}
              </p>
              <p class="mt-auto pt-3 border-t border-civic-line/70 text-xs font-semibold text-civic-gold">
                {{ item.sector }}
              </p>
            </article>
          </div>

          <div class="print:hidden p-5 rounded-xl bg-civic-surface-low border border-civic-emerald/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="space-y-1">
              <p class="text-sm font-semibold text-civic-ink">
                Portal Potensi Investasi
              </p>
              <p class="text-xs sm:text-sm text-civic-muted leading-snug">
                Dokumen kajian, IPRO, dan peta potensi investasi.
              </p>
            </div>
            <a
              href="https://potensi-investasi.sinjaikab.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 min-h-11 px-5 bg-civic-emerald hover:bg-civic-forest active:bg-civic-forest text-white rounded-lg font-semibold text-xs sm:text-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2 shrink-0"
            >
              <span>Buka Portal<span class="sr-only"> Investasi (buka di tab baru)</span></span>
              <AppIcon name="arrow-up-right-from-square" class="text-[11px]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from "vue";

interface SatuDataSummary {
  datasetCount: number;
  themeCount: number;
  themes: Array<{ name: string; count: number }>;
}

const props = defineProps<{
  initialSatudata: SatuDataSummary;
}>();

const satuData = ref<SatuDataSummary>(props.initialSatudata);

const themePercent = (count: number) => {
  if (satuData.value.datasetCount <= 0) return 0;
  return Math.max(4, Math.min(100, Math.round((count / satuData.value.datasetCount) * 100)));
};

watch(
  () => props.initialSatudata,
  (val) => {
    if (satuData.value.datasetCount === 0 && val.datasetCount > 0) {
      satuData.value = val;
    }
  }
);

const summarizeCatalog = (catalog: { dataset?: Array<{ theme?: unknown }> }): SatuDataSummary => {
  const rows = Array.isArray(catalog?.dataset) ? catalog.dataset : [];
  const themeCounts = new Map<string, number>();
  for (const row of rows) {
    if (!Array.isArray(row?.theme)) continue;
    for (const rawTheme of row.theme) {
      if (typeof rawTheme !== "string") continue;
      const name = rawTheme.trim();
      if (!name) continue;
      themeCounts.set(name, (themeCounts.get(name) ?? 0) + 1);
    }
  }
  const themes = Array.from(themeCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name, count]) => ({ name, count }));
  return { datasetCount: rows.length, themeCount: themeCounts.size, themes };
};

onMounted(async () => {
  if (satuData.value.datasetCount > 0) return;
  try {
    const res = await $fetch<SatuDataSummary>("/api/home-satudata", { timeout: 8000 });
    if (res?.datasetCount > 0) {
      satuData.value = res;
      return;
    }
  } catch {
    // Lanjut ke fallback langsung dari browser
  }
  try {
    const catalog = await $fetch<{ dataset?: Array<{ theme?: unknown }> }>(
      "https://satudata.sinjaikab.go.id/api/dataset",
      { timeout: 10000 }
    );
    const summary = summarizeCatalog(catalog);
    if (summary.datasetCount > 0) {
      satuData.value = summary;
    }
  } catch {
    // Tetap tampilkan fallback ringkas jika Satu Data tidak merespons
  }
});

const investmentSlots = [
  {
    sector: "Perikanan",
    title: "Pengalengan Ikan Muara Lappa",
    description: "Hilirisasi tuna dan cakalang dari Teluk Bone dekat PPI Lappa, Sinjai Utara, untuk produk kaleng.",
  },
  {
    sector: "Budidaya",
    title: "Budidaya & Olahan Rumput Laut",
    description: "Pasokan rumput laut tambak pesisir dan Pulau Sembilan untuk bahan agar-agar serta karaginan.",
  },
  {
    sector: "Perkebunan",
    title: "Pengolahan Pala Sinjai",
    description: "Pengolahan biji pala, fuli, dan minyak atsiri dari kebun dataran tinggi Sinjai Barat serta Sinjai Borong.",
  },
  {
    sector: "Infrastruktur",
    title: "Terminal Serbaguna Pasimarannu",
    description: "Dermaga logistik antarpulau di Teluk Bone dan kawasan industri terpadu, dengan nilai MoU USD 20 juta.",
  },
];
</script>
