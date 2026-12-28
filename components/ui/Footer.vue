<template>
  <footer class="bg-civic-ink-soft text-civic-on-dark border-t-2 border-civic-gold-accent print:bg-white print:text-civic-ink print:border-t print:border-civic-line pt-14 md:pt-16 print:pt-6 pb-[max(5rem,calc(4.5rem+env(safe-area-inset-bottom)))] 2xl:pb-[max(2rem,env(safe-area-inset-bottom))] print:pb-4">
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
      <div class="grid md:grid-cols-2 lg:grid-cols-12 print:block gap-10 lg:gap-8 mb-12 md:mb-14 print:mb-6">
        <!-- Brand & Alamat -->
        <div class="lg:col-span-4">
          <NuxtLink
            to="/"
            @click.prevent="handleNavClick('/')"
            class="print:hidden inline-flex items-center mb-5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-civic-ink-soft"
          >
            <UiBrandMark variant="dark" loading="lazy" />
          </NuxtLink>

          <ul class="space-y-3 text-sm text-civic-on-dark/90 print:text-civic-muted max-w-sm print:max-w-none">
            <li class="flex items-start gap-2.5 leading-relaxed">
              <AppIcon name="location-dot" class="text-civic-sage-light print:text-civic-emerald mt-1 shrink-0 text-sm" />
              <span>
                Kantor Bupati Sinjai, Jl. Tanassang, Kel. Alehanuae, Kec. Sinjai Utara,
                Kab. Sinjai, Sulawesi Selatan 92615
              </span>
            </li>
            <li class="flex items-center gap-2.5">
              <AppIcon name="envelope" class="text-civic-sage-light print:text-civic-emerald shrink-0 text-sm" />
              <a
                href="mailto:info@sinjaikab.go.id"
                class="inline-flex items-center min-h-11 [@media(pointer:fine)]:min-h-0 break-all sm:break-normal text-civic-on-dark/90 print:text-civic-ink hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright"
              >
                info@sinjaikab.go.id
              </a>
            </li>
          </ul>
        </div>

        <!-- Tautan Cepat (Portal Eksternal) -->
        <nav aria-label="Tautan cepat" class="print:hidden lg:col-span-4">
          <h2 class="text-xs font-semibold uppercase tracking-[0.12em] text-civic-gold-bright pb-2.5 mb-4 border-b border-white/15">
            Tautan Cepat
          </h2>
          <ul class="grid grid-cols-1 min-[360px]:grid-cols-2 gap-x-6 gap-y-0 [@media(pointer:fine)]:gap-y-2.5 text-sm">
            <li v-for="link in connectedPortals" :key="link.label">
              <a
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 min-h-11 [@media(pointer:fine)]:min-h-0 text-civic-on-dark/85 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright"
              >
                <span>{{ link.label }}<span class="sr-only"> (buka di tab baru)</span></span>
                <AppIcon name="arrow-up-right-from-square" class="text-[10px] opacity-70 shrink-0" />
              </a>
            </li>
          </ul>
        </nav>

        <!-- Media Sosial -->
        <div class="print:hidden md:col-span-2 lg:col-span-4 lg:flex lg:flex-col lg:items-end">
          <h2 class="text-xs font-semibold uppercase tracking-[0.12em] text-civic-gold-bright pb-2.5 mb-4 border-b border-white/15 w-full lg:max-w-[260px] lg:text-right">
            Media Sosial
          </h2>
          <div class="flex flex-wrap lg:justify-end gap-2">
            <a
              v-for="social in socials"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="w-11 h-11 [@media(pointer:fine)]:w-10 [@media(pointer:fine)]:h-10 rounded-lg border border-white/25 bg-white/5 text-civic-on-dark flex items-center justify-center hover:bg-civic-gold-accent hover:border-civic-gold-accent hover:text-civic-on-gold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright focus-visible:ring-offset-2 focus-visible:ring-offset-civic-ink-soft"
            >
              <span class="sr-only">{{ social.label }} Pemkab Sinjai (buka di tab baru)</span>
              <AppIcon :name="social.icon" class="text-base" />
            </a>
          </div>
        </div>
      </div>

      <div
        class="pt-6 border-t border-white/20 print:border-civic-line flex flex-col md:flex-row print:flex-row justify-between items-start md:items-center print:items-center gap-4 text-xs text-civic-on-dark/80 print:text-civic-muted"
      >
        <div class="space-y-1">
          <p class="font-mono font-semibold tabular-nums text-civic-gold-bright print:text-civic-ink">
            &copy; {{ currentYear }} Pemerintah Kabupaten Sinjai
          </p>
          <p class="text-civic-on-dark/75 print:text-civic-muted">
            Dikelola oleh Dinas Komunikasi, Informatika dan Persandian
          </p>
        </div>
        <nav aria-label="Informasi dan kebijakan" class="print:hidden flex flex-wrap items-center gap-x-5 gap-y-0 [@media(pointer:fine)]:gap-y-1 shrink-0">
          <NuxtLink
            to="/kontak"
            :aria-current="route.path === '/kontak' ? 'page' : undefined"
            class="inline-flex items-center min-h-11 [@media(pointer:fine)]:min-h-0 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright"
            :class="route.path === '/kontak' ? 'text-white decoration-white font-semibold' : 'text-civic-on-dark/90'"
          >
            Kontak Resmi
          </NuxtLink>
          <NuxtLink
            to="/kebijakan-privasi"
            :aria-current="route.path === '/kebijakan-privasi' ? 'page' : undefined"
            class="inline-flex items-center min-h-11 [@media(pointer:fine)]:min-h-0 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright"
            :class="route.path === '/kebijakan-privasi' ? 'text-white decoration-white font-semibold' : 'text-civic-on-dark/90'"
          >
            Kebijakan Privasi
          </NuxtLink>
          <NuxtLink
            to="/aksesibilitas"
            :aria-current="route.path === '/aksesibilitas' ? 'page' : undefined"
            class="inline-flex items-center min-h-11 [@media(pointer:fine)]:min-h-0 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-bright"
            :class="route.path === '/aksesibilitas' ? 'text-white decoration-white font-semibold' : 'text-civic-on-dark/90'"
          >
            Aksesibilitas
          </NuxtLink>
        </nav>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { socialLinks as socials } from "~/data/socials";

const route = useRoute();
const { handleNavClick } = useScrollTo();

const currentYear = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  timeZone: "Asia/Makassar",
}).format(new Date());

const connectedPortals = [
  // Layanan & pengaduan
  { label: "MPP Online", href: "https://mpp-online.sinjaikab.go.id/" },
  { label: "SP4N LAPOR", href: "https://lapor.go.id/" },
  // Bantuan sosial
  { label: "Cek Bansos", href: "https://cekbansos.kemensos.go.id/" },
  { label: "Perlinsos", href: "https://perlinsos.kemensos.go.id/" },
  // Informasi & data
  { label: "Humas Sinjai", href: "https://humas.sinjaikab.go.id/" },
  { label: "Satu Data", href: "https://satudata.sinjaikab.go.id/" },
  // Investasi & rujukan provinsi
  { label: "Potensi Investasi", href: "https://potensi-investasi.sinjaikab.go.id/" },
  { label: "Pemprov Sulsel", href: "https://sulselprov.go.id/" },
];
</script>
