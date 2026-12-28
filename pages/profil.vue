<template>
  <div>
    <section class="bg-civic-band text-white border-b-2 border-civic-gold-accent print:bg-white print:text-civic-ink print:pt-4 print:pb-4 print:border-b print:border-civic-line pt-[calc(4rem+2rem+env(safe-area-inset-top))] md:pt-[calc(6.5rem+3rem+env(safe-area-inset-top))] pb-8 md:pb-12">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
        <Breadcrumbs
          theme="dark"
          :breadcrumbs="[
            { title: 'Beranda', url: '/' },
            { title: 'Profil Daerah' }
          ]"
        />
        <div class="max-w-2xl">
          <h1 class="font-display font-bold text-[1.75rem] min-[360px]:text-3xl sm:text-4xl md:text-5xl text-white print:text-civic-ink leading-[1.06] tracking-[-0.02em] mb-3.5 text-balance">
            Profil Daerah
          </h1>
          <div aria-hidden="true" class="w-14 h-[3px] bg-civic-gold-accent print:bg-civic-emerald mb-3.5"></div>
          <p class="text-civic-sage-light print:text-civic-muted text-sm sm:text-base md:text-lg leading-relaxed">
            Sejarah, wilayah, dan pimpinan Sinjai.
          </p>
        </div>
      </div>
    </section>

    <div class="bg-civic-paper print:bg-white pt-8 pb-12 md:py-12 print:py-6">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div class="print:hidden lg:hidden">
            <UiPageToc :items="tocItems" aria-label="Daftar isi profil daerah" collapsible />
          </div>

          <article class="lg:col-span-8 bg-civic-card rounded-xl border border-civic-line p-5 sm:p-8 md:p-10 print:border-0 print:p-0 print:rounded-none">
            <div class="space-y-10 text-sm sm:text-base text-civic-ink leading-relaxed">
              <!-- Sekilas Daerah -->
              <section
                id="sekilas"
                tabindex="-1"
                class="space-y-5 scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Sekilas Daerah
                </h2>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-px bg-civic-line border border-civic-line rounded-xl overflow-hidden">
                  <div v-for="stat in quickStats" :key="stat.label" class="bg-civic-surface-low print:bg-white px-3 py-3.5 sm:px-4">
                    <p class="font-mono font-semibold text-base min-[360px]:text-lg sm:text-xl text-civic-accent tabular-nums leading-tight whitespace-nowrap">
                      {{ stat.value }}<span v-if="stat.unit" class="text-xs font-sans font-medium text-civic-muted ml-1">{{ stat.unit }}</span>
                    </p>
                    <p class="text-xs text-civic-muted mt-1 leading-snug">
                      {{ stat.label }}
                    </p>
                  </div>
                </div>

                <dl class="divide-y divide-civic-line border-y border-civic-line text-sm">
                  <div
                    v-for="row in identityRows"
                    :key="row.label"
                    class="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                  >
                    <dt class="sm:col-span-4 font-medium text-civic-muted">
                      {{ row.label }}
                    </dt>
                    <dd class="sm:col-span-8 text-civic-ink">
                      {{ row.value }}
                    </dd>
                  </div>
                </dl>
              </section>

              <!-- Sejarah Singkat -->
              <section
                id="sejarah"
                tabindex="-1"
                class="space-y-3 max-w-[72ch] print:max-w-none scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Sejarah Singkat
                </h2>
                <p>
                  Sebelum menjadi daerah otonom, Sinjai tumbuh dari persekutuan kerajaan <em>Tellu Limpoe</em> di
                  pesisir dan <em>Pitu Limpoe</em> di dataran tinggi. Pemkab Sinjai memperingati Hari Jadi Sinjai
                  setiap <strong>27 Februari</strong>, mengacu pada Perjanjian Topekkong (Lamung Patue) tahun 1564
                  sesuai Perda Nomor 9 Tahun 1996.
                </p>
                <p>
                  Undang-Undang Nomor 29 Tahun 1959 (4 Juli 1959) membentuk Kabupaten Sinjai sebagai Daerah Tingkat II
                  di Sulawesi. Undang-Undang Nomor 128 Tahun 2024 (28 Oktober 2024) memperbarui dasar hukum tersebut.
                </p>
              </section>

              <!-- Geografis & Wilayah Administratif -->
              <section
                id="geografis"
                tabindex="-1"
                class="space-y-4 mt-8 pt-6 border-t border-civic-line scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Geografis dan Wilayah
                </h2>
                <p class="max-w-[72ch] print:max-w-none">
                  Kabupaten Sinjai berada di 5&deg;2&prime;56&Prime;&ndash;5&deg;21&prime;16&Prime; LS dan
                  119&deg;56&prime;30&Prime;&ndash;120&deg;25&prime;33&Prime; BT. Wilayahnya mencakup gugusan pulau
                  di Teluk Bone, pesisir, dataran rendah, dan pegunungan. BPS mencatat luas daratan
                  <strong>819,96 km&sup2;</strong> dalam <em>Kabupaten Sinjai Dalam Angka</em>.
                </p>

                <dl class="divide-y divide-civic-line border-y border-civic-line text-sm">
                  <div
                    v-for="border in borderRows"
                    :key="border.direction"
                    class="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                  >
                    <dt class="sm:col-span-4 font-medium text-civic-muted">
                      Batas {{ border.direction }}
                    </dt>
                    <dd class="sm:col-span-8 text-civic-ink">
                      {{ border.area }}
                    </dd>
                  </div>
                </dl>

                <div class="pt-1 print:break-inside-avoid">
                  <h3 class="font-sans text-sm font-semibold text-civic-ink mb-2.5">
                    Pembagian Administratif per Kecamatan
                  </h3>
                  <div class="overflow-x-auto border border-civic-line rounded-xl">
                    <table class="w-full text-[13px] sm:text-sm text-left border-collapse">
                      <caption class="sr-only">Jumlah kelurahan dan desa per kecamatan di Kabupaten Sinjai</caption>
                      <thead>
                        <tr class="bg-civic-surface print:bg-white border-b-2 border-civic-accent/80 text-civic-ink">
                          <th scope="col" class="px-2.5 sm:px-4 py-2.5 font-semibold">Kecamatan</th>
                          <th scope="col" class="px-2 sm:px-3 py-2.5 font-semibold text-right whitespace-nowrap">
                            <span aria-hidden="true" class="sm:hidden">Kel.</span>
                            <span class="sr-only sm:not-sr-only">Kelurahan</span>
                          </th>
                          <th scope="col" class="px-2 sm:px-3 py-2.5 font-semibold text-right whitespace-nowrap">Desa</th>
                          <th scope="col" class="px-2.5 sm:px-4 py-2.5 font-semibold text-right whitespace-nowrap">Total</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-civic-line">
                        <tr v-for="row in districtSummary" :key="row.name" class="bg-civic-card hover:bg-civic-paper/60 transition-colors">
                          <th scope="row" class="px-2.5 sm:px-4 py-2.5 font-normal text-civic-ink">
                            {{ row.name }}
                          </th>
                          <td class="px-2 sm:px-3 py-2.5 text-right font-mono tabular-nums text-civic-muted">
                            {{ row.kelurahan }}
                          </td>
                          <td class="px-2 sm:px-3 py-2.5 text-right font-mono tabular-nums text-civic-muted">
                            {{ row.desa }}
                          </td>
                          <td class="px-2.5 sm:px-4 py-2.5 text-right font-mono tabular-nums font-medium text-civic-ink">
                            {{ row.total }}
                          </td>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr class="bg-civic-surface-low print:bg-white border-t border-civic-line font-semibold text-civic-ink">
                          <th scope="row" class="px-2.5 sm:px-4 py-2.5">Jumlah</th>
                          <td class="px-2 sm:px-3 py-2.5 text-right font-mono tabular-nums">{{ totalKelurahan }}</td>
                          <td class="px-2 sm:px-3 py-2.5 text-right font-mono tabular-nums">{{ totalDesa }}</td>
                          <td class="px-2.5 sm:px-4 py-2.5 text-right font-mono tabular-nums">{{ totalKelurahan + totalDesa }}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                  <p class="mt-2.5 text-xs text-civic-muted">
                    Lihat daftar lengkap situs di direktori
                    <NuxtLink
                      to="/opd-wilayah"
                      class="font-semibold text-civic-accent hover:text-civic-accent-hover underline underline-offset-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
                    >
                      OPD &amp; Wilayah
                    </NuxtLink>.
                  </p>
                </div>
              </section>

              <!-- Lambang Daerah -->
              <section
                id="lambang"
                tabindex="-1"
                class="space-y-4 mt-8 pt-6 border-t border-civic-line scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none print:break-inside-avoid"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Lambang Daerah
                </h2>
                <div class="flex flex-col sm:flex-row gap-5 items-start">
                  <figure class="shrink-0 mx-auto sm:mx-0 w-36 sm:w-40 bg-civic-surface-low print:bg-white border border-civic-line rounded-xl p-4 flex flex-col items-center">
                    <picture class="block w-28 sm:w-full aspect-square">
                      <source type="image/webp" srcset="/sinjai.webp" />
                      <img
                        src="/sinjai.png"
                        alt="Lambang resmi Pemerintah Kabupaten Sinjai"
                        width="128"
                        height="128"
                        loading="lazy"
                        class="w-full h-full object-contain"
                      />
                    </picture>
                    <figcaption class="text-[11px] text-civic-muted text-center mt-2 leading-snug">
                      Perda No. 6/1974
                    </figcaption>
                  </figure>
                  <div class="space-y-2.5 text-sm sm:text-base min-w-0 max-w-[65ch] print:max-w-none">
                    <p>
                      Perda Nomor 6/PERDA/DPRD-1974 menetapkan lambang daerah berbentuk perisai bulat panjang dengan
                      rasio tinggi dan lebar <span class="font-mono tabular-nums">3 : 2</span>.
                    </p>
                    <ul class="list-disc pl-5 space-y-1.5 text-sm">
                      <li v-for="symbol in emblemMeanings" :key="symbol.element">
                        <strong>{{ symbol.element }}</strong>: {{ symbol.meaning }}
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <!-- Pimpinan Daerah -->
              <section
                id="pimpinan"
                tabindex="-1"
                class="space-y-4 mt-8 pt-6 border-t border-civic-line scroll-mt-[calc(4rem+1.5rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] focus:outline-none"
              >
                <h2 class="font-display text-2xl sm:text-[1.75rem] font-bold text-civic-ink tracking-[-0.015em]">
                  Pimpinan Daerah
                </h2>
                <div class="divide-y divide-civic-line border border-civic-line rounded-xl overflow-hidden">
                  <div
                    v-for="leader in leaders"
                    :key="leader.role"
                    class="p-4 sm:p-5 bg-civic-card flex flex-col gap-1.5 print:break-inside-avoid"
                  >
                    <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 class="font-sans text-sm sm:text-base font-bold text-civic-ink">
                        {{ leader.name }}
                      </h3>
                      <span v-if="leader.period" class="font-mono text-xs text-civic-muted tabular-nums">
                        {{ leader.period }}
                      </span>
                    </div>
                    <p class="text-xs font-semibold uppercase tracking-[0.06em] text-civic-accent">
                      {{ leader.role }}
                    </p>
                    <p class="text-sm text-civic-muted leading-relaxed mt-0.5 max-w-[68ch] print:max-w-none">
                      {{ leader.bio }}
                    </p>
                    <a
                      :href="leader.ppidUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="group print:hidden mt-1 inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-0 self-start text-xs font-semibold text-civic-accent hover:text-civic-accent-hover underline underline-offset-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
                    >
                      <span>Profil lengkap di PPID<span class="sr-only"> untuk {{ leader.role }} (buka di tab baru)</span></span>
                      <AppIcon name="arrow-up-right-from-square" class="text-[10px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </article>

          <aside class="print:hidden lg:col-span-4 lg:sticky lg:top-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] flex flex-col gap-4">
            <UiPageToc
              :items="tocItems"
              aria-label="Daftar isi profil daerah"
              class="hidden lg:block"
            />

            <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4">
              <NuxtLink
                to="/#visi-misi"
                class="group bg-civic-card rounded-xl border border-civic-line hover:border-civic-accent p-4 sm:p-5 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
              >
                <div class="min-w-0">
                  <p class="text-xs font-medium text-civic-muted">Arah pembangunan</p>
                  <p class="font-sans text-sm font-semibold text-civic-ink group-hover:text-civic-accent leading-snug mt-0.5">
                    Visi &amp; Misi 2025–2030
                  </p>
                </div>
                <AppIcon name="arrow-right" class="text-xs text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </NuxtLink>

              <NuxtLink
                to="/opd-wilayah"
                class="group bg-civic-card rounded-xl border border-civic-line hover:border-civic-accent p-4 sm:p-5 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
              >
                <div class="min-w-0">
                  <p class="text-xs font-medium text-civic-muted">Direktori resmi</p>
                  <p class="font-sans text-sm font-semibold text-civic-ink group-hover:text-civic-accent leading-snug mt-0.5">
                    OPD &amp; Wilayah ({{ totalOpd }} OPD, {{ totalKecamatan }} Kecamatan)
                  </p>
                </div>
                <AppIcon name="arrow-right" class="text-xs text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </NuxtLink>

              <a
                href="https://ppid.sinjaikab.go.id/profil/ppid"
                target="_blank"
                rel="noopener noreferrer"
                class="group bg-civic-card rounded-xl border border-civic-line hover:border-civic-accent p-4 sm:p-5 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
              >
                <div class="min-w-0">
                  <p class="text-xs font-medium text-civic-muted">Keterbukaan informasi</p>
                  <p class="font-sans text-sm font-semibold text-civic-ink group-hover:text-civic-accent leading-snug mt-0.5">
                    Profil PPID Kabupaten Sinjai<span class="sr-only"> (buka di tab baru)</span>
                  </p>
                </div>
                <AppIcon name="arrow-up-right-from-square" class="text-xs text-civic-accent shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { institutions } from "~/data/opd-wilayah";

const config = useRuntimeConfig();
const rawBaseUrl = (config.public?.baseUrl as string) || "https://sinjaikab.go.id";
const baseUrl = rawBaseUrl.endsWith("/") ? rawBaseUrl.slice(0, -1) : rawBaseUrl;
const pageDescription =
  "Profil resmi Kabupaten Sinjai: sejarah, letak geografis, 9 kecamatan, arti lambang daerah, dan pimpinan daerah.";

const kecamatanList = institutions
  .filter((item) => item.type === "kecamatan")
  .sort((a, b) => a.name.localeCompare(b.name, "id"));

const districtSummary = kecamatanList.map((kec) => {
  const kelurahan = institutions.filter(
    (item) => item.type === "kelurahan" && item.parentRegion === kec.name
  ).length;
  const desa = institutions.filter(
    (item) => item.type === "desa" && item.parentRegion === kec.name
  ).length;
  return {
    name: kec.name.replace(/^Kecamatan\s+/, ""),
    kelurahan,
    desa,
    total: kelurahan + desa,
  };
});

const totalOpd = institutions.filter((item) => item.type === "opd").length;
const totalKecamatan = kecamatanList.length;
const totalKelurahan = districtSummary.reduce((sum, row) => sum + row.kelurahan, 0);
const totalDesa = districtSummary.reduce((sum, row) => sum + row.desa, 0);

const quickStats = [
  { value: "819,96", unit: "km²", label: "Luas Daratan" },
  { value: String(totalKecamatan), unit: "", label: "Kecamatan" },
  { value: String(totalKelurahan), unit: "", label: "Kelurahan" },
  { value: String(totalDesa), unit: "", label: "Desa" },
];

const identityRows = [
  { label: "Ibu Kota", value: "Kecamatan Sinjai Utara" },
  { label: "Provinsi", value: "Sulawesi Selatan" },
  { label: "Julukan", value: "Butta Panrita Kitta" },
  { label: "Semboyan", value: "Sinjai Bersatu" },
  { label: "Hari Jadi", value: "27 Februari 1564 (Perda No. 9 Tahun 1996)" },
  { label: "Dasar Pembentukan", value: "UU Nomor 128 Tahun 2024" },
];

const borderRows = [
  { direction: "Utara", area: "Kabupaten Bone" },
  { direction: "Timur", area: "Teluk Bone" },
  { direction: "Selatan", area: "Kabupaten Bulukumba dan Kabupaten Bantaeng" },
  { direction: "Barat", area: "Kabupaten Gowa" },
];

const emblemMeanings = [
  {
    element: "Perisai bulat panjang berwarna hijau",
    meaning: "Benteng diri dari pengaruh buruk budaya luar. Warna hijau berarti kesuburan bumi Sinjai.",
  },
  {
    element: "Kuda berwarna putih",
    meaning: "Keperkasaan, ketekunan, dan kerja keras. Warna putih berarti niat yang suci dan jernih.",
  },
  {
    element: "Perahu berwarna kuning",
    meaning: "Transportasi laut masa lalu dan upaya warga meraih kesejahteraan.",
  },
  {
    element: "Simpul pita pada leher kuda",
    meaning: "Persatuan 5 kecamatan awal saat Kabupaten Sinjai berdiri.",
  },
  {
    element: "Pasak berwarna putih",
    meaning: "Ikatan warga di seluruh desa dan kelurahan.",
  },
];

const leaders = [
  {
    role: "Bupati Sinjai",
    name: "Dra. Hj. Ratnawati Arif, M.Si.",
    period: "2025–2030",
    bio: "Dilantik Presiden RI pada 20 Februari 2025. Pernah memimpin Bappeda dan BPKAD Kabupaten Sinjai.",
    ppidUrl: "https://ppid.sinjaikab.go.id/profil/bupati",
  },
  {
    role: "Wakil Bupati Sinjai",
    name: "Andi Mahyanto Mazda, S.H., M.H.",
    period: "2025–2030",
    bio: "Dilantik Presiden RI pada 20 Februari 2025. Berlatar belakang advokat dan konsultan hukum.",
    ppidUrl: "https://ppid.sinjaikab.go.id/profil/wakil-bupati",
  },
  {
    role: "Sekretaris Daerah",
    name: "Andi Jefrianto Asapa, S.Sos., M.Si.",
    period: "",
    bio: "Menjabat Kepala Dinas Pendidikan, Asisten Pemerintahan dan Kesra, serta Pj. Bupati Sinjai sebelum menjadi Sekda.",
    ppidUrl: "https://ppid.sinjaikab.go.id/profil/sekretaris-daerah",
  },
];

const tocItems = [
  { id: "sekilas", label: "Sekilas Daerah" },
  { id: "sejarah", label: "Sejarah Singkat" },
  { id: "geografis", label: "Geografis dan Wilayah" },
  { id: "lambang", label: "Lambang Daerah" },
  { id: "pimpinan", label: "Pimpinan Daerah" },
];

useSeoMeta({
  title: "Profil Daerah",
  description: pageDescription,
  ogTitle: "Profil Daerah - Pemerintah Kabupaten Sinjai",
  ogDescription: pageDescription,
  ogUrl: `${baseUrl}/profil`,
  twitterTitle: "Profil Daerah - Pemerintah Kabupaten Sinjai",
  twitterDescription: pageDescription,
});

useHead({
  script: [
    {
      key: "profil-breadcrumb-jsonld",
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: `${baseUrl}/` },
          { "@type": "ListItem", position: 2, name: "Profil Daerah", item: `${baseUrl}/profil` },
        ],
      }).replace(/</g, "\\u003c"),
    },
  ],
});
</script>
