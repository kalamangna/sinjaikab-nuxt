<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 bg-white border-b border-civic-line pt-[env(safe-area-inset-top)]"
    @keydown.escape="closeMobileMenu(true)"
  >
    <!-- Utility Bar Institusional (Desktop) -->
    <div class="hidden md:block bg-civic-emerald text-white border-b border-civic-forest">
      <div class="container mx-auto pl-[max(1.5rem,env(safe-area-inset-left))] pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl h-8 flex items-center justify-between gap-4 text-[11px]">
        <div class="flex items-center gap-3 min-w-0">
          <span class="font-mono font-medium text-civic-gold-bright tracking-[0.04em] whitespace-nowrap">
            #samasamaki
          </span>
          <span class="text-white/90 truncate">
            Kabupaten Sinjai, Sulawesi Selatan
          </span>
        </div>
        <div class="flex items-center gap-3 shrink-0 font-medium">
          <NuxtLink
            :to="isHome ? '#kontak-darurat' : '/#kontak-darurat'"
            @click.prevent="onNavClick('#kontak-darurat')"
            class="hidden lg:inline-flex items-center gap-1.5 min-h-8 px-1 text-white hover:text-civic-gold-bright transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright"
          >
            <AppIcon name="phone" class="text-[10px]" />
            <span class="font-mono tabular-nums">Siaga 110 / 119</span>
          </NuxtLink>
          <a
            href="https://ppidkab.sinjaikab.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center min-h-8 px-1.5 text-white hover:text-civic-gold-bright transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright"
          >
            PPID<span class="sr-only"> (buka di tab baru)</span>
          </a>
          <a
            href="https://satudata.sinjaikab.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center min-h-8 px-1 text-white hover:text-civic-gold-bright transition-colors whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright"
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
        class="flex items-center gap-2 min-[360px]:gap-3 min-h-11 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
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
              class="h-7 min-[360px]:h-8 md:h-9 w-auto object-contain"
              decoding="async"
            />
          </picture>
        </div>
        <div class="flex flex-col leading-none">
          <span
            class="font-display font-bold text-[17px] min-[360px]:text-xl md:text-[22px] tracking-[-0.01em] text-civic-ink leading-none whitespace-nowrap"
          >
            Pemkab Sinjai
          </span>
          <span
            class="text-[11px] font-semibold text-civic-emerald uppercase tracking-[0.1em] min-[360px]:tracking-[0.12em] mt-0.5 min-[360px]:mt-1 whitespace-nowrap"
          >
            Portal Resmi
          </span>
        </div>
      </NuxtLink>

      <!-- Navigasi Desktop (mulai lg agar tablet 768px tetap lega) -->
      <div class="hidden lg:flex items-center gap-6 xl:gap-8">
        <NuxtLink
          to="/"
          @click.prevent="onNavClick('/')"
          class="relative py-2 text-sm font-medium whitespace-nowrap transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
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
          class="relative py-2 text-sm font-medium whitespace-nowrap transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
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
          :to="isHome ? '#jelajah' : '/#jelajah'"
          @click.prevent="onNavClick('#jelajah')"
          class="py-2 text-sm font-medium whitespace-nowrap text-civic-muted hover:text-civic-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
        >
          Jelajah
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#layanan' : '/#layanan'"
          @click.prevent="onNavClick('#layanan')"
          class="py-2 text-sm font-medium whitespace-nowrap text-civic-muted hover:text-civic-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
        >
          Layanan
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#kontak-darurat' : '/#kontak-darurat'"
          @click.prevent="onNavClick('#kontak-darurat')"
          class="py-2 text-sm font-medium whitespace-nowrap text-civic-muted hover:text-civic-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-4"
        >
          Darurat
        </NuxtLink>
      </div>

      <!-- Aksi Utama & Tombol Menu Mobile/Tablet -->
      <div class="flex items-center gap-1.5 min-[360px]:gap-2 shrink-0">
        <NuxtLink
          :to="isHome ? '#kontak-darurat' : '/#kontak-darurat'"
          @click.prevent="onNavClick('#kontak-darurat')"
          class="lg:hidden inline-flex items-center justify-center gap-1 min-[360px]:gap-1.5 min-h-11 px-2 min-[360px]:px-2.5 bg-civic-emerald hover:bg-civic-forest text-white rounded-lg font-mono text-[11px] min-[360px]:text-xs font-semibold tabular-nums whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2"
          aria-label="Kontak darurat 110 atau 119"
        >
          <AppIcon name="phone" class="text-[10px] min-[360px]:text-[11px]" />
          <span>110/119</span>
        </NuxtLink>
        <a
          href="https://humas.sinjaikab.go.id/"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden lg:inline-flex items-center justify-center gap-2 min-h-11 [@media(pointer:fine)]:min-h-10 px-4 xl:px-5 bg-civic-emerald hover:bg-civic-forest text-white rounded-lg text-xs uppercase tracking-[0.06em] font-bold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2"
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
          class="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-civic-line bg-white hover:bg-civic-surface active:bg-civic-surface text-civic-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2"
        >
          <AppIcon :name="mobileMenuOpen ? 'xmark' : 'bars'" class="text-base" />
        </button>
      </div>
    </nav>

    <!-- Panel Navigasi Mobile & Tablet -->
    <div
      v-if="mobileMenuOpen"
      id="mobile-nav-panel"
      class="lg:hidden bg-civic-surface-low border-t border-civic-line max-h-[calc(100dvh-4rem-env(safe-area-inset-top))] md:max-h-[calc(100dvh-6.5rem-env(safe-area-inset-top))] overflow-y-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div class="flex flex-col gap-1">
        <NuxtLink
          to="/"
          @click.prevent="onNavClick('/')"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          :class="isHome ? 'bg-civic-variant text-civic-emerald font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Beranda
        </NuxtLink>
        <NuxtLink
          to="/informasi"
          @click="mobileMenuOpen = false"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
          :class="isInfoPage ? 'bg-civic-variant text-civic-emerald font-semibold' : 'text-civic-ink hover:bg-civic-surface'"
        >
          Informasi Publik
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#berita-ppid' : '/#berita-ppid'"
          @click.prevent="onNavClick('#berita-ppid')"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium text-civic-ink hover:bg-civic-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
        >
          Berita &amp; PPID
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#jelajah' : '/#jelajah'"
          @click.prevent="onNavClick('#jelajah')"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium text-civic-ink hover:bg-civic-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
        >
          Jelajah Sinjai
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#visi-misi' : '/#visi-misi'"
          @click.prevent="onNavClick('#visi-misi')"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium text-civic-ink hover:bg-civic-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
        >
          Visi &amp; Pilar
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#data-investasi' : '/#data-investasi'"
          @click.prevent="onNavClick('#data-investasi')"
          class="min-h-11 px-3 rounded-lg flex items-center text-sm font-medium text-civic-ink hover:bg-civic-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald"
        >
          Data &amp; Investasi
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
          class="mt-2 min-h-11 px-4 bg-civic-emerald hover:bg-civic-forest text-white rounded-lg inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.06em] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2"
        >
          <AppIcon name="newspaper" class="text-xs" />
          <span>Portal Berita<span class="sr-only"> (buka di tab baru)</span></span>
        </a>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from "vue";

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
</script>
