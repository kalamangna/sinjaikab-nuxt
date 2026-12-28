<template>
  <div>
    <!-- Header Halaman -->
    <section class="bg-civic-band text-white border-b-2 border-civic-gold-accent print:bg-white print:text-civic-ink print:pt-4 print:pb-4 print:border-b print:border-civic-line pt-[calc(4rem+2rem+env(safe-area-inset-top))] md:pt-[calc(6.5rem+3rem+env(safe-area-inset-top))] pb-8 md:pb-12">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
        <Breadcrumbs
          theme="dark"
          :breadcrumbs="[
            { title: 'Beranda', url: '/' },
            { title: 'OPD & Wilayah' }
          ]"
        />
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="max-w-2xl">
            <h1 class="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white print:text-civic-ink leading-[1.06] tracking-[-0.02em] mb-3.5">
              OPD &amp; Wilayah
            </h1>
            <div aria-hidden="true" class="w-14 h-[3px] bg-civic-gold-accent print:bg-civic-emerald mb-3.5"></div>
            <p class="text-civic-sage-light print:text-civic-muted text-sm sm:text-base md:text-lg leading-relaxed">
              Website resmi OPD, kecamatan, kelurahan, dan desa.
            </p>
          </div>
          <div
            class="print:hidden inline-flex flex-wrap items-center gap-x-3 gap-y-1 px-3.5 py-2 rounded-lg bg-civic-emerald border border-white/25 text-xs text-white self-start md:self-auto shrink-0"
          >
            <span class="inline-flex items-center gap-1.5">
              <span aria-hidden="true" class="w-2 h-2 rounded-full bg-civic-gold-bright"></span>
              <span class="font-mono font-semibold tabular-nums">{{ totalCount }} OPD &amp; Wilayah</span>
            </span>
            <span aria-hidden="true" class="hidden min-[360px]:inline text-white/30 select-none">|</span>
            <span class="font-mono font-medium tabular-nums text-civic-sage-light">{{ activeWebsiteCount }} Website Aktif</span>
          </div>
        </div>
      </div>
    </section>

    <div class="bg-civic-paper pt-8 pb-10 md:py-12">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem] relative z-20">
        <!-- Tab Kategori -->
        <div
          role="group"
          aria-label="Filter kategori OPD dan wilayah"
          class="print:hidden flex flex-wrap items-center gap-2 mb-5"
        >
          <button
            v-for="tab in categoryTabs"
            :key="tab.value"
            type="button"
            :aria-pressed="activeTab === tab.value"
            @click="selectTab(tab.value)"
            :class="[
              'shrink-0 inline-flex items-center gap-1.5 sm:gap-2 min-h-11 [@media(pointer:fine)]:min-h-10 px-3 sm:px-4 rounded-lg border text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-paper',
              activeTab === tab.value
                ? 'bg-civic-emerald border-civic-emerald text-white'
                : 'bg-civic-card border-civic-line text-civic-ink hover:bg-civic-surface'
            ]"
          >
            <span>{{ tab.label }}</span>
            <span
              :class="[
                'font-mono text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded',
                activeTab === tab.value
                  ? 'bg-white/15 text-civic-gold-bright'
                  : 'bg-civic-surface text-civic-muted'
              ]"
            >
              {{ tab.count }}
            </span>
          </button>
        </div>

        <!-- Bilah Filter -->
        <div class="print:hidden grid grid-cols-1 sm:grid-cols-[1fr_auto] md:grid-cols-12 gap-3 items-center bg-civic-card p-4 sm:p-5 rounded-xl border border-civic-line mb-8 relative z-50">
          <div class="sm:col-span-2 md:col-span-5 lg:col-span-6 min-w-0 relative">
            <label for="opd-wilayah-search" class="sr-only">Cari nama OPD, kecamatan, kelurahan, desa, atau domain</label>
            <input
              id="opd-wilayah-search"
              ref="searchInputRef"
              v-model="searchQuery"
              type="text"
              placeholder="Contoh: Bappeda, Sinjai Utara, desa.id"
              class="w-full h-11 pl-9 pr-11 border border-civic-outline rounded-lg focus:outline-none focus:border-civic-accent focus:ring-2 focus:ring-civic-accent focus:ring-offset-1 focus:ring-offset-civic-card transition-colors text-base sm:text-sm bg-civic-card text-civic-ink placeholder:text-civic-muted"
            />
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-civic-muted" aria-hidden="true">
              <AppIcon name="magnifying-glass" class="text-xs" />
            </div>
            <button
              v-if="searchQuery"
              type="button"
              @click="clearSearch"
              aria-label="Hapus teks pencarian"
              title="Hapus teks pencarian"
              class="absolute inset-y-0 right-0 min-w-11 flex items-center justify-center text-civic-muted hover:text-civic-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent rounded-r-lg transition-colors"
            >
              <AppIcon name="xmark" class="text-sm" />
            </button>
          </div>

          <div class="md:col-span-4 min-w-0 relative z-40">
            <CustomSelect
              v-model="selectedDistrict"
              :options="districtOptions"
              labelKey="label"
              valueKey="value"
              :placeholder="isDistrictFilterEnabled ? 'Semua Kecamatan' : 'Khusus Kelurahan & Desa'"
              aria-label="Filter berdasarkan kecamatan"
              :disabled="!isDistrictFilterEnabled"
              :searchable="false"
            />
          </div>

          <div class="md:col-span-3 lg:col-span-2">
            <button
              type="button"
              :disabled="!canReset"
              @click="resetFilters()"
              class="w-full h-11 px-4 bg-civic-surface enabled:hover:bg-civic-variant active:bg-civic-line disabled:opacity-45 disabled:cursor-not-allowed text-civic-ink rounded-lg transition-colors flex items-center justify-center gap-2 font-semibold text-sm whitespace-nowrap border border-civic-line focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-1 focus-visible:ring-offset-civic-card"
            >
              <span>Reset Filter</span>
            </button>
          </div>
        </div>

        <!-- Header Hasil -->
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-2 pb-3 mb-5 border-b-2 border-civic-accent relative z-10">
          <h2 ref="resultsHeadingRef" tabindex="-1" class="scroll-mt-[calc(4rem+1rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1rem+env(safe-area-inset-top))] font-display text-2xl sm:text-3xl font-bold text-civic-ink tracking-[-0.015em] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-paper">
            Daftar OPD &amp; Wilayah
          </h2>
          <p class="text-xs text-civic-muted tabular-nums" role="status" aria-live="polite">
            Menampilkan <span class="font-semibold text-civic-ink">{{ filteredInstitutions.length }}</span> dari <span class="font-semibold text-civic-ink">{{ totalCount }}</span>
          </p>
        </div>

        <!-- Daftar Unit -->
        <div class="bg-civic-card rounded-xl border border-civic-line overflow-hidden relative z-10">
          <template v-if="filteredInstitutions.length > 0">
            <!-- Tabel Desktop -->
            <div
              tabindex="0"
              role="region"
              aria-label="Area gulir daftar OPD dan wilayah"
              class="hidden lg:block overflow-x-auto w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
            >
              <table aria-label="Daftar OPD dan wilayah Kabupaten Sinjai" class="w-full bg-transparent table-fixed">
                <thead>
                  <tr class="bg-civic-surface border-b-2 border-civic-accent/80 text-left">
                    <th scope="col" class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-12 xl:w-14 text-center">No</th>
                    <th scope="col" class="py-3.5 px-4 xl:px-5 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase">Nama</th>
                    <th scope="col" class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-28 xl:w-32">Kategori</th>
                    <th v-if="isDistrictFilterEnabled" scope="col" class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-48 xl:w-56 3xl:w-64">Kecamatan</th>
                    <th scope="col" class="py-3.5 px-3 xl:px-5 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-[272px] xl:w-72 2xl:w-80 3xl:w-96">Website Resmi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-civic-line">
                  <tr
                    v-for="(item, index) in filteredInstitutions"
                    :key="`${item.type}-${item.name}-${item.parentRegion || ''}`"
                    class="transition-colors hover:bg-civic-paper break-inside-avoid"
                  >
                    <td class="py-3.5 px-3 xl:px-4 text-center align-middle font-mono font-medium text-xs text-civic-muted tabular-nums">
                      {{ String(index + 1).padStart(2, '0') }}
                    </td>
                    <td class="py-3.5 px-4 xl:px-5 align-middle">
                      <span class="block text-sm lg:text-[15px] font-semibold text-civic-ink leading-snug">
                        {{ item.name }}
                      </span>
                    </td>
                    <td class="py-3.5 px-3 xl:px-4 align-middle">
                      <span
                        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap border"
                        :class="typeBadgeClass(item.type)"
                      >
                        {{ typeLabel(item.type) }}
                      </span>
                    </td>
                    <td v-if="isDistrictFilterEnabled" class="py-3.5 px-3 xl:px-4 align-middle">
                      <span v-if="item.parentRegion" class="block text-xs font-medium text-civic-muted leading-snug">
                        {{ item.parentRegion }}
                      </span>
                      <span v-else class="block text-xs font-medium text-civic-muted leading-snug">
                        <span aria-hidden="true">—</span>
                        <span class="sr-only">Tidak ada</span>
                      </span>
                    </td>
                    <td class="py-3.5 px-3 xl:px-5 align-middle">
                      <a
                        v-if="item.website"
                        :href="item.website"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="group inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-9 max-w-full text-xs font-mono font-medium text-civic-accent hover:text-civic-accent-hover hover:underline underline-offset-4 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-1"
                      >
                        <span class="truncate">{{ formatDomain(item.website) }}</span>
                        <span class="sr-only"> — buka website resmi {{ item.name }} (buka di tab baru)</span>
                        <AppIcon name="arrow-up-right-from-square" class="text-[10px] shrink-0 text-civic-accent/75 group-hover:text-civic-accent-hover" />
                      </a>
                      <span
                        v-else
                        class="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-medium bg-civic-surface text-civic-muted border border-civic-line"
                      >
                        Belum tersedia
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Kartu Mobile & Tablet -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-px bg-civic-line">
              <div
                v-for="item in filteredInstitutions"
                :key="`mob-${item.type}-${item.name}-${item.parentRegion || ''}`"
                class="bg-civic-card p-4 sm:p-5 flex flex-col justify-between gap-3 break-inside-avoid"
              >
                <div class="space-y-2">
                  <div class="flex items-start justify-between gap-2">
                    <h3 class="text-sm sm:text-base font-semibold text-civic-ink leading-snug">
                      {{ item.name }}
                    </h3>
                    <span
                      class="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap border"
                      :class="typeBadgeClass(item.type)"
                    >
                      {{ typeLabel(item.type) }}
                    </span>
                  </div>
                  <p v-if="item.parentRegion" class="text-xs font-medium text-civic-muted">
                    {{ item.parentRegion }}
                  </p>
                </div>

                <div class="pt-3 border-t border-civic-line flex items-center justify-between gap-2">
                  <a
                    v-if="item.website"
                    :href="item.website"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-full inline-flex items-center justify-between gap-2 min-h-11 px-3.5 rounded-lg bg-civic-surface-low hover:bg-civic-variant active:bg-civic-variant border border-civic-line text-civic-accent text-xs font-mono font-semibold transition-colors print:min-h-0 print:p-0 print:border-0 print:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-1"
                  >
                    <span class="truncate">{{ formatDomain(item.website) }}</span>
                    <span class="sr-only"> — buka website resmi {{ item.name }} (buka di tab baru)</span>
                    <AppIcon name="arrow-up-right-from-square" class="text-[11px] shrink-0" />
                  </a>
                  <span
                    v-else
                    class="inline-flex items-center min-h-9 px-3 rounded-md text-xs font-medium bg-civic-surface text-civic-muted border border-civic-line"
                  >
                    Belum tersedia
                  </span>
                </div>
              </div>

              <!-- Pengisi dekoratif slot ganjil di tablet (2 kolom) -->
              <div
                v-if="filteredInstitutions.length % 2 === 1"
                aria-hidden="true"
                class="hidden md:block lg:hidden relative bg-civic-surface overflow-hidden print:hidden"
              >
                <UiHeritageVector :name="fillerVectorName" class="absolute inset-0 w-full h-full block" />
              </div>
            </div>
          </template>

          <!-- Kondisi Kosong -->
          <div v-else class="px-6 py-14 text-center">
            <p class="text-base font-semibold text-civic-ink">Tidak ada hasil yang cocok</p>
            <p class="mt-1 text-sm text-civic-muted">
              Ubah kata kunci, pilih kategori lain, atau reset filter.
            </p>
            <button
              type="button"
              @click="resetFilters(true)"
              class="mt-5 inline-flex items-center justify-center min-h-11 px-5 bg-civic-emerald hover:bg-civic-band text-white rounded-lg text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
            >
              Reset Filter
            </button>
          </div>
        </div>

        <p class="mt-5 text-xs text-civic-muted leading-relaxed">
          Data per 28 Desember 2026. Label &ldquo;Belum tersedia&rdquo; menandakan website resmi belum aktif.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from "vue";
import { institutions, type InstitutionType } from "~/data/opd-wilayah";

type TabValue = "semua" | InstitutionType;

const VALID_TABS: TabValue[] = ["semua", "opd", "kecamatan", "kelurahan", "desa"];
const TYPE_ORDER: Record<InstitutionType, number> = {
  opd: 0,
  kecamatan: 1,
  kelurahan: 2,
  desa: 3,
};

const route = useRoute();
const router = useRouter();
const config = useRuntimeConfig();

// Inisialisasi default agar SSR/prerender dan hidrasi awal selalu cocok
const activeTab = ref<TabValue>("semua");
const selectedDistrict = ref<string>("");
const searchQuery = ref<string>("");
const searchInputRef = ref<HTMLInputElement | null>(null);
const resultsHeadingRef = ref<HTMLHeadingElement | null>(null);
const isReady = ref(false);

const totalCount = institutions.length;
const activeWebsiteCount = institutions.filter((item) => Boolean(item.website)).length;

const countByType = (type: InstitutionType) =>
  institutions.filter((item) => item.type === type).length;

const categoryTabs = computed<Array<{ value: TabValue; label: string; count: number }>>(() => [
  { value: "semua", label: "Semua", count: totalCount },
  { value: "opd", label: "OPD", count: countByType("opd") },
  { value: "kecamatan", label: "Kecamatan", count: countByType("kecamatan") },
  { value: "kelurahan", label: "Kelurahan", count: countByType("kelurahan") },
  { value: "desa", label: "Desa", count: countByType("desa") },
]);

const districtOptions = computed(() => {
  const unique = Array.from(
    new Set(
      institutions
        .map((item) => item.parentRegion)
        .filter((region): region is string => Boolean(region))
    )
  ).sort((a, b) => a.localeCompare(b, "id"));

  return [
    { label: "Semua Kecamatan", value: "" },
    ...unique.map((region) => ({ label: region, value: region })),
  ];
});

const isDistrictFilterEnabled = computed(
  () => activeTab.value === "semua" || activeTab.value === "kelurahan" || activeTab.value === "desa"
);

const fillerVectorName = computed<'karampuang' | 'tongke-tongke' | 'pulau-sembilan'>(() => {
  switch (activeTab.value) {
    case "kelurahan":
      return "tongke-tongke";
    case "desa":
      return "pulau-sembilan";
    default:
      return "karampuang";
  }
});

const canReset = computed(
  () => activeTab.value !== "semua" || selectedDistrict.value !== "" || searchQuery.value.trim() !== ""
);

const filteredInstitutions = computed(() => {
  const term = searchQuery.value.trim().toLowerCase();

  return institutions
    .filter((item) => {
      if (activeTab.value !== "semua" && item.type !== activeTab.value) {
        return false;
      }
      if (isDistrictFilterEnabled.value && selectedDistrict.value) {
        if (item.parentRegion !== selectedDistrict.value) {
          return false;
        }
      }
      if (term) {
        const haystack = [item.name, item.parentRegion || "", item.website || ""]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(term)) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => {
      const orderDiff = TYPE_ORDER[a.type] - TYPE_ORDER[b.type];
      if (orderDiff !== 0) return orderDiff;
      return a.name.localeCompare(b.name, "id");
    });
});

const syncQuery = () => {
  const nextQuery: Record<string, string> = {};
  if (activeTab.value !== "semua") nextQuery.tab = activeTab.value;
  if (isDistrictFilterEnabled.value && selectedDistrict.value) {
    nextQuery.kecamatan = selectedDistrict.value;
  }
  const q = searchQuery.value.trim();
  if (q) nextQuery.q = q;

  const sameTab = String(route.query.tab || "") === (nextQuery.tab || "");
  const sameDistrict = String(route.query.kecamatan || "") === (nextQuery.kecamatan || "");
  const sameQuery = String(route.query.q || "") === (nextQuery.q || "");
  if (sameTab && sameDistrict && sameQuery) return;

  router.replace({ query: nextQuery });
};

const applyQueryToState = () => {
  const rawTab = String(route.query.tab || "semua").toLowerCase() as TabValue;
  const nextTab: TabValue = VALID_TABS.includes(rawTab) ? rawTab : "semua";
  const allowDistrict = nextTab === "semua" || nextTab === "kelurahan" || nextTab === "desa";
  const rawDistrict = String(route.query.kecamatan || "");
  const nextDistrict =
    allowDistrict && rawDistrict && districtOptions.value.some((opt) => opt.value === rawDistrict)
      ? rawDistrict
      : "";
  const nextSearch = String(route.query.q || "");

  if (activeTab.value !== nextTab) activeTab.value = nextTab;
  if (selectedDistrict.value !== nextDistrict) selectedDistrict.value = nextDistrict;
  if (searchQuery.value.trim() !== nextSearch.trim()) searchQuery.value = nextSearch;
};

let searchTimer: ReturnType<typeof setTimeout> | null = null;
const cancelSearchTimer = () => {
  if (searchTimer) {
    clearTimeout(searchTimer);
    searchTimer = null;
  }
};

watch(searchQuery, () => {
  if (!isReady.value) return;
  cancelSearchTimer();
  searchTimer = setTimeout(() => {
    searchTimer = null;
    syncQuery();
  }, 200);
});

watch(selectedDistrict, () => {
  if (!isReady.value) return;
  syncQuery();
});

watch(
  () => route.query,
  () => {
    if (!isReady.value) return;
    cancelSearchTimer();
    applyQueryToState();
  }
);

onMounted(async () => {
  applyQueryToState();
  await nextTick();
  isReady.value = true;
});

onBeforeUnmount(() => {
  cancelSearchTimer();
});

const selectTab = (tab: TabValue) => {
  cancelSearchTimer();
  activeTab.value = tab;
  if (tab === "opd" || tab === "kecamatan") {
    selectedDistrict.value = "";
  }
  syncQuery();
};

const clearSearch = () => {
  cancelSearchTimer();
  searchQuery.value = "";
  syncQuery();
  searchInputRef.value?.focus();
};

const resetFilters = (focusResults = false) => {
  cancelSearchTimer();
  activeTab.value = "semua";
  selectedDistrict.value = "";
  searchQuery.value = "";
  syncQuery();
  if (focusResults) {
    nextTick(() => resultsHeadingRef.value?.focus());
  }
};

const typeLabel = (type: InstitutionType) => {
  switch (type) {
    case "opd":
      return "OPD";
    case "kecamatan":
      return "Kecamatan";
    case "kelurahan":
      return "Kelurahan";
    case "desa":
      return "Desa";
  }
};

const typeBadgeClass = (type: InstitutionType) => {
  switch (type) {
    case "opd":
      return "bg-civic-variant text-civic-accent border-civic-line";
    case "kecamatan":
      return "bg-civic-surface-low text-civic-gold border-civic-gold-accent/40";
    case "kelurahan":
      return "bg-civic-surface text-civic-ink border-civic-line";
    case "desa":
      return "bg-civic-paper text-civic-muted border-civic-line";
  }
};

const formatDomain = (url: string) => url.replace(/^https?:\/\//i, "").replace(/\/+$/, "");

// SEO & Metadata
const rawBaseUrl = (config.public.baseUrl as string) || "https://sinjaikab.go.id";
const baseUrl = rawBaseUrl.endsWith("/") ? rawBaseUrl.slice(0, -1) : rawBaseUrl;
const pageUrl = `${baseUrl}/opd-wilayah`;
const pageTitle = "OPD & Wilayah";
const pageDescription = `Daftar ${totalCount} OPD, kecamatan, kelurahan, dan desa di Kabupaten Sinjai beserta ${activeWebsiteCount} tautan website resmi aktif.`;

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: `${pageTitle} - Pemerintah Kabupaten Sinjai`,
  ogDescription: pageDescription,
  ogUrl: pageUrl,
  twitterTitle: `${pageTitle} - Pemerintah Kabupaten Sinjai`,
  twitterDescription: pageDescription,
});

useHead({
  link: [{ key: "canonical", rel: "canonical", href: pageUrl }],
  script: [
    {
      key: "opd-wilayah-jsonld",
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: pageTitle,
        description: pageDescription,
        url: pageUrl,
        inLanguage: "id-ID",
        isPartOf: { "@id": `${baseUrl}#website` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: totalCount,
          itemListElement: institutions.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.name,
            ...(item.website ? { url: item.website } : {}),
          })),
        },
      }).replace(/</g, "\\u003c"),
    },
  ],
});
</script>
