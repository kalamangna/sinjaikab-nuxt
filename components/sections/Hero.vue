<template>
  <!-- Baris 1 Kiri: Kartu Hero Ringkas -->
  <section
    aria-label="Pengantar Portal Resmi Pemkab Sinjai"
    class="lg:col-span-8 bg-white border border-civic-line rounded-lg p-6 sm:p-8 lg:p-10 flex flex-col justify-center gap-7"
  >
    <div>
      <h1
        class="font-display font-extrabold text-[clamp(2.25rem,4.5vw,3.5rem)] text-civic-ink leading-[1.06] tracking-[-0.03em] mb-4"
      >
        Kabupaten Sinjai
        <span class="block text-civic-crimson mt-1">#samasamaki</span>
      </h1>

      <p
        class="text-base sm:text-lg text-civic-muted leading-relaxed max-w-xl"
      >
        Layanan digital, arsip dokumen publik, dan kontak darurat Pemerintah
        Kabupaten Sinjai.
      </p>
    </div>

    <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      <NuxtLink
        to="#layanan"
        @click.prevent="scrollToSection('#layanan')"
        class="inline-flex items-center justify-center gap-2 min-h-11 px-6 bg-civic-crimson hover:bg-civic-crimson-dark active:bg-red-950 text-white rounded-lg font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-2"
      >
        <AppIcon name="th-large" class="text-xs" />
        <span>Layanan Digital</span>
      </NuxtLink>

      <NuxtLink
        to="/informasi"
        class="inline-flex items-center justify-center gap-2 min-h-11 px-6 bg-civic-paper hover:bg-civic-surface text-civic-ink border border-stone-300 rounded-lg font-semibold text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-2"
      >
        <span>Informasi Publik</span>
        <AppIcon name="arrow-up-right-from-square" class="text-xs text-civic-crimson" />
      </NuxtLink>
    </div>
  </section>

  <!-- Baris 1 Kanan: Poster Resmi Utuh -->
  <figure
    class="lg:col-span-4 bg-white border border-civic-line rounded-lg overflow-hidden flex flex-col justify-between"
  >
    <div class="bg-civic-surface flex items-center justify-center flex-1 md:p-3 lg:p-0">
      <picture class="block w-full md:flex md:justify-center lg:block">
        <source
          type="image/webp"
          srcset="/poster-mobile.webp 756w, /poster.webp 1200w"
          sizes="(max-width: 1023px) 100vw, 400px"
        />
        <img
          src="/poster-mobile.webp"
          srcset="/poster-mobile.webp 756w, /poster.webp 1200w"
          sizes="(max-width: 1023px) 100vw, 400px"
          alt="Poster Visi dan Program Prioritas Pemerintah Kabupaten Sinjai"
          width="756"
          height="755"
          class="w-full h-auto md:h-[360px] md:w-auto lg:h-auto lg:w-full md:max-w-full md:rounded lg:rounded-none object-contain block"
          loading="eager"
          fetchpriority="high"
          decoding="async"
        />
      </picture>
    </div>

    <figcaption class="border-t border-civic-line px-5 py-3 flex items-center justify-between gap-3 bg-white">
      <span class="font-display font-bold text-sm text-civic-ink leading-snug">
        Bupati &amp; Wakil Bupati Kabupaten Sinjai
      </span>
      <span class="text-xs font-semibold text-civic-crimson shrink-0 tabular-nums">
        2025–2030
      </span>
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
const { scrollToSection } = useScrollTo();
</script>
