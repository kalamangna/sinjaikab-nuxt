<template>
  <section
    id="jelajah"
    aria-label="Wisata Sinjai"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+env(safe-area-inset-top))] py-14 md:py-20 bg-civic-surface-low border-t border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem] flex flex-col gap-8 md:gap-10">
      <div class="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-3.5 border-b-2 border-civic-accent">
        <h2 class="font-display font-bold text-3xl sm:text-4xl text-civic-ink tracking-[-0.015em]">
          Wisata Sinjai
        </h2>
        <p class="text-sm text-civic-muted leading-relaxed md:text-right">
          Destinasi unggulan dan warisan budaya daerah.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 2xl:gap-6 items-stretch">
        <article
          v-for="place in places"
          :key="place.title"
          class="h-full flex flex-col overflow-hidden rounded-xl bg-civic-card border border-civic-line"
        >
          <div class="shrink-0 w-full aspect-[24/13] bg-civic-surface border-b border-civic-line overflow-hidden">
            <UiHeritageVector :name="place.vector" class="w-full h-full block" />
          </div>
          <div class="p-4 lg:p-5 flex flex-col gap-2 flex-1">
            <h3 class="font-display font-bold text-2xl lg:text-[1.6rem] text-civic-ink leading-[1.12] tracking-[-0.015em]">
              {{ place.title }}
            </h3>
            <p class="text-sm text-civic-muted leading-relaxed">
              {{ place.description }}
            </p>
            <p class="mt-auto pt-3 border-t border-civic-line/70 text-xs font-semibold text-civic-gold">
              {{ place.category }}
            </p>
          </div>
        </article>
      </div>

      <div class="pt-4 flex flex-col gap-4">
        <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <h3 class="font-display font-bold text-2xl sm:text-[1.75rem] text-civic-ink tracking-[-0.015em]">
            Warisan Budaya Takbenda
          </h3>
          <p class="text-xs text-civic-muted">
            Daftar resmi WBTb Indonesia
          </p>
        </div>

        <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-civic-line">
          <li
            v-for="(item, index) in heritageItems"
            :key="item.title"
            class="py-4 sm:py-5 border-civic-line flex flex-col gap-1.5 lg:px-5 lg:first:pl-0 lg:last:pr-0"
            :class="[
              index > 0 ? 'border-t lg:border-t-0' : '',
              index === 1 ? 'sm:border-t-0' : '',
              index % 2 === 0 ? 'sm:pr-6 sm:border-r' : 'sm:pl-6',
              index < heritageItems.length - 1 ? 'lg:border-r' : 'lg:border-r-0',
            ]"
          >
            <div class="flex items-baseline justify-between gap-2">
              <h4 class="font-sans font-semibold text-sm sm:text-[15px] text-civic-ink leading-snug">
                {{ item.title }}
              </h4>
              <span class="font-mono font-semibold text-xs text-civic-accent tabular-nums shrink-0">
                {{ item.year }}
              </span>
            </div>
            <p class="text-xs text-civic-muted leading-relaxed">
              {{ item.description }}
            </p>
            <span class="mt-auto pt-1 text-[11px] font-semibold text-civic-gold">
              {{ item.domain }}
            </span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const places = [
  {
    category: "Sejarah",
    title: "Benteng Balangnipa",
    description: "Cagar budaya 1557 milik Tellu Limpoe di tepi Sungai Tangka.",
    vector: "balangnipa",
  },
  {
    category: "Ekologi",
    title: "Mangrove Tongke-Tongke",
    description: "Hutan bakau swadaya 173,5 ha sejak 1985, peraih Kalpataru 1995.",
    vector: "tongke-tongke",
  },
  {
    category: "Budaya · WBTb 2018",
    title: "Saoraja Karampuang",
    description: "Rumah adat 30 tiang di Tompobulu, penyimpan pusaka adat.",
    vector: "karampuang",
  },
  {
    category: "Bahari",
    title: "Pulau Sembilan",
    description: "Sembilan pulau di Teluk Bone dengan terumbu karang dan pasir putih.",
    vector: "pulau-sembilan",
  },
] as const;

const heritageItems = [
  {
    domain: "Ritus",
    year: "2018",
    title: "Marrimpa Salo",
    description: "Halau ikan di Sungai Appareng tiap Oktober, bergilir Sanjai dan Bua.",
  },
  {
    domain: "Ritus",
    year: "2018",
    title: "Mappogau Sihanua",
    description: "Ritual syukur tahunan Karampuang, puncak Menre Ri Bulu dan Malling.",
  },
  {
    domain: "Ritus",
    year: "2019",
    title: "Massulo Beppa",
    description: "Nyalakan pelita kemiri semalam di atas wadah kue halaja Karampuang.",
  },
  {
    domain: "Kuliner",
    year: "2021",
    title: "Laha' Bete Sinjai",
    description: "Teri segar tanpa api dalam cuka atau jeruk nipis dan kelapa parut.",
  },
] as const;
</script>
