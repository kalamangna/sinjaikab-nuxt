<template>
  <div>
    <section class="bg-civic-band text-white border-b-2 border-civic-gold-accent print:bg-white print:text-civic-ink print:pt-4 print:pb-4 print:border-b print:border-civic-line pt-[calc(4rem+2rem+env(safe-area-inset-top))] md:pt-[calc(6.5rem+3rem+env(safe-area-inset-top))] pb-8 md:pb-12">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
        <Breadcrumbs
          theme="dark"
          :breadcrumbs="[
            { title: 'Beranda', url: '/' },
            { title: 'Kontak Resmi' }
          ]"
        />
        <div class="max-w-2xl">
          <h1 class="font-display font-bold text-[1.75rem] min-[360px]:text-3xl sm:text-4xl md:text-5xl text-white print:text-civic-ink leading-[1.06] tracking-[-0.02em] mb-3.5 text-balance">
            Kontak Resmi
          </h1>
          <div aria-hidden="true" class="w-14 h-[3px] bg-civic-gold-accent print:bg-civic-emerald mb-3.5"></div>
          <p class="text-civic-sage-light print:text-civic-muted text-sm sm:text-base md:text-lg leading-relaxed">
            Alamat, email, dan jam layanan.
          </p>
        </div>
      </div>
    </section>

    <div class="bg-civic-paper print:bg-white pt-8 pb-12 md:py-12 print:py-6">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div class="print:hidden lg:hidden">
            <UiPageToc :items="tocItems" aria-label="Daftar isi kontak resmi" collapsible />
          </div>

          <article class="lg:col-span-8 bg-civic-card rounded-xl border border-civic-line p-5 sm:p-8 md:p-10 print:border-0 print:p-0 print:rounded-none">
            <div class="text-sm sm:text-base text-civic-ink leading-relaxed">
              <!-- Kantor Bupati & Sekretariat Daerah -->
              <section
                id="kantor-bupati"
                tabindex="-1"
                class="space-y-4 scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <div class="space-y-1">
                  <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                    Kantor Bupati &amp; Sekretariat Daerah
                  </h2>
                  <p class="text-sm text-civic-muted max-w-[68ch] print:max-w-none">
                    Untuk surat resmi dan urusan administrasi umum.
                  </p>
                </div>

                <dl class="divide-y divide-civic-line border-y border-civic-line text-sm">
                  <div class="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt class="sm:col-span-4 font-medium text-civic-muted">Alamat</dt>
                    <dd class="sm:col-span-8 text-civic-ink leading-relaxed">
                      Kompleks Perkantoran Pemerintah Daerah Kabupaten Sinjai, Jl. Tanassang, Kel. Alehanuae,
                      Kec. Sinjai Utara, Kab. Sinjai, Sulawesi Selatan 92615
                    </dd>
                  </div>
                  <div class="pt-3 pb-1 sm:py-1 [@media(pointer:fine)]:sm:py-3 grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-4 items-center">
                    <dt class="sm:col-span-4 font-medium text-civic-muted">Email Resmi</dt>
                    <dd class="sm:col-span-8">
                      <a
                        href="mailto:info@sinjaikab.go.id"
                        class="inline-flex items-center min-h-11 [@media(pointer:fine)]:min-h-0 break-all sm:break-normal font-semibold text-civic-accent hover:text-civic-accent-hover underline underline-offset-4 print:text-civic-ink print:no-underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
                      >
                        info@sinjaikab.go.id
                      </a>
                    </dd>
                  </div>
                  <div class="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <dt class="sm:col-span-4 font-medium text-civic-muted">Jam Layanan</dt>
                    <dd class="sm:col-span-8 space-y-1 text-civic-ink">
                      <p>
                        Senin&ndash;Kamis:
                        <span class="font-mono font-medium tabular-nums">08.00&ndash;16.00 WITA</span>
                      </p>
                      <p>
                        Jumat: Kerja dari rumah (OPD layanan langsung seperti kesehatan, kependudukan, dan perizinan tetap buka)
                      </p>
                    </dd>
                  </div>
                </dl>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Kantor+Bupati+Sinjai+Jl.+Tanassang+Sinjai+Utara"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group print:hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-11 [@media(pointer:fine)]:min-h-10 px-4 rounded-lg border border-civic-accent text-xs font-semibold uppercase tracking-[0.06em] text-civic-accent hover:bg-civic-emerald hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
                >
                  <AppIcon name="location-dot" class="text-xs" />
                  <span>Peta Kantor Bupati<span class="sr-only"> (buka di tab baru)</span></span>
                  <AppIcon name="arrow-up-right-from-square" class="text-[10px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                </a>
              </section>

              <!-- PPID & Diskominfo-SP -->
              <section
                id="ppid-diskominfo"
                tabindex="-1"
                class="space-y-4 mt-8 pt-6 border-t border-civic-line scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <div class="space-y-1">
                  <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                    PPID &amp; Diskominfo-SP
                  </h2>
                  <p class="text-sm text-civic-muted max-w-[68ch] print:max-w-none leading-relaxed">
                    Lihat kontak dan layanan informasi publik terbaru di situs resmi PPID.
                  </p>
                </div>

                <div class="print:hidden flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href="https://ppid.sinjaikab.go.id/profil/ppid"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-11 [@media(pointer:fine)]:min-h-10 px-4 rounded-lg border border-civic-accent text-xs font-semibold uppercase tracking-[0.06em] text-civic-accent hover:bg-civic-emerald hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
                  >
                    <span>Kontak &amp; Profil PPID<span class="sr-only"> (buka di tab baru)</span></span>
                    <AppIcon name="arrow-up-right-from-square" class="text-[10px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                  </a>
                  <a
                    href="https://ppid.sinjaikab.go.id/laporan/permohonan"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-11 [@media(pointer:fine)]:min-h-10 px-4 rounded-lg bg-civic-emerald hover:bg-civic-band text-white text-xs font-semibold uppercase tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
                  >
                    <span>Ajukan Permohonan Informasi<span class="sr-only"> (buka di tab baru)</span></span>
                    <AppIcon name="arrow-up-right-from-square" class="text-[10px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                  </a>
                </div>
                <p class="hidden print:block text-sm text-civic-ink font-mono">
                  https://ppid.sinjaikab.go.id/profil/ppid
                </p>
              </section>

              <!-- Pengaduan & Layanan Darurat -->
              <section
                id="pengaduan"
                tabindex="-1"
                class="space-y-4 mt-8 pt-6 border-t border-civic-line scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <div class="space-y-1">
                  <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                    Pengaduan &amp; Darurat
                  </h2>
                  <p class="text-sm text-civic-muted max-w-[68ch] print:max-w-none">
                    Kirim aduan layanan lewat SP4N LAPOR. Untuk keadaan darurat, buka Kontak Darurat.
                  </p>
                </div>

                <div class="divide-y divide-civic-line border border-civic-line rounded-xl overflow-hidden">
                  <a
                    href="https://lapor.go.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group p-4 sm:p-5 bg-civic-card hover:bg-civic-surface-low flex items-center justify-between gap-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
                  >
                    <div class="min-w-0">
                      <h3 class="font-sans text-sm sm:text-base font-semibold text-civic-ink group-hover:text-civic-accent leading-snug">
                        SP4N LAPOR<span class="sr-only"> (buka di tab baru)</span>
                      </h3>
                      <p class="text-xs sm:text-sm text-civic-muted mt-0.5 leading-relaxed">
                        Sampaikan keluhan atau usulan layanan ke sistem pengaduan nasional.
                      </p>
                    </div>
                    <AppIcon name="arrow-up-right-from-square" class="print:hidden text-xs text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                  </a>

                  <NuxtLink
                    to="/#kontak-darurat"
                    class="group p-4 sm:p-5 bg-civic-card hover:bg-civic-surface-low flex items-center justify-between gap-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-danger"
                  >
                    <div class="min-w-0">
                      <h3 class="font-sans text-sm sm:text-base font-semibold text-civic-danger leading-snug">
                        Kontak Darurat
                      </h3>
                      <p class="text-xs sm:text-sm text-civic-muted mt-0.5 leading-relaxed">
                        Polres 110, PSC 119, Pemadam Kebakaran, TRC BPBD, dan PLN.
                      </p>
                    </div>
                    <AppIcon name="arrow-right" class="print:hidden text-xs text-civic-danger shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                  </NuxtLink>
                </div>
              </section>

              <!-- Media Sosial Resmi -->
              <section
                id="media-sosial"
                tabindex="-1"
                class="space-y-4 mt-8 pt-6 border-t border-civic-line scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Media Sosial Resmi
                </h2>
                <ul class="grid grid-cols-1 sm:grid-cols-2 print:block gap-px print:gap-0 print:divide-y print:divide-civic-line bg-civic-line print:bg-white border border-civic-line rounded-xl overflow-hidden">
                  <li
                    v-for="(social, index) in socials"
                    :key="social.label"
                    class="bg-civic-card"
                    :class="index === socials.length - 1 && socials.length % 2 === 1 ? 'sm:col-span-2' : ''"
                  >
                    <a
                      :href="social.href"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="group min-h-11 px-4 py-3 flex items-center justify-between gap-3 hover:bg-civic-surface-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
                    >
                      <span class="inline-flex items-center gap-3 min-w-0">
                        <AppIcon :name="social.icon" class="text-base text-civic-accent shrink-0" />
                        <span class="min-w-0">
                          <span class="block text-sm font-semibold text-civic-ink group-hover:text-civic-accent leading-tight">
                            {{ social.label }}<span class="sr-only"> (buka di tab baru)</span>
                          </span>
                          <span class="block font-mono text-xs text-civic-muted truncate mt-0.5">
                            {{ social.handle }}
                          </span>
                        </span>
                      </span>
                      <AppIcon name="arrow-up-right-from-square" class="print:hidden text-[10px] text-civic-muted group-hover:text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                    </a>
                  </li>
                </ul>
              </section>
            </div>
          </article>

          <aside class="print:hidden lg:col-span-4 lg:sticky lg:top-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] flex flex-col gap-4">
            <UiPageToc
              :items="tocItems"
              aria-label="Daftar isi kontak resmi"
              class="hidden lg:block"
            />

            <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4">
              <a
                href="https://ppid.sinjaikab.go.id/laporan/survei"
                target="_blank"
                rel="noopener noreferrer"
                class="group bg-civic-card rounded-xl border border-civic-line hover:border-civic-accent p-4 sm:p-5 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
              >
                <div class="min-w-0">
                  <p class="text-xs font-medium text-civic-muted">Evaluasi layanan</p>
                  <p class="font-sans text-sm font-semibold text-civic-ink group-hover:text-civic-accent leading-snug mt-0.5">
                    Survei Kepuasan Masyarakat<span class="sr-only"> (buka di tab baru)</span>
                  </p>
                </div>
                <AppIcon name="arrow-up-right-from-square" class="text-xs text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
              </a>

              <NuxtLink
                to="/opd-wilayah"
                class="group bg-civic-card rounded-xl border border-civic-line hover:border-civic-accent p-4 sm:p-5 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
              >
                <div class="min-w-0">
                  <p class="text-xs font-medium text-civic-muted">Daftar situs resmi</p>
                  <p class="font-sans text-sm font-semibold text-civic-ink group-hover:text-civic-accent leading-snug mt-0.5">
                    OPD &amp; Wilayah
                  </p>
                </div>
                <AppIcon name="arrow-right" class="text-xs text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </NuxtLink>

              <NuxtLink
                to="/profil"
                class="group bg-civic-card rounded-xl border border-civic-line hover:border-civic-accent p-4 sm:p-5 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
              >
                <div class="min-w-0">
                  <p class="text-xs font-medium text-civic-muted">Sejarah &amp; pimpinan</p>
                  <p class="font-sans text-sm font-semibold text-civic-ink group-hover:text-civic-accent leading-snug mt-0.5">
                    Profil Daerah
                  </p>
                </div>
                <AppIcon name="arrow-right" class="text-xs text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </NuxtLink>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { socialLinks as socials } from "~/data/socials";

const config = useRuntimeConfig();
const rawBaseUrl = (config.public?.baseUrl as string) || "https://sinjaikab.go.id";
const baseUrl = rawBaseUrl.endsWith("/") ? rawBaseUrl.slice(0, -1) : rawBaseUrl;
const pageDescription =
  "Kontak resmi Pemkab Sinjai: alamat Kantor Bupati, email, jam layanan WITA, PPID Diskominfo-SP, dan media sosial.";

const tocItems = [
  { id: "kantor-bupati", label: "Kantor Bupati & Setda" },
  { id: "ppid-diskominfo", label: "PPID & Diskominfo-SP" },
  { id: "pengaduan", label: "Pengaduan & Darurat" },
  { id: "media-sosial", label: "Media Sosial Resmi" },
];

useSeoMeta({
  title: "Kontak Resmi",
  description: pageDescription,
  ogTitle: "Kontak Resmi - Pemerintah Kabupaten Sinjai",
  ogDescription: pageDescription,
  ogUrl: `${baseUrl}/kontak`,
  twitterTitle: "Kontak Resmi - Pemerintah Kabupaten Sinjai",
  twitterDescription: pageDescription,
});

useHead({
  script: [
    {
      key: "kontak-jsonld",
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Beranda", item: `${baseUrl}/` },
              { "@type": "ListItem", position: 2, name: "Kontak Resmi", item: `${baseUrl}/kontak` },
            ],
          },
          {
            "@type": "ContactPage",
            url: `${baseUrl}/kontak`,
            name: "Kontak Resmi Pemerintah Kabupaten Sinjai",
            description: pageDescription,
            mainEntity: {
              "@id": `${baseUrl}#organization`,
            },
          },
        ],
      }).replace(/</g, "\\u003c"),
    },
  ],
});
</script>
