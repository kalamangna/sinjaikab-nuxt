<template>
  <section
    aria-label="Pengantar Portal Resmi Pemkab Sinjai"
    class="bg-civic-surface-low print:bg-white border-b border-civic-line pt-[calc(4rem+2rem+env(safe-area-inset-top))] md:pt-[calc(6.5rem+3rem+env(safe-area-inset-top))] pb-8 md:pb-10 print:pt-6 print:pb-6"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
      <!-- Grid Utama Hero: Pesan, Pencarian & 4 Layanan Esensial (Kiri) + Foto Pimpinan Resmi (Kanan) -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 2xl:gap-14 items-stretch">
        <div class="lg:col-span-6 flex flex-col justify-center gap-4 sm:gap-5">
          <h1
            class="font-display font-bold text-[clamp(2.4rem,4.9vw,4.25rem)] text-civic-ink leading-[1.02] tracking-[-0.025em] text-balance"
          >
            Sinjai Maju, Sejahtera, Mandiri dan Berkeadilan
          </h1>

          <div aria-hidden="true" class="w-14 h-[3px] bg-civic-gold-accent print:bg-civic-emerald"></div>

          <p class="text-sm sm:text-base text-civic-muted leading-relaxed max-w-[52ch] text-pretty">
            Layanan publik, dokumen PPID, berita daerah, dan kontak darurat Pemerintah Kabupaten Sinjai.
          </p>

          <!-- Form Pencarian Dokumen Publik -->
          <form
            role="search"
            action="/informasi"
            method="get"
            @submit.prevent="submitSearch"
            class="print:hidden flex items-stretch gap-2 p-1.5 sm:p-2 bg-civic-card border-[1.5px] border-civic-accent/80 rounded-lg has-[input:focus-visible]:border-civic-accent has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-civic-accent has-[input:focus-visible]:ring-offset-2 has-[input:focus-visible]:ring-offset-civic-surface-low transition-colors w-full"
          >
            <label for="hero-search" class="sr-only">
              Cari dokumen publik PPID
            </label>
            <div class="flex items-center pl-2 sm:pl-3 text-civic-accent shrink-0" aria-hidden="true">
              <AppIcon name="magnifying-glass" class="text-sm sm:text-base" />
            </div>
            <input
              id="hero-search"
              ref="searchInputRef"
              v-model="searchQuery"
              name="search"
              type="text"
              placeholder="Cari: APBD, LHKPN"
              class="min-w-0 flex-1 bg-transparent px-1 py-2 text-base text-civic-ink placeholder:text-civic-muted focus:outline-none"
            />
            <button
              v-if="searchQuery"
              type="button"
              @click="clearSearch"
              aria-label="Hapus teks pencarian"
              title="Hapus teks pencarian"
              class="shrink-0 min-w-11 flex items-center justify-center rounded-md text-civic-muted hover:text-civic-ink hover:bg-civic-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent transition-colors cursor-pointer"
            >
              <AppIcon name="xmark" class="text-sm" />
            </button>
            <button
              type="submit"
              :disabled="isSubmitting"
              class="shrink-0 whitespace-nowrap min-h-11 px-3.5 min-[360px]:px-4 sm:px-5 lg:px-6 bg-civic-emerald hover:bg-civic-band active:bg-civic-forest disabled:opacity-75 disabled:cursor-wait text-white rounded-md font-semibold text-xs sm:text-sm uppercase tracking-[0.06em] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-card"
            >
              Cari
            </button>
          </form>

          <!-- Grid 2x2 Kartu Layanan Esensial (Hairline selaras Services.vue; 4 kolom di tablet) -->
          <div class="print:hidden grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 auto-rows-fr gap-px bg-civic-line border border-civic-line rounded-xl overflow-hidden items-stretch">
            <NuxtLink
              to="/informasi"
              class="group h-full flex flex-col lg:flex-row items-start justify-center lg:justify-start lg:items-center gap-2 lg:gap-3 px-4 py-3.5 bg-civic-card hover:bg-civic-paper active:bg-civic-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
            >
              <AppIcon name="circle-info" class="text-lg text-civic-accent shrink-0" />
              <div class="min-w-0">
                <h2 class="font-sans font-semibold text-sm text-civic-ink group-hover:text-civic-accent leading-snug">
                  Dokumen PPID
                </h2>
                <p v-if="docCount > 0" class="text-xs text-civic-muted mt-0.5 leading-snug">
                  <span class="font-mono tabular-nums font-medium text-civic-ink">{{ docCount }}</span> dokumen resmi
                </p>
              </div>
            </NuxtLink>

            <NuxtLink
              to="/opd-wilayah"
              class="group h-full flex flex-col lg:flex-row items-start justify-center lg:justify-start lg:items-center gap-2 lg:gap-3 px-4 py-3.5 bg-civic-card hover:bg-civic-paper active:bg-civic-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
            >
              <AppIcon name="building-columns" class="text-lg text-civic-accent shrink-0" />
              <div class="min-w-0">
                <h2 class="font-sans font-semibold text-sm text-civic-ink group-hover:text-civic-accent leading-snug">
                  OPD &amp; Wilayah
                </h2>
                <p class="text-xs text-civic-muted mt-0.5 leading-snug">
                  <span class="font-mono tabular-nums font-medium text-civic-ink">{{ activeWebsiteCount }}</span> website resmi
                </p>
              </div>
            </NuxtLink>

            <a
              href="https://lapor.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="group h-full flex flex-col lg:flex-row items-start justify-center lg:justify-start lg:items-center gap-2 lg:gap-3 px-4 py-3.5 bg-civic-card hover:bg-civic-paper active:bg-civic-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
            >
              <AppIcon name="bullhorn" class="text-lg text-civic-accent shrink-0" />
              <h2 class="font-sans font-semibold text-sm text-civic-ink group-hover:text-civic-accent leading-snug min-w-0">
                SP4N LAPOR<span class="sr-only"> (buka di tab baru)</span>
              </h2>
            </a>

            <a
              href="https://mpp-online.sinjaikab.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="group h-full flex flex-col lg:flex-row items-start justify-center lg:justify-start lg:items-center gap-2 lg:gap-3 px-4 py-3.5 bg-civic-card hover:bg-civic-paper active:bg-civic-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
            >
              <AppIcon name="id-card-clip" class="text-lg text-civic-accent shrink-0" />
              <h2 class="font-sans font-semibold text-sm text-civic-ink group-hover:text-civic-accent leading-snug min-w-0">
                MPP Online<span class="sr-only"> (buka di tab baru)</span>
              </h2>
            </a>
          </div>
        </div>

        <!-- Kanan: Foto Resmi Bupati & Wakil Bupati -->
        <figure class="lg:col-span-6 flex flex-col justify-between bg-civic-ink-soft print:bg-white rounded-xl border border-civic-line overflow-hidden">
          <div class="relative flex-1 flex items-end justify-center pt-4 px-2 sm:px-4 border-b-2 border-civic-gold-accent print:border-b print:border-civic-line bg-[radial-gradient(ellipse_70%_55%_at_50%_26%,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.02)_50%,transparent_75%)] print:bg-none">
            <picture class="relative block w-full max-w-[520px] 2xl:max-w-[580px] 3xl:max-w-[660px]">
              <source
                type="image/webp"
                srcset="/bupati-wakil-sinjai-mobile.webp 720w, /bupati-wakil-sinjai.webp 1200w"
                sizes="(max-width: 639px) 100vw, (min-width: 1920px) 660px, (min-width: 1536px) 580px, 520px"
              />
              <img
                src="/bupati-wakil-sinjai-mobile.webp"
                srcset="/bupati-wakil-sinjai-mobile.webp 720w, /bupati-wakil-sinjai.webp 1200w"
                sizes="(max-width: 639px) 100vw, (min-width: 1920px) 660px, (min-width: 1536px) 580px, 520px"
                alt="Dra. Hj. Ratnawati Arif, M.Si. dan Andi Mahyanto Mazda, S.H., M.H., Bupati dan Wakil Bupati Kabupaten Sinjai"
                width="720"
                height="459"
                class="w-full h-auto object-contain object-bottom block drop-shadow-[0_4px_12px_rgba(0,0,0,0.22)] print:drop-shadow-none"
                loading="eager"
                fetchpriority="high"
                decoding="async"
              />
            </picture>
          </div>
          <figcaption class="bg-civic-ink-soft print:bg-white print:border-t print:border-civic-line text-civic-on-dark print:text-civic-ink px-2 sm:px-4 py-3">
            <!-- Lebar dan offset selaras pusat wajah pada foto (27.9% dan 74.1%) -->
            <div class="w-full max-w-[520px] 2xl:max-w-[580px] 3xl:max-w-[660px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-2 sm:pl-[4.8%] sm:pr-[2.8%] text-center">
              <div>
                <p class="text-[13px] lg:text-xs font-bold tracking-[-0.01em] leading-snug text-balance xl:whitespace-nowrap">
                  Dra. Hj. Ratnawati Arif, M.Si.
                </p>
                <p class="text-[11px] font-semibold uppercase tracking-[0.06em] text-civic-gold-accent print:text-civic-emerald mt-0.5">
                  Bupati Sinjai
                </p>
              </div>
              <div>
                <p class="text-[13px] lg:text-xs font-bold tracking-[-0.01em] leading-snug text-balance xl:whitespace-nowrap">
                  Andi Mahyanto Mazda, S.H., M.H.
                </p>
                <p class="text-[11px] font-semibold uppercase tracking-[0.06em] text-civic-gold-accent print:text-civic-emerald mt-0.5">
                  Wakil Bupati Sinjai
                </p>
              </div>
            </div>
            <p class="mt-2 text-center font-mono font-medium text-[11px] text-civic-on-dark/80 print:text-civic-muted tabular-nums">
              Periode 2025–2030
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { institutions } from "~/data/opd-wilayah";

defineProps<{
  serviceCount: number;
  docCount: number;
}>();

const activeWebsiteCount = institutions.filter((item) => Boolean(item.website)).length;
const searchQuery = ref("");
const searchInputRef = ref<HTMLInputElement | null>(null);
const isSubmitting = ref(false);

const clearSearch = () => {
  searchQuery.value = "";
  searchInputRef.value?.focus();
};

const submitSearch = async () => {
  if (isSubmitting.value) return;
  isSubmitting.value = true;
  try {
    const query = searchQuery.value.trim();
    if (query) {
      await navigateTo({ path: "/informasi", query: { search: query } });
      return;
    }
    await navigateTo("/informasi");
  } finally {
    isSubmitting.value = false;
  }
};
</script>
