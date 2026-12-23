<template>
  <section
    aria-label="Pengantar Portal Resmi Pemkab Sinjai"
    class="bg-civic-paper border-b border-civic-line pt-24 sm:pt-28 md:pt-32 pb-10 md:pb-14"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <!-- Blok Utama Terpusat -->
      <div class="max-w-4xl mx-auto text-center">
        <h1
          class="font-display font-extrabold text-[clamp(2.25rem,5.4vw,4.25rem)] text-civic-ink leading-[1.03] tracking-[-0.035em] text-balance"
        >
          Pemerintah Kabupaten Sinjai
          <span class="block italic font-bold text-civic-emerald tracking-[-0.025em] mt-1.5">
            #samasamaki
          </span>
        </h1>

        <p class="text-base sm:text-lg text-civic-muted leading-relaxed mt-4 max-w-xl mx-auto">
          Akses layanan digital, dokumen publik PPID, dan kontak darurat.
        </p>

        <!-- Form Pencarian Dokumen Publik -->
        <form
          role="search"
          @submit.prevent="submitSearch"
          class="print:hidden max-w-2xl mx-auto mt-7 flex items-stretch gap-2 p-2 bg-white border-2 border-civic-ink/75 rounded-xl focus-within:ring-2 focus-within:ring-civic-emerald/30 focus-within:border-civic-emerald transition-colors"
        >
          <label for="hero-search" class="sr-only">
            Cari dokumen publik PPID
          </label>
          <div class="flex items-center pl-3 text-civic-ink shrink-0" aria-hidden="true">
            <AppIcon name="magnifying-glass" class="text-base" />
          </div>
          <input
            id="hero-search"
            v-model="searchQuery"
            type="search"
            placeholder="Contoh: APBD atau LHKPN"
            class="min-w-0 flex-1 bg-transparent px-1 py-2.5 text-base text-civic-ink placeholder:text-civic-muted focus:outline-none"
          />
          <button
            type="submit"
            class="shrink-0 whitespace-nowrap min-h-11 [@media(pointer:fine)]:min-h-11 px-6 sm:px-8 bg-civic-emerald hover:bg-civic-emerald-dark active:bg-emerald-950 text-white rounded-lg font-bold text-xs sm:text-sm uppercase tracking-[0.08em] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
          >
            Cari
          </button>
        </form>

        <!-- Tautan Cepat Terpusat -->
        <nav
          aria-label="Akses cepat"
          class="print:hidden mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold"
        >
          <NuxtLink
            to="/informasi"
            class="inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-9 px-3.5 rounded-full bg-white border border-civic-line hover:border-civic-emerald text-civic-ink hover:text-civic-emerald transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          >
            <AppIcon name="circle-info" class="text-xs text-civic-emerald shrink-0" />
            <span>Dokumen PPID</span>
          </NuxtLink>
          <NuxtLink
            to="#kontak-darurat"
            @click.prevent="scrollToSection('#kontak-darurat')"
            class="inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-9 px-3.5 rounded-full bg-white border border-civic-line hover:border-civic-crimson text-civic-ink hover:text-civic-crimson transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          >
            <AppIcon name="phone" class="text-[11px] text-civic-crimson shrink-0" />
            <span>Kontak Darurat</span>
          </NuxtLink>
          <a
            v-for="chip in quickLinks"
            :key="chip.label"
            :href="chip.href"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-9 px-3.5 rounded-full bg-white border border-civic-line hover:border-civic-emerald text-civic-ink hover:text-civic-emerald transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          >
            <AppIcon :name="chip.icon" class="text-xs text-civic-emerald shrink-0" />
            <span>{{ chip.label }}<span class="sr-only"> (buka di tab baru)</span></span>
          </a>
        </nav>
      </div>

      <!-- Panel Pimpinan Daerah, Statistik & Aksi -->
      <div class="max-w-6xl mx-auto mt-8 md:mt-10 bg-white border-2 border-civic-ink/15 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <!-- Kiri: Foto Resmi Bupati & Wakil Bupati -->
        <figure class="lg:col-span-6 flex flex-col justify-between bg-civic-ink-soft print:bg-white overflow-hidden">
          <div class="relative flex-1 flex items-end justify-center pt-5 sm:pt-6 px-1.5 sm:px-2 border-b-2 border-amber-400/75 print:border-b print:border-civic-line bg-[radial-gradient(ellipse_75%_65%_at_50%_30%,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.06)_45%,transparent_75%)] print:bg-none">
            <picture class="relative block w-full max-w-[540px] lg:max-w-none">
              <source
                type="image/webp"
                srcset="/bupati-wakil-sinjai-mobile.webp 720w, /bupati-wakil-sinjai.webp 1200w"
                sizes="(max-width: 1023px) 100vw, 576px"
              />
              <img
                src="/bupati-wakil-sinjai-mobile.webp"
                srcset="/bupati-wakil-sinjai-mobile.webp 720w, /bupati-wakil-sinjai.webp 1200w"
                sizes="(max-width: 1023px) 100vw, 576px"
                alt="Dra. Hj. Ratnawati Arif, M.Si. dan Andi Mahyanto Mazda, S.H., M.H., Bupati dan Wakil Bupati Kabupaten Sinjai"
                width="720"
                height="459"
                class="w-full h-auto object-contain object-bottom block scale-[1.03] origin-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)] print:scale-100 print:drop-shadow-none"
                loading="eager"
                fetchpriority="high"
                decoding="async"
              />
            </picture>
          </div>
          <figcaption class="bg-civic-ink print:bg-white print:border-t print:border-civic-line text-white print:text-civic-ink">
            <div class="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/15 print:divide-civic-line">
              <div class="px-2.5 sm:px-3 py-2 text-center">
                <p class="text-[11px] xl:text-xs font-bold tracking-[-0.01em] leading-snug whitespace-nowrap">
                  Dra. Hj. Ratnawati Arif, M.Si.
                </p>
                <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-amber-300 print:text-civic-emerald mt-0.5">
                  Bupati Sinjai
                </p>
              </div>
              <div class="px-2.5 sm:px-3 py-2 text-center">
                <p class="text-[11px] xl:text-xs font-bold tracking-[-0.01em] leading-snug whitespace-nowrap">
                  Andi Mahyanto Mazda, S.H., M.H.
                </p>
                <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-amber-300 print:text-civic-emerald mt-0.5">
                  Wakil Bupati Sinjai
                </p>
              </div>
            </div>
            <p class="border-t border-white/10 print:border-civic-line py-1 text-center text-[11px] italic font-normal text-stone-300 print:text-civic-muted tabular-nums">
              Periode 2025–2030
            </p>
          </figcaption>
        </figure>

        <!-- Kanan: 3 Statistik Nyata & 2 Tombol Aksi -->
        <div class="lg:col-span-6 p-4 sm:p-7 flex flex-col justify-center gap-5 sm:gap-6">
          <dl class="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 sm:gap-3.5">
            <div class="bg-civic-paper border border-civic-line rounded-lg px-3.5 min-[360px]:px-2.5 sm:px-4 py-3 min-[360px]:py-4 sm:py-5 flex flex-row min-[360px]:flex-col items-center min-[360px]:items-start justify-between gap-2.5">
              <AppIcon name="th-large" class="text-sm text-civic-emerald shrink-0" />
              <div class="flex flex-1 min-[360px]:flex-none flex-row-reverse min-[360px]:flex-col-reverse items-center min-[360px]:items-start justify-between gap-1">
                <dt class="text-[11px] font-semibold uppercase tracking-[0.06em] text-civic-muted leading-tight">
                  Layanan Digital
                </dt>
                <dd class="font-extrabold text-3xl sm:text-4xl xl:text-[2.75rem] text-civic-ink tabular-nums leading-none tracking-[-0.03em]">
                  {{ serviceCount }}
                </dd>
              </div>
            </div>
            <div class="bg-civic-paper border border-civic-line rounded-lg px-3.5 min-[360px]:px-2.5 sm:px-4 py-3 min-[360px]:py-4 sm:py-5 flex flex-row min-[360px]:flex-col items-center min-[360px]:items-start justify-between gap-2.5">
              <AppIcon name="list-ul" class="text-sm text-civic-gold shrink-0" />
              <div class="flex flex-1 min-[360px]:flex-none flex-row-reverse min-[360px]:flex-col-reverse items-center min-[360px]:items-start justify-between gap-1">
                <dt class="text-[11px] font-semibold uppercase tracking-[0.06em] text-civic-muted leading-tight">
                  Dokumen PPID
                </dt>
                <dd class="font-extrabold text-3xl sm:text-4xl xl:text-[2.75rem] text-civic-ink tabular-nums leading-none tracking-[-0.03em]">
                  {{ docCount }}
                </dd>
              </div>
            </div>
            <div class="bg-civic-paper border border-civic-line rounded-lg px-3.5 min-[360px]:px-2.5 sm:px-4 py-3 min-[360px]:py-4 sm:py-5 flex flex-row min-[360px]:flex-col items-center min-[360px]:items-start justify-between gap-2.5">
              <AppIcon name="triangle-exclamation" class="text-sm text-civic-crimson shrink-0" />
              <div class="flex flex-1 min-[360px]:flex-none flex-row-reverse min-[360px]:flex-col-reverse items-center min-[360px]:items-start justify-between gap-1">
                <dt class="text-[11px] font-semibold uppercase tracking-[0.06em] text-civic-muted leading-tight">
                  Kanal Darurat
                </dt>
                <dd class="font-extrabold text-3xl sm:text-4xl xl:text-[2.75rem] text-civic-crimson tabular-nums leading-none tracking-[-0.03em]">
                  5
                </dd>
              </div>
            </div>
          </dl>

          <div class="print:hidden pt-5 border-t border-civic-line grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
            <NuxtLink
              to="#layanan"
              @click.prevent="scrollToSection('#layanan')"
              class="inline-flex items-center justify-center gap-2 min-h-12 px-5 bg-civic-emerald hover:bg-civic-emerald-dark active:bg-emerald-950 text-white rounded-lg font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
            >
              <span>Lihat Layanan Digital</span>
              <AppIcon name="arrow-right" class="text-xs shrink-0" />
            </NuxtLink>

            <NuxtLink
              to="#kontak-darurat"
              @click.prevent="scrollToSection('#kontak-darurat')"
              class="inline-flex items-center justify-center gap-2 min-h-12 px-5 bg-white hover:bg-civic-surface active:bg-civic-surface text-civic-ink border border-civic-line hover:border-civic-emerald rounded-lg font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
            >
              <AppIcon name="phone" class="text-xs text-civic-crimson shrink-0" />
              <span>Kontak Darurat 24 Jam</span>
            </NuxtLink>
          </div>
        </div>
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

const quickLinks = [
  { label: "SP4N LAPOR", icon: "bullhorn", href: "https://www.lapor.go.id/instansi/pemerintah-kabupaten-sinjai" },
  { label: "Satu Data", icon: "database", href: "https://satudata.sinjaikab.go.id/" },
];

const submitSearch = () => {
  const query = searchQuery.value.trim();
  if (query) {
    navigateTo({ path: "/informasi", query: { search: query } });
    return;
  }
  navigateTo("/informasi");
};
</script>
