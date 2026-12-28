<template>
  <div>
    <section class="bg-civic-forest text-white border-b-2 border-civic-gold-accent print:bg-white print:text-civic-ink print:pt-4 print:pb-4 print:border-b print:border-civic-line pt-[calc(4rem+2rem+env(safe-area-inset-top))] md:pt-[calc(6.5rem+3rem+env(safe-area-inset-top))] pb-8 md:pb-12">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
        <Breadcrumbs
          theme="dark"
          :breadcrumbs="[
            { title: 'Beranda', url: '/' },
            { title: 'Kebijakan Privasi' }
          ]"
        />
        <div class="max-w-2xl">
          <h1 class="font-display font-bold text-[1.75rem] min-[360px]:text-3xl sm:text-4xl md:text-5xl text-white print:text-civic-ink leading-[1.06] tracking-[-0.02em] mb-3.5 text-balance">
            Kebijakan Privasi
          </h1>
          <div aria-hidden="true" class="w-14 h-[3px] bg-civic-gold-accent print:bg-civic-emerald mb-3.5"></div>
          <p class="text-civic-sage-light print:text-civic-muted text-sm sm:text-base md:text-lg leading-relaxed">
            Data yang dicatat di situs ini.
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
                id="cakupan"
                tabindex="-1"
                class="space-y-2.5 scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Cakupan Portal
                </h2>
                <p>
                  Dinas Komunikasi, Informatika dan Persandian (Diskominfo-SP) Kabupaten Sinjai mengelola portal
                  <span class="font-mono text-[0.92em]">sinjaikab.go.id</span>. Anda dapat membaca informasi dan
                  mengunduh dokumen tanpa membuat akun, mengisi formulir pendaftaran, atau mengunggah berkas.
                </p>
              </section>

              <section
                id="data-kunjungan"
                tabindex="-1"
                class="space-y-3 scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Data Kunjungan
                </h2>
                <ul class="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Google Analytics</strong>: aktif pada halaman beranda setelah Anda berinteraksi atau
                    menunggu 5 detik. Layanan ini mencatat jumlah kunjungan secara keseluruhan menggunakan cookie
                    bawaan Google.
                  </li>
                  <li>
                    <strong>Vercel Analytics</strong>: mencatat jumlah kunjungan dan kecepatan muat halaman tanpa
                    mengumpulkan nama, email, atau identitas pribadi.
                  </li>
                </ul>
              </section>

              <section
                id="widget-aksesibilitas"
                tabindex="-1"
                class="space-y-3 scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Widget Aksesibilitas
                </h2>
                <p>
                  Widget aksesibilitas di sudut kiri bawah layar hanya mencatat penggunaan fitur tanpa identitas pribadi,
                  yaitu:
                </p>
                <ul class="list-disc pl-5 space-y-1.5">
                  <li>Nama situs dan halaman yang dibuka.</li>
                  <li>Tindakan pada widget (tampilan halaman, pembukaan panel, pemilihan fitur, dan pengaturan ulang).</li>
                  <li>Fitur yang dipilih beserta nilainya (huruf disleksia, kontras, ukuran huruf, jarak teks, sorot tautan, ukuran kursor, atau jeda animasi) dan waktu kejadian.</li>
                </ul>
                <p class="text-civic-muted text-sm">
                  Kami tidak merekam alamat IP, nama, email, kata sandi, atau isi kolom pencarian Anda.
                </p>
              </section>

              <section
                id="situs-eksternal"
                tabindex="-1"
                class="space-y-2.5 scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Situs Eksternal
                </h2>
                <p>
                  Tautan ke PPID, Satu Data, Humas Sinjai, Potensi Investasi, MPP Online, SP4N LAPOR, serta situs OPD,
                  kecamatan, kelurahan, dan desa dikelola secara terpisah. Pengelolaan data di situs tersebut mengikuti
                  kebijakan masing-masing.
                </p>
              </section>

              <section
                id="kontak-pengelola"
                tabindex="-1"
                class="space-y-2.5 pt-6 border-t border-civic-line scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Kontak Pengelola
                </h2>
                <p>
                  Untuk pertanyaan seputar data atau privasi pada situs ini, kirim email ke
                  <a
                    href="mailto:info@sinjaikab.go.id"
                    class="font-semibold text-civic-emerald hover:text-civic-forest underline underline-offset-4 break-words print:text-civic-ink print:no-underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
                  >
                    info@sinjaikab.go.id
                  </a>
                  atau kunjungi Kantor Bupati Sinjai, Jl. Tanassang, Kel. Alehanuae, Kec. Sinjai Utara, Kab. Sinjai,
                  Sulawesi Selatan 92615.
                </p>
              </section>
            </div>
          </article>

          <aside class="print:hidden lg:col-span-4 lg:sticky lg:top-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] flex flex-col gap-4">
            <nav
              aria-label="Daftar isi kebijakan privasi"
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
              to="/aksesibilitas"
              class="group bg-white rounded-xl border border-civic-line hover:border-civic-emerald p-5 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
            >
              <div class="min-w-0">
                <p class="text-xs font-medium text-civic-muted">Halaman terkait</p>
                <p class="font-sans text-sm font-semibold text-civic-ink group-hover:text-civic-emerald leading-snug mt-0.5">
                  Pernyataan Aksesibilitas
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
  "Kebijakan privasi Pemkab Sinjai: cakupan layanan, analitik kunjungan, dan telemetri tanpa identitas widget aksesibilitas.";

const tocItems = [
  { id: "cakupan", label: "Cakupan Portal" },
  { id: "data-kunjungan", label: "Data Kunjungan" },
  { id: "widget-aksesibilitas", label: "Widget Aksesibilitas" },
  { id: "situs-eksternal", label: "Situs Eksternal" },
  { id: "kontak-pengelola", label: "Kontak Pengelola" },
];

useSeoMeta({
  title: "Kebijakan Privasi",
  description: pageDescription,
  ogTitle: "Kebijakan Privasi - Pemerintah Kabupaten Sinjai",
  ogDescription: pageDescription,
  ogUrl: `${baseUrl}/kebijakan-privasi`,
  twitterTitle: "Kebijakan Privasi - Pemerintah Kabupaten Sinjai",
  twitterDescription: pageDescription,
});
</script>
