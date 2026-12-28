<template>
  <header
    class="print:hidden fixed top-0 left-0 right-0 z-50 bg-civic-card border-b border-civic-line pt-[env(safe-area-inset-top)]"
    @keydown.escape="closeMobileMenu(true)"
  >
    <!-- Utility Bar Institusional (Desktop) -->
    <div class="hidden md:block bg-civic-band-deep text-white border-b border-civic-band">
      <div class="container mx-auto pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem] h-8 flex items-center justify-between gap-4 text-[11px]">
        <span class="font-mono font-semibold text-civic-gold-bright tracking-[0.04em] whitespace-nowrap">
          #samasamaki
        </span>
        <span class="text-white/90 truncate">
          Kabupaten Sinjai, Sulawesi Selatan
        </span>
      </div>
    </div>

    <nav
      aria-label="Navigasi utama"
      class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem] h-16 md:h-[72px] flex items-center justify-between gap-2 min-[360px]:gap-3 sm:gap-4"
    >
      <!-- Identitas Resmi -->
      <NuxtLink
        to="/"
        @click="onNavClick($event, '/')"
        class="inline-flex items-center min-h-11 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
      >
        <UiBrandMark />
      </NuxtLink>

      <!-- Navigasi Desktop (mulai lg agar tablet 768px tetap lega) -->
      <div class="hidden lg:flex items-center gap-6 xl:gap-8">
        <NuxtLink
          to="/"
          @click="onNavClick($event, '/')"
          :aria-current="isHome ? 'page' : undefined"
          class="relative inline-flex items-center min-h-11 text-sm font-semibold whitespace-nowrap transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-4"
          :class="isHome ? 'text-civic-accent' : 'text-civic-ink/80 hover:text-civic-accent'"
        >
          Beranda
          <span
            v-if="isHome"
            aria-hidden="true"
            class="absolute inset-x-0 bottom-1.5 h-[3px] bg-civic-gold-accent"
          ></span>
        </NuxtLink>
        <NuxtLink
          to="/profil"
          :aria-current="isProfilPage ? 'page' : undefined"
          class="relative inline-flex items-center min-h-11 text-sm font-semibold whitespace-nowrap transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-4"
          :class="isProfilPage ? 'text-civic-accent' : 'text-civic-ink/80 hover:text-civic-accent'"
        >
          Profil
          <span
            v-if="isProfilPage"
            aria-hidden="true"
            class="absolute inset-x-0 bottom-1.5 h-[3px] bg-civic-gold-accent"
          ></span>
        </NuxtLink>
        <NuxtLink
          to="/informasi"
          :aria-current="isInfoPage ? 'page' : undefined"
          class="relative inline-flex items-center min-h-11 text-sm font-semibold whitespace-nowrap transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-4"
          :class="isInfoPage ? 'text-civic-accent' : 'text-civic-ink/80 hover:text-civic-accent'"
        >
          Informasi Publik
          <span
            v-if="isInfoPage"
            aria-hidden="true"
            class="absolute inset-x-0 bottom-1.5 h-[3px] bg-civic-gold-accent"
          ></span>
        </NuxtLink>
        <NuxtLink
          to="/opd-wilayah"
          :aria-current="isOpdWilayahPage ? 'page' : undefined"
          class="relative inline-flex items-center min-h-11 text-sm font-semibold whitespace-nowrap transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-4"
          :class="isOpdWilayahPage ? 'text-civic-accent' : 'text-civic-ink/80 hover:text-civic-accent'"
        >
          OPD &amp; Wilayah
          <span
            v-if="isOpdWilayahPage"
            aria-hidden="true"
            class="absolute inset-x-0 bottom-1.5 h-[3px] bg-civic-gold-accent"
          ></span>
        </NuxtLink>
      </div>

      <!-- Aksi Utama & Tombol Menu Mobile/Tablet -->
      <div class="flex items-center gap-1.5 min-[360px]:gap-2 shrink-0">
        <NuxtLink
          :to="isHome ? '#kontak-darurat' : '/#kontak-darurat'"
          @click="onNavClick($event, '#kontak-darurat')"
          class="inline-flex items-center justify-center gap-1.5 lg:gap-2 min-h-11 [@media(pointer:fine)]:min-h-10 px-2.5 min-[360px]:px-3 lg:px-4 xl:px-5 bg-civic-crimson hover:brightness-90 active:brightness-[0.85] text-white rounded-lg text-[11px] min-[360px]:text-xs uppercase tracking-[0.05em] min-[360px]:tracking-[0.06em] font-bold transition-[filter] duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-danger focus-visible:ring-offset-2 focus-visible:ring-offset-civic-card"
        >
          <AppIcon name="phone" class="max-[359px]:hidden text-[11px] min-[360px]:text-xs" />
          <span>Darurat</span>
        </NuxtLink>
        <a
          href="https://humas.sinjaikab.go.id/"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden lg:inline-flex items-center justify-center gap-2 min-h-11 [@media(pointer:fine)]:min-h-10 px-4 xl:px-5 bg-civic-emerald hover:bg-civic-band text-white rounded-lg text-xs uppercase tracking-[0.06em] font-bold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-card"
        >
          <AppIcon name="newspaper" class="text-xs" />
          <span>Portal Berita<span class="sr-only"> (buka di tab baru)</span></span>
          <AppIcon name="arrow-up-right-from-square" class="text-[10px] opacity-85" />
        </a>

        <button
          type="button"
          @click="toggleTheme"
          :aria-pressed="isDark ? 'true' : 'false'"
          :aria-label="isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'"
          :title="isDark ? 'Mode terang' : 'Mode gelap'"
          class="hidden lg:inline-flex items-center justify-center w-11 h-11 [@media(pointer:fine)]:w-10 [@media(pointer:fine)]:h-10 rounded-lg border border-civic-outline/70 bg-civic-card hover:bg-civic-surface text-civic-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-card"
        >
          <AppIcon :name="isDark ? 'sun' : 'moon'" class="text-base" />
        </button>

        <button
          ref="menuToggleRef"
          type="button"
          @click="mobileMenuOpen = !mobileMenuOpen"
          :aria-expanded="mobileMenuOpen ? 'true' : 'false'"
          aria-controls="mobile-nav-panel"
          :aria-label="mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'"
          class="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-civic-line bg-civic-card hover:bg-civic-surface active:bg-civic-surface text-civic-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-card"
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
    <nav
      v-if="mobileMenuOpen"
      id="mobile-nav-panel"
      aria-label="Menu navigasi"
      class="lg:hidden relative z-10 bg-civic-surface-low border-t border-b border-civic-line max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] md:max-h-[calc(100dvh-6.5rem-env(safe-area-inset-top))] overflow-y-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div class="flex flex-col gap-1">
        <button
          type="button"
          @click="toggleTheme"
          :aria-pressed="isDark ? 'true' : 'false'"
          class="mb-2 min-h-11 px-3 rounded-lg flex items-center justify-between gap-2 text-sm font-medium border border-civic-outline/70 bg-civic-card hover:bg-civic-surface text-civic-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent"
        >
          <span>{{ isDark ? 'Mode Terang' : 'Mode Gelap' }}</span>
          <AppIcon :name="isDark ? 'sun' : 'moon'" class="text-base text-civic-accent shrink-0" />
        </button>

        <NuxtLink
          to="/"
          @click="onNavClick($event, '/')"
          :aria-current="isHome ? 'page' : undefined"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent"
          :class="isHome ? 'bg-civic-variant text-civic-accent font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Beranda
        </NuxtLink>
        <NuxtLink
          to="/profil"
          @click="mobileMenuOpen = false"
          :aria-current="isProfilPage ? 'page' : undefined"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent"
          :class="isProfilPage ? 'bg-civic-variant text-civic-accent font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Profil
        </NuxtLink>
        <NuxtLink
          to="/informasi"
          @click="mobileMenuOpen = false"
          :aria-current="isInfoPage ? 'page' : undefined"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent"
          :class="isInfoPage ? 'bg-civic-variant text-civic-accent font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Informasi Publik
        </NuxtLink>
        <NuxtLink
          to="/opd-wilayah"
          @click="mobileMenuOpen = false"
          :aria-current="isOpdWilayahPage ? 'page' : undefined"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent"
          :class="isOpdWilayahPage ? 'bg-civic-variant text-civic-accent font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          OPD &amp; Wilayah
        </NuxtLink>
        <div class="mt-2 pt-3 border-t border-civic-line">
          <a
            href="https://humas.sinjaikab.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            @click="mobileMenuOpen = false"
            class="w-full min-h-11 px-4 bg-civic-emerald hover:bg-civic-band text-white rounded-lg inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.06em] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
          >
            <AppIcon name="newspaper" class="text-xs" />
            <span>Portal Berita<span class="sr-only"> (buka di tab baru)</span></span>
            <AppIcon name="arrow-up-right-from-square" class="text-[10px] opacity-85" />
          </a>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onBeforeUnmount } from "vue";

const mobileMenuOpen = ref(false);
const menuToggleRef = ref<HTMLButtonElement | null>(null);

const route = useRoute();
const { handleNavClick } = useScrollTo();
const { isDark, toggleTheme } = useTheme();

const isHome = computed(() => route.path === "/");
const isProfilPage = computed(() => route.path.startsWith("/profil"));
const isInfoPage = computed(() => route.path.startsWith("/informasi"));
const isOpdWilayahPage = computed(() => route.path.startsWith("/opd-wilayah"));

const closeMobileMenu = (restoreFocus = false) => {
  if (!mobileMenuOpen.value) return;
  mobileMenuOpen.value = false;
  if (restoreFocus) {
    menuToggleRef.value?.focus();
  }
};

const onNavClick = async (event: MouseEvent, target: string) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
    return;
  }
  event.preventDefault();
  mobileMenuOpen.value = false;
  await nextTick();
  handleNavClick(target);
};

const setBackgroundInert = (active: boolean) => {
  if (!import.meta.client) return;
  const main = document.getElementById("main-content");
  const footer = document.querySelector("footer");
  for (const el of [main, footer]) {
    if (!el) continue;
    if (active) el.setAttribute("inert", "");
    else el.removeAttribute("inert");
  }
};

watch(mobileMenuOpen, (isOpen) => {
  setBackgroundInert(isOpen);
});

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false;
  }
);

onBeforeUnmount(() => {
  setBackgroundInert(false);
});
</script>
