<template>
  <section
    v-if="latestDocs.length > 0"
    aria-label="Dokumen Publik Terbaru"
    class="py-12 md:py-16 bg-civic-paper"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="flex flex-wrap items-end justify-between gap-3 mb-6">
        <h2 class="font-display font-bold text-2xl sm:text-3xl text-civic-ink tracking-[-0.02em]">
          Dokumen Terbaru
        </h2>
        <NuxtLink
          to="/informasi"
          class="inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-9 text-sm font-semibold text-civic-emerald hover:text-civic-emerald-dark transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
        >
          <span>Lihat Semua Dokumen</span>
          <AppIcon name="arrow-right" class="text-[11px]" />
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <NuxtLink
          v-for="(doc, idx) in latestDocs"
          :key="doc.id || doc.slug"
          :to="`/informasi/${encodeURIComponent(String(doc.slug || doc.id))}`"
          class="group bg-white border border-civic-line hover:border-civic-emerald active:bg-civic-paper active:border-civic-emerald rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-6 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
          :class="idx === latestDocs.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''"
        >
          <div class="space-y-3">
            <div
              class="flex items-center gap-2 text-xs"
              :class="doc.kategori ? 'justify-between' : 'justify-start'"
            >
              <span
                v-if="doc.kategori"
                class="px-2 py-0.5 rounded bg-civic-surface text-civic-ink text-[11px] font-bold uppercase tracking-[0.05em] border border-civic-line truncate"
              >
                {{ doc.kategori }}
              </span>
              <time
                v-if="doc.date"
                :datetime="doc.date"
                class="text-civic-muted tabular-nums shrink-0"
              >
                {{ formatDate(doc.date) }}
              </time>
            </div>
            <h3 class="font-display font-semibold text-base sm:text-lg text-civic-ink group-hover:text-civic-emerald leading-snug transition-colors line-clamp-3">
              {{ doc.judul }}
            </h3>
          </div>

          <span class="text-sm font-semibold text-civic-emerald inline-flex items-center gap-1.5">
            <span>Lihat Detail</span>
            <AppIcon name="arrow-right" class="text-[11px]" />
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from "vue";

interface DocItem {
  id: number | string;
  slug: string;
  judul: string;
  date: string;
  kategori?: string;
}

const props = defineProps<{
  initialDocs: DocItem[];
}>();

const latestDocs = ref<DocItem[]>(props.initialDocs);

watch(
  () => props.initialDocs,
  (docs) => {
    if (latestDocs.value.length === 0 && docs.length > 0) {
      latestDocs.value = docs;
    }
  }
);

const formatDate = (iso: string) => {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Makassar",
  });
};

onMounted(async () => {
  try {
    const endpoint = import.meta.dev
      ? "/api/ppid/informasi-pemkab"
      : "https://ppidkab.sinjaikab.go.id/api/v1/informasi-pemkab";
    const res = await $fetch<{ data?: { data?: Array<{ id: number; slug: string; judul: string; kategori?: string; published_at?: string; updated_at?: string }> } }>(
      endpoint,
      { params: { per_page: 3 }, timeout: 6000 }
    );
    const rows = Array.isArray(res?.data?.data) ? res.data.data : [];
    if (rows.length > 0) {
      latestDocs.value = rows.slice(0, 3).map((item) => ({
        id: item.id,
        slug: item.slug,
        judul: item.judul,
        date: item.published_at || item.updated_at || "",
        kategori: item.kategori || "",
      }));
    }
  } catch {
    // Tetap gunakan snapshot resmi terbaru jika API publik tidak merespons
  }
});
</script>
