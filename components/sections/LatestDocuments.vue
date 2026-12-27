<template>
  <section
    id="berita-ppid"
    aria-label="Berita Resmi dan Dokumen PPID Terbaru"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+env(safe-area-inset-top))] py-12 md:py-16 bg-civic-paper"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <!-- Kiri: Berita & Pengumuman Resmi (RSS Humas Sinjai) -->
        <div class="lg:col-span-7 flex flex-col gap-6">
          <div class="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-civic-line">
            <h2 class="font-display font-bold text-3xl sm:text-4xl text-civic-ink tracking-[-0.02em]">
              Berita &amp; Pengumuman Resmi
            </h2>
            <a
              href="https://humas.sinjaikab.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-9 text-sm font-semibold text-civic-emerald hover:text-civic-forest transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2"
            >
              <span>Semua Berita<span class="sr-only"> (buka di tab baru)</span></span>
              <AppIcon name="arrow-up-right-from-square" class="text-[11px]" />
            </a>
          </div>

          <!-- Data Live RSS Humas -->
          <div v-if="featuredNews" class="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            <a
              :href="featuredNews.link"
              target="_blank"
              rel="noopener noreferrer"
              class="group md:col-span-6 flex flex-col overflow-hidden rounded-xl bg-civic-surface-low border border-civic-line hover:border-civic-emerald transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2"
            >
              <div class="aspect-[16/10] bg-civic-surface border-b border-civic-line overflow-hidden">
                <img
                  v-if="featuredNews.image"
                  :src="featuredNews.image"
                  :alt="featuredNews.title"
                  width="640"
                  height="400"
                  class="w-full h-full object-cover block"
                  loading="lazy"
                  decoding="async"
                  referrerpolicy="no-referrer"
                />
                <div v-else class="w-full h-full flex items-center justify-center text-civic-emerald/60">
                  <AppIcon name="newspaper" class="text-2xl" />
                </div>
              </div>
              <div class="p-5 flex flex-col flex-1 justify-between gap-4">
                <div class="space-y-2">
                  <time
                    v-if="featuredNews.pubDate"
                    :datetime="featuredNews.pubDate"
                    class="font-mono text-xs text-civic-gold tabular-nums block"
                  >
                    {{ formatDate(featuredNews.pubDate) }}
                  </time>
                  <h3 class="font-sans font-semibold text-base text-civic-ink group-hover:text-civic-emerald leading-snug transition-colors line-clamp-3">
                    {{ featuredNews.title }}
                  </h3>
                  <p v-if="featuredNews.description" class="text-xs sm:text-sm text-civic-muted leading-relaxed line-clamp-3">
                    {{ featuredNews.description }}
                  </p>
                </div>
                <span class="text-sm font-semibold text-civic-emerald inline-flex items-center gap-1.5">
                  <span>Baca Berita<span class="sr-only"> (buka di tab baru)</span></span>
                  <AppIcon name="arrow-up-right-from-square" class="text-[11px]" />
                </span>
              </div>
            </a>

            <div class="md:col-span-6 flex flex-col gap-3">
              <a
                v-for="item in secondaryNews"
                :key="item.link"
                :href="item.link"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex-1 p-4 sm:p-5 rounded-xl bg-civic-surface-low border border-civic-line hover:border-civic-emerald transition-colors flex flex-col justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2"
              >
                <time
                  v-if="item.pubDate"
                  :datetime="item.pubDate"
                  class="font-mono text-[11px] font-medium text-civic-muted tabular-nums"
                >
                  {{ formatDate(item.pubDate) }}
                </time>
                <h3 class="font-sans font-semibold text-sm sm:text-[15px] text-civic-ink group-hover:text-civic-emerald leading-snug transition-colors line-clamp-3">
                  {{ item.title }}<span class="sr-only"> (buka di tab baru)</span>
                </h3>
              </a>
            </div>
          </div>

          <!-- Fallback jika feed RSS Humas belum merespons -->
          <div v-else class="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            <article class="md:col-span-6 flex flex-col overflow-hidden rounded-xl bg-civic-surface-low border border-civic-line">
              <div class="aspect-[16/10] bg-civic-surface border-b border-civic-line flex flex-col items-center justify-center gap-2 px-4 text-center text-civic-muted">
                <AppIcon name="newspaper" class="text-2xl text-civic-emerald/70" />
                <span class="text-xs font-medium">Berita Daerah</span>
              </div>
              <div class="p-5 flex flex-col flex-1 justify-between gap-4">
                <div class="space-y-2">
                  <h3 class="font-sans font-semibold text-base text-civic-ink leading-snug">
                    Berita resmi Pemerintah Kabupaten Sinjai
                  </h3>
                  <p class="text-xs sm:text-sm text-civic-muted leading-relaxed">
                    Feed berita belum merespons. Baca langsung di Humas Sinjai.
                  </p>
                </div>
                <a
                  href="https://humas.sinjaikab.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-sm font-semibold text-civic-emerald hover:text-civic-forest inline-flex items-center gap-1.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent"
                >
                  <span>Buka Humas Sinjai<span class="sr-only"> (buka di tab baru)</span></span>
                  <AppIcon name="arrow-up-right-from-square" class="text-[11px]" />
                </a>
              </div>
            </article>
            <div class="md:col-span-6 flex flex-col gap-3">
              <div
                v-for="idx in 3"
                :key="idx"
                class="flex-1 p-4 sm:p-5 rounded-xl bg-civic-surface-low border border-dashed border-civic-outline/60 flex flex-col justify-center"
              >
                <p class="text-xs sm:text-sm text-civic-muted">
                  Berita belum tersedia.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Kanan: 3 Dokumen PPID Terbaru (Data Nyata) -->
        <div class="lg:col-span-5 flex flex-col gap-6">
          <div class="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-civic-line">
            <h2 class="font-display font-bold text-3xl sm:text-4xl text-civic-ink tracking-[-0.02em]">
              Dokumen PPID Terbaru
            </h2>
            <NuxtLink
              to="/informasi"
              class="inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-9 text-sm font-semibold text-civic-emerald hover:text-civic-forest transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2"
            >
              <span>Semua Dokumen</span>
              <AppIcon name="arrow-right" class="text-[11px]" />
            </NuxtLink>
          </div>

          <div v-if="latestDocs.length > 0" class="flex flex-col gap-3">
            <NuxtLink
              v-for="doc in latestDocs"
              :key="doc.id || doc.slug"
              :to="`/informasi/${encodeURIComponent(String(doc.slug || doc.id))}`"
              class="group bg-civic-surface-low border border-civic-line hover:border-civic-emerald active:bg-civic-surface rounded-xl p-4 sm:p-5 flex items-start justify-between gap-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2"
            >
              <div class="space-y-1.5 min-w-0">
                <div class="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    v-if="doc.kategori"
                    class="px-2 py-0.5 rounded bg-civic-variant text-civic-muted text-[11px] font-semibold uppercase tracking-[0.04em] leading-snug"
                  >
                    {{ doc.kategori }}
                  </span>
                  <time
                    v-if="doc.date"
                    :datetime="doc.date"
                    class="font-mono text-civic-muted tabular-nums shrink-0"
                  >
                    {{ formatDate(doc.date) }}
                  </time>
                </div>
                <h3 class="font-sans font-semibold text-sm sm:text-[15px] text-civic-ink group-hover:text-civic-emerald leading-snug transition-colors line-clamp-2">
                  {{ doc.judul }}
                </h3>
              </div>

              <span class="shrink-0 self-center text-sm font-semibold text-civic-emerald inline-flex items-center gap-1">
                <span class="sr-only">Lihat detail {{ doc.judul }}</span>
                <AppIcon name="arrow-right" class="text-xs" />
              </span>
            </NuxtLink>
          </div>

          <p v-else class="p-5 rounded-xl bg-civic-surface-low border border-civic-line text-sm text-civic-muted">
            Daftar dokumen belum tersedia. Buka halaman Informasi Publik.
          </p>

          <!-- Kartu ringkas SP4N LAPOR -->
          <div class="p-5 rounded-xl bg-civic-surface border border-civic-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="space-y-1">
              <p class="text-xs font-semibold text-civic-gold">
                Layanan Aspirasi &amp; Pengaduan
              </p>
              <p class="font-sans font-semibold text-sm sm:text-base text-civic-ink">
                SP4N LAPOR Kabupaten Sinjai
              </p>
            </div>
            <a
              href="https://lapor.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 min-h-11 px-4 bg-civic-emerald hover:bg-civic-forest text-white rounded-lg font-semibold text-xs sm:text-sm whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2 shrink-0"
            >
              <span>Kirim Pengaduan<span class="sr-only"> (buka di tab baru)</span></span>
              <AppIcon name="arrow-up-right-from-square" class="text-[11px]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";

interface DocItem {
  id: number | string;
  slug: string;
  judul: string;
  date: string;
  kategori?: string;
}

interface NewsItem {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  image: string;
}

const props = defineProps<{
  initialDocs: DocItem[];
  initialNews: NewsItem[];
}>();

const latestDocs = ref<DocItem[]>(props.initialDocs);
const newsItems = ref<NewsItem[]>(props.initialNews);

const featuredNews = computed(() => newsItems.value[0] || null);
const secondaryNews = computed(() => newsItems.value.slice(1, 4));

watch(
  () => props.initialDocs,
  (docs) => {
    if (latestDocs.value.length === 0 && docs.length > 0) {
      latestDocs.value = docs;
    }
  }
);

watch(
  () => props.initialNews,
  (items) => {
    if (newsItems.value.length === 0 && items.length > 0) {
      newsItems.value = items;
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
  const fetchDocs = async () => {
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
  };

  const fetchNews = async () => {
    try {
      const res = await $fetch<{ items?: NewsItem[] }>("/api/home-news", { timeout: 6000 });
      if (Array.isArray(res?.items) && res.items.length > 0) {
        newsItems.value = res.items;
      }
    } catch {
      // Pertahankan snapshot prerender atau fallback tautan resmi
    }
  };

  await Promise.all([fetchDocs(), fetchNews()]);
});
</script>
