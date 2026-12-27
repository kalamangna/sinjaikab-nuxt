<template>
  <section
    id="jelajah"
    aria-label="Jelajah Identitas Kabupaten Sinjai"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+env(safe-area-inset-top))] py-14 md:py-20 bg-civic-surface-low border-y border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl flex flex-col gap-8 md:gap-10">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-2">
        <h2 class="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] text-civic-ink tracking-[-0.02em]">
          Jelajah Identitas Sinjai
        </h2>
        <p class="text-sm text-civic-muted leading-relaxed md:text-right">
          Kepulauan, situs purbakala, dan wisata religi Sinjai.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
        <article
          v-for="place in places"
          :key="place.title"
          class="h-full flex flex-col overflow-hidden rounded-xl bg-white border border-civic-line"
        >
          <div class="aspect-[16/10] bg-civic-surface border-b border-civic-line overflow-hidden">
            <img
              :src="place.image"
              :alt="place.alt"
              width="800"
              height="500"
              class="w-full h-full object-cover block"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="p-5 md:p-4 lg:p-6 flex flex-col gap-2 flex-1">
            <span class="text-xs font-semibold text-civic-gold">
              {{ place.category }}
            </span>
            <h3 class="font-display font-bold text-2xl text-civic-ink leading-tight tracking-[-0.01em]">
              {{ place.title }}
            </h3>
            <p class="text-sm text-civic-muted leading-relaxed">
              {{ place.description }}
            </p>
          </div>
        </article>
      </div>

      <p class="text-xs text-civic-muted leading-relaxed">
        Sumber foto (Wikimedia Commons):
        <a
          href="https://commons.wikimedia.org/wiki/File:Pulausembilan.jpg"
          target="_blank"
          rel="noopener noreferrer"
          class="underline hover:text-civic-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent rounded"
        >Pulau Sembilan oleh Azhar2608 (CC BY-SA 4.0)<span class="sr-only"> (buka di tab baru)</span></a>,
        <a
          href="https://commons.wikimedia.org/wiki/File:Taman_Purbakala_Batupake_Gojeng,_Kab._Sinjai.jpg"
          target="_blank"
          rel="noopener noreferrer"
          class="underline hover:text-civic-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent rounded"
        >Batupake Gojeng oleh Disbudpar Sulsel (Domain Publik)<span class="sr-only"> (buka di tab baru)</span></a>,
        <a
          href="https://commons.wikimedia.org/wiki/File:Masjid_Agung_Nujumul_Ittihad.jpg"
          target="_blank"
          rel="noopener noreferrer"
          class="underline hover:text-civic-emerald focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent rounded"
        >Masjid Agung oleh Muhammad Arsy Habilah (CC BY 4.0)<span class="sr-only"> (buka di tab baru)</span></a>.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
const places = [
  {
    category: "Bahari & Kepulauan",
    title: "Gugusan Pulau Sembilan",
    description: "Perikanan tangkap dan rumput laut di perairan Teluk Bone.",
    image: "/images/explore/pulau-sembilan.webp",
    alt: "Perairan Pulau Sembilan dan perahu nelayan di Kabupaten Sinjai",
  },
  {
    category: "Sejarah & Purbakala",
    title: "Taman Purbakala Batupake Gojeng",
    description: "Situs batu megalitikum di Kecamatan Sinjai Utara.",
    image: "/images/explore/batupake-gojeng.webp",
    alt: "Pemandangan udara Taman Purbakala Batupake Gojeng di Kabupaten Sinjai",
  },
  {
    category: "Religi & Arsitektur",
    title: "Masjid Agung Nujumul Ittihad",
    description: "Masjid berkubah hijau di pusat Kecamatan Sinjai Utara.",
    image: "/images/explore/masjid-nujumul-ittihad.webp",
    alt: "Fasad dan kubah hijau Masjid Agung Nujumul Ittihad di Kabupaten Sinjai",
  },
];
</script>
