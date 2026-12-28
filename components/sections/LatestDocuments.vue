<template>
  <section
    id="berita-ppid"
    aria-label="Berita dan Dokumen Terbaru"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+env(safe-area-inset-top))] py-12 md:py-16 bg-civic-paper"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 2xl:gap-12 items-start">
        <!-- Kiri: Berita & Pengumuman Resmi (API Humas Sinjai) -->
        <div class="lg:col-span-7 flex flex-col gap-6">
          <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pb-3.5 border-b-2 border-civic-accent">
            <h2 class="font-display font-bold text-3xl sm:text-4xl text-civic-ink tracking-[-0.015em]">
              Berita Terbaru
            </h2>
            <a
              href="https://humas.sinjaikab.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="print:hidden inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-9 text-sm font-semibold text-civic-accent hover:text-civic-accent-hover transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
            >
              <span>Semua Berita<span class="sr-only"> (buka di tab baru)</span></span>
              <AppIcon name="arrow-up-right-from-square" class="text-[11px]" />
            </a>
          </div>

          <!-- Data Live API Humas -->
          <div v-if="featuredNews" class="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <a
              :href="featuredNews.link"
              target="_blank"
              rel="noopener noreferrer"
              class="group md:col-span-6 flex flex-col overflow-hidden rounded-xl bg-civic-card border border-civic-line hover:border-civic-accent active:bg-civic-surface active:border-civic-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
            >
              <div class="aspect-[16/10] bg-civic-surface border-b border-civic-line overflow-hidden">
                <img
                  v-if="featuredNews.image"
                  :src="featuredNews.image"
                  :alt="featuredNews.title"
                  width="640"
                  height="400"
                  class="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  loading="lazy"
                  decoding="async"
                  referrerpolicy="no-referrer"
                />
                <div v-else class="w-full h-full flex items-center justify-center text-civic-accent/60">
                  <AppIcon name="newspaper" class="text-2xl" />
                </div>
              </div>
              <div class="p-5 flex flex-col flex-1 justify-between gap-4">
                <div class="space-y-2.5">
                  <time
                    v-if="featuredNews.pubDate"
                    :datetime="featuredNews.pubDate"
                    class="font-mono font-medium text-xs text-civic-gold tabular-nums block"
                  >
                    {{ formatDate(featuredNews.pubDate) }}
                  </time>
                  <h3 class="font-display font-bold text-2xl sm:text-[1.65rem] text-civic-ink group-hover:text-civic-accent leading-[1.2] tracking-[-0.015em] text-pretty transition-colors">
                    {{ featuredNews.title }}
                  </h3>
                  <p v-if="featuredNews.description" class="text-[13px] sm:text-sm text-civic-muted leading-relaxed line-clamp-3">
                    {{ featuredNews.description }}
                  </p>
                </div>
                <span class="text-sm font-semibold text-civic-accent inline-flex items-center gap-1.5">
                  <span>Baca Berita<span class="sr-only"> (buka di tab baru)</span></span>
                  <AppIcon name="arrow-up-right-from-square" class="text-[11px]" />
                </span>
              </div>
            </a>

            <div class="md:col-span-6 flex flex-col divide-y divide-civic-line border-y border-civic-line">
              <a
                v-for="item in secondaryNews"
                :key="item.link"
                :href="item.link"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex-1 py-4 px-2 hover:bg-civic-surface-low active:bg-civic-surface transition-colors flex items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
              >
                <div class="min-w-0 flex-1 flex flex-col justify-center gap-1.5">
                  <time
                    v-if="item.pubDate"
                    :datetime="item.pubDate"
                    class="font-mono text-[11px] font-medium text-civic-muted tabular-nums"
                  >
                    {{ formatDate(item.pubDate) }}
                  </time>
                  <h3 class="font-sans font-semibold text-sm sm:text-[15px] text-civic-ink group-hover:text-civic-accent leading-snug text-pretty transition-colors">
                    {{ item.title }}<span class="sr-only"> (buka di tab baru)</span>
                  </h3>
                </div>
                <div class="w-20 sm:w-24 3xl:w-36 aspect-[16/10] shrink-0 rounded-md overflow-hidden bg-civic-surface border border-civic-line">
                  <img
                    v-if="item.image"
                    :src="item.image"
                    alt=""
                    width="96"
                    height="60"
                    class="w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    loading="lazy"
                    decoding="async"
                    referrerpolicy="no-referrer"
                  />
                  <div v-else class="w-full h-full flex items-center justify-center text-civic-accent/60">
                    <AppIcon name="newspaper" class="text-sm" />
                  </div>
                </div>
              </a>
            </div>
          </div>

          <!-- Fallback jika API Humas belum merespons -->
          <div v-else class="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <article class="md:col-span-6 flex flex-col overflow-hidden rounded-xl bg-civic-card border border-civic-line">
              <div class="aspect-[16/10] bg-civic-surface border-b border-civic-line flex flex-col items-center justify-center gap-2 px-4 text-center text-civic-muted">
                <AppIcon name="newspaper" class="text-2xl text-civic-accent/70" />
                <span class="text-xs font-medium">Berita Daerah</span>
              </div>
              <div class="p-5 flex flex-col flex-1 justify-between gap-4">
                <div class="space-y-2">
                  <h3 class="font-display font-bold text-2xl text-civic-ink leading-tight tracking-[-0.015em]">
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
                  class="min-h-11 [@media(pointer:fine)]:min-h-9 text-sm font-semibold text-civic-accent hover:text-civic-accent-hover inline-flex items-center gap-1.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent"
                >
                  <span>Buka Humas Sinjai<span class="sr-only"> (buka di tab baru)</span></span>
                  <AppIcon name="arrow-up-right-from-square" class="text-[11px]" />
                </a>
              </div>
            </article>
            <div class="md:col-span-6 flex flex-col divide-y divide-civic-line border-y border-dashed border-civic-outline/60">
              <div
                v-for="idx in 3"
                :key="idx"
                class="flex-1 py-4 px-2 flex flex-col justify-center"
              >
                <p class="text-xs sm:text-sm text-civic-muted">
                  Berita belum tersedia.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Kanan: 4 Dokumen PPID Terbaru (Data Nyata) -->
        <div class="lg:col-span-5 flex flex-col gap-6">
          <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pb-3.5 border-b-2 border-civic-accent">
            <h2 class="font-display font-bold text-3xl sm:text-4xl text-civic-ink tracking-[-0.015em]">
              Dokumen Terbaru
            </h2>
            <NuxtLink
              to="/informasi"
              class="print:hidden inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-9 text-sm font-semibold text-civic-accent hover:text-civic-accent-hover transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
            >
              <span>Semua Dokumen</span>
              <AppIcon name="arrow-right" class="text-[11px]" />
            </NuxtLink>
          </div>

          <div
            v-if="latestDocs.length > 0"
            class="bg-civic-card border border-civic-line rounded-xl divide-y divide-civic-line overflow-hidden"
          >
            <NuxtLink
              v-for="doc in latestDocs"
              :key="doc.id || doc.slug"
              :to="`/informasi/${encodeURIComponent(String(doc.slug || doc.id))}`"
              class="group hover:bg-civic-surface-low active:bg-civic-surface p-4 sm:p-5 flex items-start justify-between gap-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
            >
              <div class="space-y-1.5 min-w-0">
                <div class="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    v-if="doc.kategori"
                    class="px-2 py-0.5 rounded bg-civic-surface border border-civic-line text-civic-ink text-[11px] font-semibold leading-snug"
                  >
                    {{ doc.kategori }}
                  </span>
                  <time
                    v-if="doc.date"
                    :datetime="doc.date"
                    class="font-mono font-medium text-civic-muted tabular-nums shrink-0"
                  >
                    {{ formatDate(doc.date) }}
                  </time>
                </div>
                <h3 class="font-sans font-semibold text-sm sm:text-[15px] text-civic-ink group-hover:text-civic-accent leading-snug transition-colors line-clamp-2">
                  {{ doc.judul }}
                </h3>
              </div>

              <span class="shrink-0 self-center text-sm font-semibold text-civic-accent inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                <span class="sr-only">Lihat detail {{ doc.judul }}</span>
                <AppIcon name="arrow-right" class="text-xs" />
              </span>
            </NuxtLink>
          </div>

          <p v-else class="p-5 rounded-xl bg-civic-card border border-civic-line text-sm text-civic-muted">
            Daftar dokumen belum tersedia. Buka halaman Informasi Publik.
          </p>

          <!-- Pintasan Transparansi & Prosedur PPID (Perki 1/2021) -->
          <div class="print:hidden pt-1 space-y-2.5">
            <h3 class="text-xs font-semibold uppercase tracking-[0.08em] text-civic-muted">
              Transparansi &amp; Layanan PPID
            </h3>
            <nav
              aria-label="Pintasan transparansi dan layanan PPID"
              class="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-px bg-civic-line border border-civic-line rounded-xl overflow-hidden"
            >
              <NuxtLink
                v-for="item in internalTransparencyLinks"
                :key="item.label"
                :to="{ path: '/informasi', query: { kategori: item.category } }"
                class="group min-h-11 px-3.5 py-2.5 bg-civic-card hover:bg-civic-surface-low active:bg-civic-surface flex items-center justify-between gap-2 text-xs font-semibold text-civic-ink hover:text-civic-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
              >
                <span class="leading-snug">{{ item.label }}</span>
                <AppIcon name="arrow-right" class="text-[10px] text-civic-accent/75 group-hover:text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </NuxtLink>
              <a
                v-for="item in externalPpidLinks"
                :key="item.label"
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="group min-h-11 px-3.5 py-2.5 bg-civic-card hover:bg-civic-surface-low active:bg-civic-surface flex items-center justify-between gap-2 text-xs font-semibold text-civic-ink hover:text-civic-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
              >
                <span class="leading-snug">{{ item.label }}<span class="sr-only"> (buka di tab baru)</span></span>
                <AppIcon name="arrow-up-right-from-square" class="text-[10px] text-civic-accent/75 group-hover:text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
              </a>
            </nav>
          </div>
        </div>
      </div>

      <!-- Berita Nasional GPR Kemkomdigi (penuh 4 kolom agar tidak menyisakan ruang kosong di bawah Dokumen Terbaru) -->
      <div v-if="gprItems.length > 0" class="print:hidden mt-10 pt-8 border-t border-civic-line space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-0">
          <h3 class="text-xs font-semibold uppercase tracking-[0.08em] text-civic-muted">
            Berita Nasional
          </h3>
          <a
            href="https://komdigi.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-center gap-1 min-h-11 [@media(pointer:fine)]:min-h-0 text-xs font-semibold text-civic-accent hover:text-civic-accent-hover transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
          >
            <span>Kemkomdigi<span class="sr-only"> (buka di tab baru)</span></span>
            <AppIcon name="arrow-up-right-from-square" class="text-[10px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
          </a>
        </div>
        <nav
          aria-label="Berita nasional dari Kemkomdigi"
          class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px bg-civic-line border border-civic-line rounded-xl overflow-hidden"
        >
          <a
            v-for="item in gprItems"
            :key="item.link"
            :href="item.link"
            target="_blank"
            rel="noopener noreferrer"
            class="group h-full min-h-11 px-4 py-3.5 bg-civic-card hover:bg-civic-surface-low active:bg-civic-surface flex items-start justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
          >
            <div class="min-w-0 space-y-1.5">
              <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span
                  v-if="item.isHoaxCheck"
                  class="px-1.5 py-0.5 rounded bg-civic-danger/10 border border-civic-danger/40 text-civic-danger text-[11px] font-semibold uppercase tracking-[0.04em] leading-none"
                >
                  Klarifikasi Hoaks
                </span>
                <time
                  v-if="item.pubDate"
                  :datetime="item.pubDate"
                  class="font-mono font-medium text-civic-muted tabular-nums"
                >
                  {{ formatDate(item.pubDate) }}
                </time>
              </div>
              <p class="text-xs sm:text-[13px] font-semibold text-civic-ink group-hover:text-civic-accent leading-snug text-pretty transition-colors">
                {{ item.title }}<span class="sr-only"> (buka di tab baru)</span>
              </p>
            </div>
            <AppIcon name="arrow-up-right-from-square" class="mt-0.5 text-[10px] text-civic-accent/75 group-hover:text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
          </a>
        </nav>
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

interface GprItem {
  title: string;
  link: string;
  pubDate: string;
  isHoaxCheck: boolean;
}

const props = defineProps<{
  initialDocs: DocItem[];
  initialNews: NewsItem[];
  initialGpr?: GprItem[];
}>();

const internalTransparencyLinks = [
  { label: "Keuangan & APBD", category: "Keuangan" },
  { label: "Laporan & Evaluasi", category: "Monitoring, Evaluasi dan Pelaporan" },
  { label: "Audit BPK", category: "Pengawasan dan Audit" },
];

const externalPpidLinks = [
  { label: "Daftar Info 2026", href: "https://ppid.sinjaikab.go.id/dip/2026" },
  { label: "Permohonan Info", href: "https://ppid.sinjaikab.go.id/laporan/permohonan" },
  { label: "Prosedur PPID", href: "https://ppid.sinjaikab.go.id/standar-layanan/sop" },
];

const latestDocs = ref<DocItem[]>(props.initialDocs);
const newsItems = ref<NewsItem[]>(props.initialNews);
const gprItems = ref<GprItem[]>(props.initialGpr || []);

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

watch(
  () => props.initialGpr,
  (items) => {
    if (gprItems.value.length === 0 && Array.isArray(items) && items.length > 0) {
      gprItems.value = items;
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
        { params: { per_page: 4 }, timeout: 6000 }
      );
      const rows = Array.isArray(res?.data?.data) ? res.data.data : [];
      if (rows.length > 0) {
        latestDocs.value = rows.slice(0, 4).map((item) => ({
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

  const fetchGpr = async () => {
    try {
      const res = await $fetch<{ items?: GprItem[] }>("/api/home-gpr", { timeout: 6000 });
      if (Array.isArray(res?.items) && res.items.length > 0) {
        gprItems.value = res.items;
      }
    } catch {
      // Abaikan bila feed Kemkomdigi tidak merespons
    }
  };

  await Promise.all([fetchDocs(), fetchNews(), fetchGpr()]);
});
</script>
