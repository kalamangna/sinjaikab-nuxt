<template>
  <div>
    <section class="bg-civic-band text-white border-b-2 border-civic-gold-accent print:bg-white print:text-civic-ink print:pt-4 print:pb-4 print:border-b print:border-civic-line pt-[calc(4rem+2rem+env(safe-area-inset-top))] md:pt-[calc(6.5rem+3rem+env(safe-area-inset-top))] pb-8 md:pb-12">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
        <Breadcrumbs
          theme="dark"
          :breadcrumbs="[
            { title: 'Beranda', url: '/' },
            { title: 'Pernyataan Aksesibilitas' }
          ]"
        />
        <div class="max-w-2xl">
          <h1 class="font-display font-bold text-[1.75rem] min-[360px]:text-3xl sm:text-4xl md:text-5xl text-white print:text-civic-ink leading-[1.06] tracking-[-0.02em] mb-3.5 text-balance">
            Pernyataan Aksesibilitas
          </h1>
          <div aria-hidden="true" class="w-14 h-[3px] bg-civic-gold-accent print:bg-civic-emerald mb-3.5"></div>
          <p class="text-civic-sage-light print:text-civic-muted text-sm sm:text-base md:text-lg leading-relaxed">
            Dukungan keyboard dan alat bantu.
          </p>
        </div>
      </div>
    </section>

    <div class="bg-civic-paper print:bg-white pt-8 pb-12 md:py-12 print:py-6">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div class="print:hidden lg:hidden">
            <UiPageToc :items="tocItems" aria-label="Daftar isi pernyataan aksesibilitas" collapsible />
          </div>

          <article class="lg:col-span-8 bg-civic-card rounded-xl border border-civic-line p-5 sm:p-8 md:p-10 print:border-0 print:p-0 print:rounded-none">
            <p class="font-mono text-xs font-medium text-civic-muted tabular-nums pb-5 mb-6 border-b border-civic-line">
              Diperbarui: 28 Desember 2026
            </p>

            <div class="space-y-8 text-sm sm:text-base text-civic-ink leading-relaxed max-w-[72ch] print:max-w-none">
              <section
                id="komitmen"
                tabindex="-1"
                class="space-y-2.5 scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Komitmen
                </h2>
                <p>
                  Pemerintah Kabupaten Sinjai merancang <span class="font-mono text-[0.92em]">sinjaikab.go.id</span>
                  untuk ponsel, komputer, keyboard, dan pembaca layar mengikuti standar WCAG AA.
                </p>
              </section>

              <section
                id="fitur-bantu"
                tabindex="-1"
                class="space-y-3 scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Fitur Bantu
                </h2>
                <ul class="list-disc pl-5 space-y-2">
                  <li>
                    Tautan <em>Lewati ke konten utama</em> dan struktur heading yang teratur bagi pembaca layar.
                  </li>
                  <li>
                    Gunakan keyboard (<span class="font-mono text-[0.92em]">Tab</span>,
                    <span class="font-mono text-[0.92em]">Enter</span>,
                    <span class="font-mono text-[0.92em]">Space</span>, panah, dan
                    <span class="font-mono text-[0.92em]">Escape</span>) untuk menu, pencarian, tabel, dan filter.
                    Garis fokus terlihat saat berpindah dengan keyboard.
                  </li>
                  <li>
                    Kontras teks dan tombol mengikuti WCAG AA. Animasi berhenti otomatis bila perangkat mengaktifkan
                    mode kurangi gerak.
                  </li>
                  <li>
                    Widget aksesibilitas di sudut kiri bawah layar menyediakan pilihan huruf disleksia, kontras, ukuran
                    huruf, jarak teks, sorot tautan, ukuran kursor, dan jeda animasi. Fitur kontras di widget
                    terpisah dari tombol <em>Mode Gelap</em> di menu atas.
                  </li>
                </ul>
              </section>

              <section
                id="keterbatasan"
                tabindex="-1"
                class="space-y-3 scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Keterbatasan
                </h2>
                <ul class="list-disc pl-5 space-y-2">
                  <li>
                    Pembaca layar mungkin belum membaca utuh sebagian PDF atau pindaian di PPID dan Google Drive.
                  </li>
                  <li>
                    Pengelola terpisah menangani Humas Sinjai, Satu Data, Potensi Investasi, MPP Online, SP4N LAPOR,
                    serta situs OPD dan desa. Tingkat aksesibilitas tiap situs bisa berbeda.
                  </li>
                </ul>
              </section>

              <section
                id="lapor-kendala"
                tabindex="-1"
                class="space-y-2.5 pt-6 border-t border-civic-line scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Lapor Kendala
                </h2>
                <p>
                  Kirim tautan halaman, jenis perangkat dan peramban, serta kendala yang Anda temui ke
                  <a
                    href="mailto:info@sinjaikab.go.id"
                    class="font-semibold text-civic-accent hover:text-civic-accent-hover underline underline-offset-4 break-words print:text-civic-ink print:no-underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
                  >
                    info@sinjaikab.go.id
                  </a>.
                </p>
              </section>
            </div>
          </article>

          <aside class="print:hidden lg:col-span-4 lg:sticky lg:top-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] flex flex-col gap-4">
            <UiPageToc
              :items="tocItems"
              aria-label="Daftar isi pernyataan aksesibilitas"
              class="hidden lg:block"
            />

            <NuxtLink
              to="/kebijakan-privasi"
              class="group bg-civic-card rounded-xl border border-civic-line hover:border-civic-accent p-5 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
            >
              <div class="min-w-0">
                <p class="text-xs font-medium text-civic-muted">Halaman terkait</p>
                <p class="font-sans text-sm font-semibold text-civic-ink group-hover:text-civic-accent leading-snug mt-0.5">
                  Kebijakan Privasi
                </p>
              </div>
              <AppIcon name="arrow-right" class="text-xs text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </NuxtLink>
          </aside>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const rawBaseUrl = (config.public?.baseUrl as string) || "https://sinjaikab.go.id";
const baseUrl = rawBaseUrl.endsWith("/") ? rawBaseUrl.slice(0, -1) : rawBaseUrl;
const pageDescription =
  "Pernyataan aksesibilitas portal Pemkab Sinjai: fitur navigasi keyboard, widget bantu, keterbatasan berkas, dan kanal laporan.";

const tocItems = [
  { id: "komitmen", label: "Komitmen" },
  { id: "fitur-bantu", label: "Fitur Bantu" },
  { id: "keterbatasan", label: "Keterbatasan" },
  { id: "lapor-kendala", label: "Lapor Kendala" },
];

useSeoMeta({
  title: "Pernyataan Aksesibilitas",
  description: pageDescription,
  ogTitle: "Pernyataan Aksesibilitas - Pemerintah Kabupaten Sinjai",
  ogDescription: pageDescription,
  ogUrl: `${baseUrl}/aksesibilitas`,
  twitterTitle: "Pernyataan Aksesibilitas - Pemerintah Kabupaten Sinjai",
  twitterDescription: pageDescription,
});

useHead({
  script: [
    {
      key: "aksesibilitas-breadcrumb-jsonld",
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: `${baseUrl}/` },
          { "@type": "ListItem", position: 2, name: "Pernyataan Aksesibilitas", item: `${baseUrl}/aksesibilitas` },
        ],
      }).replace(/</g, "\\u003c"),
    },
  ],
});
</script>
