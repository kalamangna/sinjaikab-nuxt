<template>
  <div>
    <section class="bg-civic-forest text-white border-b-2 border-civic-gold-accent print:bg-white print:text-civic-ink print:pt-4 print:pb-4 print:border-b print:border-civic-line pt-[calc(4rem+2rem+env(safe-area-inset-top))] md:pt-[calc(6.5rem+3rem+env(safe-area-inset-top))] pb-8 md:pb-12">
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
          <article class="lg:col-span-8 bg-white rounded-xl border border-civic-line p-5 sm:p-8 md:p-10 print:border-0 print:p-0 print:rounded-none">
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
                  Pemerintah Kabupaten Sinjai merancang <span class="font-mono text-[0.92em]">sinjaikab.go.id</span> agar
                  mudah dibuka melalui ponsel, komputer, keyboard, dan pembaca layar, dengan mengacu pada standar
                  aksesibilitas web (WCAG AA).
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
                    Tautan pintas <em>Lewati ke konten utama</em> serta susunan halaman yang jelas agar mudah dipindai
                    pembaca layar.
                  </li>
                  <li>
                    Menu, pencarian, tabel, dan pilihan filter dapat dioperasikan dengan keyboard (tombol
                    <span class="font-mono text-[0.92em]">Tab</span>, <span class="font-mono text-[0.92em]">Enter</span>,
                    <span class="font-mono text-[0.92em]">Space</span>, panah, dan
                    <span class="font-mono text-[0.92em]">Escape</span>) dengan garis fokus terlihat jelas.
                  </li>
                  <li>
                    Kontras teks dan tombol mengacu pada standar WCAG AA, serta animasi berkurang otomatis bila Anda
                    mengaktifkan pengaturan kurangi animasi di perangkat.
                  </li>
                  <li>
                    Widget aksesibilitas di sudut kiri bawah layar menyediakan pilihan huruf disleksia, kontras, ukuran
                    huruf, jarak teks, sorot tautan, ukuran kursor, dan jeda animasi.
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
                    Sebagian berkas PDF atau hasil pindaian di arsip PPID dan Google Drive mungkin belum dapat dibaca
                    utuh oleh pembaca layar.
                  </li>
                  <li>
                    Situs eksternal yang ditautkan (Humas Sinjai, Satu Data, Potensi Investasi, MPP Online, SP4N LAPOR,
                    serta situs OPD dan desa) dikelola terpisah sehingga kemudahan aksesnya dapat berbeda.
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
                  Jika Anda kesulitan membuka halaman atau membaca dokumen, kirimkan tautan halaman, perangkat dan
                  peramban yang dipakai, serta kendala yang ditemui ke
                  <a
                    href="mailto:info@sinjaikab.go.id"
                    class="font-semibold text-civic-emerald hover:text-civic-forest underline underline-offset-4 break-words print:text-civic-ink print:no-underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
                  >
                    info@sinjaikab.go.id
                  </a>.
                </p>
              </section>
            </div>
          </article>

          <aside class="print:hidden lg:col-span-4 lg:sticky lg:top-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] flex flex-col gap-4">
            <nav
              aria-label="Daftar isi pernyataan aksesibilitas"
              class="bg-white rounded-xl border border-civic-line overflow-hidden"
            >
              <div class="bg-civic-surface border-b-2 border-civic-emerald/80 px-5 py-3.5">
                <h2 class="font-sans text-sm font-semibold text-civic-ink">
                  Isi Halaman
                </h2>
              </div>
              <ul class="divide-y divide-civic-line text-sm">
                <li v-for="section in tocItems" :key="section.id">
                  <a
                    :href="`#${section.id}`"
                    class="group min-h-11 [@media(pointer:fine)]:min-h-10 px-5 py-2.5 flex items-center justify-between gap-2 text-civic-ink hover:bg-civic-paper hover:text-civic-emerald transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-emerald"
                  >
                    <span>{{ section.label }}</span>
                    <AppIcon name="arrow-right" class="text-[10px] text-civic-muted group-hover:text-civic-emerald shrink-0 transition-[transform,color] duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                  </a>
                </li>
              </ul>
            </nav>

            <NuxtLink
              to="/kebijakan-privasi"
              class="group bg-white rounded-xl border border-civic-line hover:border-civic-emerald p-5 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
            >
              <div class="min-w-0">
                <p class="text-xs font-medium text-civic-muted">Halaman terkait</p>
                <p class="font-sans text-sm font-semibold text-civic-ink group-hover:text-civic-emerald leading-snug mt-0.5">
                  Kebijakan Privasi
                </p>
              </div>
              <AppIcon name="arrow-right" class="text-xs text-civic-emerald shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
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
</script>
