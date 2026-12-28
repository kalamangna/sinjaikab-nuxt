<template>
  <header
    class="print:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-civic-line pt-[env(safe-area-inset-top)]"
    @keydown.escape="closeMobileMenu(true)"
  >
    <!-- Utility Bar Institusional (Desktop) -->
    <div class="hidden md:block bg-civic-emerald text-white border-b border-civic-forest">
      <div class="container mx-auto pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl h-8 flex items-center justify-between gap-4 text-[11px]">
        <div class="flex items-center gap-3 min-w-0">
          <span class="font-mono font-semibold text-civic-gold-bright tracking-[0.04em] whitespace-nowrap">
            #samasamaki
          </span>
          <span class="text-white/90 truncate">
            Kabupaten Sinjai, Sulawesi Selatan
          </span>
        </div>
        <div class="flex items-center gap-2 shrink-0 font-semibold">
          <a
            href="https://ppidkab.sinjaikab.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center min-h-8 px-1.5 text-white hover:text-civic-gold-bright transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright"
          >
            PPID<span class="sr-only"> (buka di tab baru)</span>
          </a>
          <span aria-hidden="true" class="text-white/30 select-none">|</span>
          <a
            href="https://satudata.sinjaikab.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center min-h-8 px-1.5 text-white hover:text-civic-gold-bright transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright"
          >
            Satu Data<span class="sr-only"> (buka di tab baru)</span>
          </a>
        </div>
      </div>
    </div>

    <nav
      aria-label="Navigasi utama"
      class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl h-16 md:h-[72px] flex items-center justify-between gap-2 min-[360px]:gap-3 sm:gap-4"
    >
      <!-- Identitas Resmi -->
      <NuxtLink
        to="/"
        @click.prevent="onNavClick('/')"
        class="inline-flex items-center min-h-11 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
      >
        <UiBrandMark />
      </NuxtLink>

      <!-- Navigasi Desktop (mulai lg agar tablet 768px tetap lega) -->
      <div class="hidden lg:flex items-center gap-4 xl:gap-7">
        <NuxtLink
          to="/"
          @click.prevent="onNavClick('/')"
          :aria-current="isHomeActive ? 'page' : undefined"
          class="relative py-2 text-[13px] xl:text-sm font-semibold whitespace-nowrap transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
          :class="isHomeActive ? 'text-civic-emerald' : 'text-civic-ink/80 hover:text-civic-emerald'"
        >
          Beranda
          <span
            v-if="isHomeActive"
            aria-hidden="true"
            class="absolute inset-x-0 -bottom-[1px] h-[3px] bg-civic-gold-accent"
          ></span>
        </NuxtLink>
        <NuxtLink
          to="/informasi"
          :aria-current="isInfoPage ? 'page' : undefined"
          class="relative py-2 text-[13px] xl:text-sm font-semibold whitespace-nowrap transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
          :class="isInfoPage ? 'text-civic-emerald' : 'text-civic-ink/80 hover:text-civic-emerald'"
        >
          Informasi Publik
          <span
            v-if="isInfoPage"
            aria-hidden="true"
            class="absolute inset-x-0 -bottom-[1px] h-[3px] bg-civic-gold-accent"
          ></span>
        </NuxtLink>
        <NuxtLink
          to="/instansi"
          :aria-current="isInstansiPage ? 'page' : undefined"
          class="relative py-2 text-[13px] xl:text-sm font-semibold whitespace-nowrap transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
          :class="isInstansiPage ? 'text-civic-emerald' : 'text-civic-ink/80 hover:text-civic-emerald'"
        >
          Instansi
          <span
            v-if="isInstansiPage"
            aria-hidden="true"
            class="absolute inset-x-0 -bottom-[1px] h-[3px] bg-civic-gold-accent"
          ></span>
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#data-investasi' : '/#data-investasi'"
          @click.prevent="onNavClick('#data-investasi')"
          :aria-current="isSectionActive('data-investasi') ? 'location' : undefined"
          class="relative py-2 text-[13px] xl:text-sm font-semibold whitespace-nowrap transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
          :class="isSectionActive('data-investasi') ? 'text-civic-emerald' : 'text-civic-ink/80 hover:text-civic-emerald'"
        >
          Data &amp; Investasi
          <span
            v-if="isSectionActive('data-investasi')"
            aria-hidden="true"
            class="absolute inset-x-0 -bottom-[1px] h-[3px] bg-civic-gold-accent"
          ></span>
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#layanan' : '/#layanan'"
          @click.prevent="onNavClick('#layanan')"
          :aria-current="isSectionActive('layanan') ? 'location' : undefined"
          class="relative py-2 text-[13px] xl:text-sm font-semibold whitespace-nowrap transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
          :class="isSectionActive('layanan') ? 'text-civic-emerald' : 'text-civic-ink/80 hover:text-civic-emerald'"
        >
          Layanan Digital
          <span
            v-if="isSectionActive('layanan')"
            aria-hidden="true"
            class="absolute inset-x-0 -bottom-[1px] h-[3px] bg-civic-gold-accent"
          ></span>
        </NuxtLink>
      </div>

      <!-- Aksi Utama & Tombol Menu Mobile/Tablet -->
      <div class="flex items-center gap-1.5 min-[360px]:gap-2 shrink-0">
        <NuxtLink
          :to="isHome ? '#kontak-darurat' : '/#kontak-darurat'"
          @click.prevent="onNavClick('#kontak-darurat')"
          class="inline-flex items-center justify-center gap-1.5 lg:gap-2 min-h-11 [@media(pointer:fine)]:min-h-10 px-2.5 min-[360px]:px-3 lg:px-4 xl:px-5 bg-civic-crimson hover:bg-civic-crimson/90 active:bg-civic-crimson/85 text-white rounded-lg text-[11px] min-[360px]:text-xs uppercase tracking-[0.05em] min-[360px]:tracking-[0.06em] font-bold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-2"
        >
          <AppIcon name="phone" class="text-[11px] min-[360px]:text-xs" />
          <span>Darurat</span>
        </NuxtLink>
        <a
          href="https://humas.sinjaikab.go.id/"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden lg:inline-flex items-center justify-center gap-2 min-h-11 [@media(pointer:fine)]:min-h-10 px-4 xl:px-5 bg-civic-emerald hover:bg-civic-forest text-white rounded-lg text-xs uppercase tracking-[0.06em] font-bold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
        >
          <AppIcon name="newspaper" class="text-xs" />
          <span>Portal Berita<span class="sr-only"> (buka di tab baru)</span></span>
        </a>

        <button
          ref="menuToggleRef"
          type="button"
          @click="mobileMenuOpen = !mobileMenuOpen"
          :aria-expanded="mobileMenuOpen ? 'true' : 'false'"
          aria-controls="mobile-nav-panel"
          :aria-label="mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'"
          class="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-civic-line bg-white hover:bg-civic-surface active:bg-civic-surface text-civic-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
        >
          <AppIcon :name="mobileMenuOpen ? 'xmark' : 'bars'" class="text-base" />
        </button>
      </div>
    </nav>

    <!-- Panel Navigasi Mobile & Tablet -->
    <div
      v-if="mobileMenuOpen"
      aria-hidden="true"
      class="lg:hidden fixed inset-x-0 bottom-0 top-[calc(4rem+env(safe-area-inset-top))] md:top-[calc(6.5rem+env(safe-area-inset-top))] bg-civic-ink/30"
      @click="closeMobileMenu(false)"
    ></div>
    <div
      v-if="mobileMenuOpen"
      id="mobile-nav-panel"
      class="lg:hidden relative z-10 bg-civic-surface-low border-t border-b border-civic-line max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] md:max-h-[calc(100dvh-6.5rem-env(safe-area-inset-top))] overflow-y-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div class="flex flex-col gap-1">
        <NuxtLink
          to="/"
          @click.prevent="onNavClick('/')"
          :aria-current="isHomeActive ? 'page' : undefined"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          :class="isHomeActive ? 'bg-civic-variant text-civic-emerald font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Beranda
        </NuxtLink>
        <NuxtLink
          to="/informasi"
          @click="mobileMenuOpen = false"
          :aria-current="isInfoPage ? 'page' : undefined"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          :class="isInfoPage ? 'bg-civic-variant text-civic-emerald font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Informasi Publik
        </NuxtLink>
        <NuxtLink
          to="/instansi"
          @click="mobileMenuOpen = false"
          :aria-current="isInstansiPage ? 'page' : undefined"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          :class="isInstansiPage ? 'bg-civic-variant text-civic-emerald font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Instansi
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#data-investasi' : '/#data-investasi'"
          @click.prevent="onNavClick('#data-investasi')"
          :aria-current="isSectionActive('data-investasi') ? 'location' : undefined"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          :class="isSectionActive('data-investasi') ? 'bg-civic-variant text-civic-emerald font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Data &amp; Investasi
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#layanan' : '/#layanan'"
          @click.prevent="onNavClick('#layanan')"
          :aria-current="isSectionActive('layanan') ? 'location' : undefined"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          :class="isSectionActive('layanan') ? 'bg-civic-variant text-civic-emerald font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Layanan Digital
        </NuxtLink>
        <div class="mt-2 pt-3 border-t border-civic-line">
          <a
            href="https://humas.sinjaikab.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            @click="mobileMenuOpen = false"
            class="w-full min-h-11 px-4 bg-civic-emerald hover:bg-civic-forest text-white rounded-lg inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.06em] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
          >
            <AppIcon name="newspaper" class="text-xs" />
            <span>Portal Berita<span class="sr-only"> (buka di tab baru)</span></span>
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from "vue";

const SPY_SECTION_IDS = [
  "berita-ppid",
  "jelajah",
  "visi-misi",
  "program-prioritas",
  "data-investasi",
  "layanan",
  "kontak-darurat",
] as const;

const mobileMenuOpen = ref(false);
const menuToggleRef = ref<HTMLButtonElement | null>(null);
const activeSection = ref("");

const route = useRoute();
const { handleNavClick } = useScrollTo();

const isHome = computed(() => route.path === "/");
const isInfoPage = computed(() => route.path.startsWith("/informasi"));
const isInstansiPage = computed(() => route.path.startsWith("/instansi"));

const isSectionActive = (id: string) => isHome.value && activeSection.value === id;
const isHomeActive = computed(
  () =>
    isHome.value &&
    activeSection.value !== "data-investasi" &&
    activeSection.value !== "layanan" &&
    activeSection.value !== "kontak-darurat"
);

let rafId: number | null = null;

const updateActiveSection = () => {
  if (!import.meta.client) return;
  if (!isHome.value) {
    activeSection.value = "";
    return;
  }
  const threshold = getHeaderBottomOffset() + 48;
  let current = "";
  for (const id of SPY_SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (el.getBoundingClientRect().top <= threshold) {
      current = id;
    }
  }
  // Anggap puncak halaman sebagai Beranda saat belum melewati seksi pertama
  activeSection.value = window.scrollY < 160 ? "" : current;
};

const onScroll = () => {
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(() => {
    rafId = null;
    updateActiveSection();
  });
};

const closeMobileMenu = (restoreFocus = false) => {
  if (!mobileMenuOpen.value) return;
  mobileMenuOpen.value = false;
  if (restoreFocus) {
    menuToggleRef.value?.focus();
  }
};

const onNavClick = async (target: string) => {
  mobileMenuOpen.value = false;
  await nextTick();
  handleNavClick(target);
};

onMounted(() => {
  updateActiveSection();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
});

onBeforeUnmount(() => {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
});

watch(
  () => route.fullPath,
  async () => {
    mobileMenuOpen.value = false;
    await nextTick();
    updateActiveSection();
  }
);
</script>
