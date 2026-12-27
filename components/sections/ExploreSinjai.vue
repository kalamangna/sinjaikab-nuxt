<template>
  <section
    id="jelajah"
    aria-label="Wisata Sinjai"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+env(safe-area-inset-top))] py-14 md:py-20 bg-civic-surface-low border-t border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl flex flex-col gap-8 md:gap-10">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-2">
        <h2 class="font-display font-bold text-3xl sm:text-4xl text-civic-ink tracking-[-0.015em]">
          Wisata Sinjai
        </h2>
        <p class="text-sm text-civic-muted leading-relaxed md:text-right">
          Destinasi unggulan dan warisan budaya daerah.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
        <article
          v-for="place in places"
          :key="place.title"
          class="h-full flex flex-col overflow-hidden rounded-xl bg-white border border-civic-line"
        >
          <div class="aspect-[24/13] border-b border-civic-line overflow-hidden">
            <UiHeritageVector :name="place.vector" class="w-full h-full block" />
          </div>
          <div class="p-4 lg:p-5 flex flex-col gap-1.5 flex-1">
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
      <div class="border-t border-civic-line pt-8 flex flex-col gap-4">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-1">
          <h3 class="font-display font-bold text-xl sm:text-2xl text-civic-ink tracking-[-0.01em]">
            Warisan Budaya Takbenda
          </h3>
          <p class="text-xs text-civic-muted">
            Daftar resmi WBTb Indonesia
          </p>
        </div>

        <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-civic-line border border-civic-line rounded-xl overflow-hidden">
          <li
            v-for="item in heritageItems"
            :key="item.title"
            class="bg-white p-4 flex flex-col gap-1.5"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-semibold text-civic-gold">
                {{ item.domain }}
              </span>
              <span class="font-mono text-xs text-civic-muted tabular-nums">
                {{ item.year }}
              </span>
            </div>
            <h4 class="font-sans font-semibold text-sm text-civic-ink leading-snug">
              {{ item.title }}
            </h4>
            <p class="text-xs text-civic-muted leading-relaxed">
              {{ item.description }}
            </p>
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
