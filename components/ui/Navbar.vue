<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-civic-line pt-[env(safe-area-inset-top)]"
    :class="isScrolled || mobileMenuOpen ? 'shadow-sm' : ''"
    @keydown.escape="closeMobileMenu(true)"
  >
    <nav
      aria-label="Navigasi utama"
      class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl h-16 md:h-[72px] flex items-center justify-between gap-2 min-[360px]:gap-3 sm:gap-4"
    >
      <!-- Identitas Resmi -->
      <NuxtLink
        to="/"
        @click.prevent="onNavClick('/')"
        class="flex items-center gap-2 min-[360px]:gap-3 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
      >
        <div
          class="bg-civic-paper p-1 rounded-lg border border-civic-line shrink-0"
        >
          <picture>
            <source srcset="/sinjai.webp" type="image/webp" />
            <img
              src="/sinjai.png"
              alt="Lambang Daerah Kabupaten Sinjai"
              width="36"
              height="36"
              class="h-8 md:h-9 w-auto object-contain"
              decoding="async"
            />
          </picture>
        </div>
        <div class="flex flex-col leading-none">
          <span
            class="font-display font-bold text-sm md:text-base tracking-[-0.01em] text-civic-ink"
          >
            Pemkab Sinjai
          </span>
          <span
            class="text-[11px] font-semibold text-civic-emerald uppercase tracking-[0.14em] mt-1"
          >
            Portal Resmi
          </span>
        </div>
      </NuxtLink>

      <!-- Navigasi Desktop -->
      <div class="hidden md:flex items-center gap-5 lg:gap-8">
        <NuxtLink
          to="/"
          @click.prevent="onNavClick('/')"
          class="relative py-2 text-sm font-medium transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
          :class="isHome ? 'text-civic-emerald font-semibold' : 'text-civic-muted hover:text-civic-ink'"
        >
          Beranda
          <span
            v-if="isHome"
            aria-hidden="true"
            class="absolute inset-x-0 -bottom-[1px] h-0.5 bg-civic-emerald"
          ></span>
        </NuxtLink>
        <NuxtLink
          to="/informasi"
          class="relative py-2 text-sm font-medium transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
          :class="isInfoPage ? 'text-civic-emerald font-semibold' : 'text-civic-muted hover:text-civic-ink'"
        >
          Informasi Publik
          <span
            v-if="isInfoPage"
            aria-hidden="true"
            class="absolute inset-x-0 -bottom-[1px] h-0.5 bg-civic-emerald"
          ></span>
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#layanan' : '/#layanan'"
          @click.prevent="onNavClick('#layanan')"
          class="py-2 text-sm font-medium text-civic-muted hover:text-civic-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
        >
          Layanan
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#kontak-darurat' : '/#kontak-darurat'"
          @click.prevent="onNavClick('#kontak-darurat')"
          class="py-2 text-sm font-medium text-civic-muted hover:text-civic-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
        >
          Darurat
        </NuxtLink>
      </div>

      <!-- Aksi Utama & Tombol Menu Mobile -->
      <div class="flex items-center gap-2 shrink-0">
        <a
          href="https://humas.sinjaikab.go.id/"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden sm:inline-flex items-center justify-center gap-2 min-h-11 [@media(pointer:fine)]:min-h-10 px-4 md:px-5 bg-civic-emerald hover:bg-civic-emerald-dark text-white rounded-lg text-xs uppercase tracking-[0.06em] font-bold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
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
          class="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-civic-line bg-white hover:bg-civic-surface active:bg-civic-surface text-civic-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
        >
          <AppIcon :name="mobileMenuOpen ? 'xmark' : 'bars'" class="text-base" />
        </button>
      </div>
    </nav>

    <!-- Panel Navigasi Mobile -->
    <div
      v-if="mobileMenuOpen"
      id="mobile-nav-panel"
      class="md:hidden bg-white border-t border-civic-line max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] overflow-y-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div class="flex flex-col gap-1">
        <NuxtLink
          to="/"
          @click.prevent="onNavClick('/')"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          :class="isHome ? 'bg-emerald-50 text-civic-emerald font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Beranda
        </NuxtLink>
        <NuxtLink
          to="/informasi"
          @click="mobileMenuOpen = false"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          :class="isInfoPage ? 'bg-emerald-50 text-civic-emerald font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Informasi Publik
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#layanan' : '/#layanan'"
          @click.prevent="onNavClick('#layanan')"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium text-civic-ink hover:bg-civic-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
        >
          Layanan
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#kontak-darurat' : '/#kontak-darurat'"
          @click.prevent="onNavClick('#kontak-darurat')"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium text-civic-ink hover:bg-civic-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
        >
          Darurat
        </NuxtLink>
        <a
          href="https://humas.sinjaikab.go.id/"
          target="_blank"
          rel="noopener noreferrer"
          @click="mobileMenuOpen = false"
          class="sm:hidden mt-2 min-h-11 px-4 bg-civic-emerald hover:bg-civic-emerald-dark text-white rounded-lg inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.06em] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
        >
          <AppIcon name="newspaper" class="text-xs" />
          <span>Portal Berita<span class="sr-only"> (buka di tab baru)</span></span>
        </a>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from "vue";

const isScrolled = ref(false);
const mobileMenuOpen = ref(false);
const menuToggleRef = ref<HTMLButtonElement | null>(null);

const route = useRoute();
const { handleNavClick } = useScrollTo();

const isHome = computed(() => route.path === "/");
const isInfoPage = computed(() => route.path.startsWith("/informasi"));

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

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false;
  }
);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 12;
};

onMounted(() => {
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>
