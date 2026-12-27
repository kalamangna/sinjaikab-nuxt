<template>
  <section
    aria-label="Pengantar Portal Resmi Pemkab Sinjai"
    class="bg-civic-surface-low print:bg-white border-b border-civic-line pt-[calc(4rem+1.25rem+env(safe-area-inset-top))] md:pt-[calc(6.5rem+1.75rem+env(safe-area-inset-top))] pb-8 md:pb-10 print:pt-6 print:pb-6"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl flex flex-col gap-6 md:gap-8">
      <!-- Grid Utama Hero: Pesan & Pencarian (Kiri) + Foto Pimpinan Resmi (Kanan) -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center">
        <div class="md:col-span-6 flex flex-col gap-4 sm:gap-5 lg:gap-6">
          <h1
            class="font-display font-bold text-[clamp(2.25rem,4.6vw,3.75rem)] text-civic-ink leading-[1.06] tracking-[-0.02em] text-balance"
          >
            Sinjai Maju, Sejahtera, Mandiri dan Berkeadilan
          </h1>

          <p class="text-sm sm:text-base text-civic-muted leading-relaxed max-w-[52ch] text-pretty">
            Layanan publik, dokumen PPID, berita daerah, dan kontak darurat Pemerintah Kabupaten Sinjai.
          </p>

          <!-- Form Pencarian Dokumen Publik -->
          <form
            role="search"
            action="/informasi"
            method="get"
            @submit.prevent="submitSearch"
            class="print:hidden flex items-stretch gap-2 p-1.5 sm:p-2 bg-white border border-civic-outline rounded-lg has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-civic-gold-accent focus-within:border-civic-emerald transition-colors max-w-xl"
          >
            <label for="hero-search" class="sr-only">
              Cari dokumen publik PPID
            </label>
            <div class="flex items-center pl-2 sm:pl-3 text-civic-muted shrink-0" aria-hidden="true">
              <AppIcon name="magnifying-glass" class="text-sm sm:text-base" />
            </div>
            <input
              id="hero-search"
              v-model="searchQuery"
              name="search"
              type="search"
              placeholder="Cari: APBD, LHKPN"
              class="min-w-0 flex-1 bg-transparent px-1 py-2 text-base text-civic-ink placeholder:text-civic-muted focus:outline-none"
            />
            <button
              type="submit"
              :disabled="isSubmitting"
              class="shrink-0 whitespace-nowrap min-h-11 px-3.5 min-[360px]:px-4 sm:px-7 bg-civic-emerald hover:bg-civic-forest active:bg-civic-forest disabled:opacity-75 disabled:cursor-wait text-white rounded-md font-semibold text-xs sm:text-sm uppercase tracking-[0.06em] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2"
            >
              Cari
            </button>
          </form>
        </div>

        <!-- Kanan: Foto Resmi Bupati & Wakil Bupati -->
        <figure class="md:col-span-6 flex flex-col justify-between bg-civic-ink-soft print:bg-white rounded-xl border border-civic-line overflow-hidden">
          <div class="relative flex-1 flex items-end justify-center pt-4 px-2 sm:px-4 border-b-2 border-civic-gold-accent/80 print:border-b print:border-civic-line bg-[radial-gradient(ellipse_70%_55%_at_50%_26%,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.02)_50%,transparent_75%)] print:bg-none">
            <picture class="relative block w-full max-w-[520px]">
              <source
                type="image/webp"
                srcset="/bupati-wakil-sinjai-mobile.webp 720w, /bupati-wakil-sinjai.webp 1200w"
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 520px"
              />
              <img
                src="/bupati-wakil-sinjai-mobile.webp"
                srcset="/bupati-wakil-sinjai-mobile.webp 720w, /bupati-wakil-sinjai.webp 1200w"
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 520px"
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
          <figcaption class="bg-civic-ink-soft print:bg-white print:border-t print:border-civic-line text-civic-on-dark print:text-civic-ink px-4 py-3">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-4 text-center">
              <div>
                <p class="text-[13px] md:text-xs font-bold tracking-[-0.01em] leading-snug text-balance xl:whitespace-nowrap">
                  Dra. Hj. Ratnawati Arif, M.Si.
                </p>
                <p class="text-[11px] font-semibold uppercase tracking-[0.06em] text-civic-gold-accent print:text-civic-emerald mt-0.5">
                  Bupati Sinjai
                </p>
              </div>
              <div>
                <p class="text-[13px] md:text-xs font-bold tracking-[-0.01em] leading-snug text-balance xl:whitespace-nowrap">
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

      <!-- Bar 4 Kartu Layanan Esensial (Gateway Desktop 4-col / Tablet & Mobile 2x2) -->
      <div class="print:hidden grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-3 sm:gap-4 items-stretch">
        <NuxtLink
          to="/informasi"
          class="group h-full flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5 px-3.5 py-3.5 sm:px-4 sm:py-4 rounded-xl bg-white border border-civic-line hover:border-civic-emerald active:bg-civic-surface active:border-civic-emerald transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent"
        >
          <AppIcon name="circle-info" class="text-lg text-civic-emerald shrink-0" />
          <div class="min-w-0">
            <h2 class="font-sans font-semibold text-sm text-civic-ink group-hover:text-civic-emerald leading-snug">
              Dokumen PPID
            </h2>
            <p class="text-xs text-civic-muted mt-0.5 leading-snug">
              <template v-if="docCount > 0">
                <span class="font-mono tabular-nums font-medium text-civic-ink">{{ docCount }}</span> dokumen resmi
              </template>
              <template v-else>
                Arsip resmi daerah
              </template>
            </p>
          </div>
        </NuxtLink>

        <a
          href="https://lapor.go.id/"
          target="_blank"
          rel="noopener noreferrer"
          class="group h-full flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5 px-3.5 py-3.5 sm:px-4 sm:py-4 rounded-xl bg-white border border-civic-line hover:border-civic-emerald active:bg-civic-surface active:border-civic-emerald transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent"
        >
          <AppIcon name="bullhorn" class="text-lg text-civic-emerald shrink-0" />
          <div class="min-w-0">
            <h2 class="font-sans font-semibold text-sm text-civic-ink group-hover:text-civic-emerald leading-snug">
              SP4N LAPOR<span class="sr-only"> (buka di tab baru)</span>
            </h2>
            <p class="text-xs text-civic-muted mt-0.5 leading-snug">
              Pengaduan publik
            </p>
          </div>
        </a>

        <a
          href="https://satudata.sinjaikab.go.id/"
          target="_blank"
          rel="noopener noreferrer"
          class="group h-full flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5 px-3.5 py-3.5 sm:px-4 sm:py-4 rounded-xl bg-white border border-civic-line hover:border-civic-emerald active:bg-civic-surface active:border-civic-emerald transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent"
        >
          <AppIcon name="database" class="text-lg text-civic-emerald shrink-0" />
          <div class="min-w-0">
            <h2 class="font-sans font-semibold text-sm text-civic-ink group-hover:text-civic-emerald leading-snug">
              Satu Data Sinjai<span class="sr-only"> (buka di tab baru)</span>
            </h2>
            <p class="text-xs text-civic-muted mt-0.5 leading-snug">
              Data terbuka daerah
            </p>
          </div>
        </a>

        <NuxtLink
          to="#kontak-darurat"
          @click.prevent="scrollToSection('#kontak-darurat')"
          class="group h-full flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3.5 px-3.5 py-3.5 sm:px-4 sm:py-4 rounded-xl bg-white border border-civic-line hover:border-civic-crimson active:bg-civic-surface active:border-civic-crimson transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson"
        >
          <AppIcon name="triangle-exclamation" class="text-lg text-civic-crimson shrink-0" />
          <div class="min-w-0">
            <h2 class="font-sans font-semibold text-sm text-civic-ink group-hover:text-civic-crimson leading-snug">
              Kontak Darurat
            </h2>
            <p class="text-xs text-civic-muted mt-0.5 leading-snug">
              <span class="font-mono tabular-nums text-civic-crimson font-medium">110 / 119 / 123</span>
            </p>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";

defineProps<{
  serviceCount: number;
  docCount: number;
}>();

const { scrollToSection } = useScrollTo();
const searchQuery = ref("");
const isSubmitting = ref(false);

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
