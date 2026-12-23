<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-civic-line pt-[env(safe-area-inset-top)]"
    :class="isScrolled ? 'shadow-sm' : ''"
  >
    <nav
      aria-label="Navigasi utama"
      class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl h-16 md:h-[72px] flex items-center justify-between gap-3 sm:gap-4"
    >
      <!-- Identitas Resmi -->
      <NuxtLink
        to="/"
        @click.prevent="handleNavClick('/')"
        class="flex items-center gap-3 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-2"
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
            class="font-display font-extrabold text-sm md:text-base tracking-tight text-civic-ink"
          >
            Pemkab Sinjai
          </span>
          <span
            class="text-[10px] font-semibold text-civic-crimson uppercase tracking-[0.16em] mt-1"
          >
            Portal Resmi
          </span>
        </div>
      </NuxtLink>

      <!-- Navigasi Desktop -->
      <div class="hidden md:flex items-center gap-7 lg:gap-8">
        <NuxtLink
          to="/"
          @click.prevent="handleNavClick('/')"
          class="relative py-2 text-sm font-medium transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-4"
          :class="isHome ? 'text-civic-crimson font-semibold' : 'text-civic-muted hover:text-civic-ink'"
        >
          Beranda
          <span
            v-if="isHome"
            aria-hidden="true"
            class="absolute inset-x-0 -bottom-[1px] h-0.5 bg-civic-crimson"
          ></span>
        </NuxtLink>
        <NuxtLink
          to="/informasi"
          class="relative py-2 text-sm font-medium transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-4"
          :class="isInfoPage ? 'text-civic-crimson font-semibold' : 'text-civic-muted hover:text-civic-ink'"
        >
          Informasi Publik
          <span
            v-if="isInfoPage"
            aria-hidden="true"
            class="absolute inset-x-0 -bottom-[1px] h-0.5 bg-civic-crimson"
          ></span>
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#layanan' : '/#layanan'"
          @click.prevent="handleNavClick('#layanan')"
          class="py-2 text-sm font-medium text-civic-muted hover:text-civic-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-4"
        >
          Layanan
        </NuxtLink>
        <NuxtLink
          :to="isHome ? '#kontak-darurat' : '/#kontak-darurat'"
          @click.prevent="handleNavClick('#kontak-darurat')"
          class="py-2 text-sm font-medium text-civic-muted hover:text-civic-ink transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-4"
        >
          Darurat
        </NuxtLink>
      </div>

      <!-- Aksi Utama -->
      <div class="flex items-center shrink-0">
        <a
          href="https://humas.sinjaikab.go.id/"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 min-h-11 md:min-h-10 px-3.5 sm:px-4 md:px-5 bg-civic-crimson hover:bg-civic-crimson-dark text-white rounded-lg text-xs md:text-sm font-semibold transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-2"
        >
          <AppIcon name="newspaper" class="text-xs" />
          <span>Portal Berita</span>
        </a>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";

const isScrolled = ref(false);

const route = useRoute();
const { handleNavClick } = useScrollTo();

const isHome = computed(() => route.path === "/");
const isInfoPage = computed(() => route.path.startsWith("/informasi"));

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
