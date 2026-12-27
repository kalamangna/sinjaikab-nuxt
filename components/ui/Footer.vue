<template>
  <footer class="bg-civic-ink-soft text-civic-on-dark pt-14 md:pt-16 pb-[max(2rem,env(safe-area-inset-bottom))]">
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="grid md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12 md:mb-14">
        <!-- Brand & Alamat -->
        <div class="lg:col-span-4">
          <NuxtLink
            to="/"
            @click.prevent="handleNavClick('/')"
            class="inline-flex items-center gap-3 mb-5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-ink-soft"
          >
            <div class="bg-civic-paper p-1 rounded-lg shrink-0">
              <picture>
                <source srcset="/sinjai.webp" type="image/webp" />
                <img
                  src="/sinjai.png"
                  alt="Lambang Daerah Kabupaten Sinjai"
                  width="36"
                  height="36"
                  class="h-8 md:h-9 w-auto object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
            <div class="flex flex-col leading-none">
              <span class="font-display font-bold text-xl md:text-[22px] tracking-[-0.01em] text-white leading-none">
                Pemkab Sinjai
              </span>
              <span class="text-[11px] font-semibold text-civic-gold-accent uppercase tracking-[0.12em] mt-1">
                Portal Resmi
              </span>
            </div>
          </NuxtLink>

          <ul class="space-y-3 text-sm text-civic-on-dark/90 max-w-sm">
            <li class="flex items-start gap-2.5 leading-relaxed">
              <AppIcon name="location-dot" class="text-civic-sage-light mt-1 shrink-0 text-sm" />
              <span>
                Kantor Bupati Sinjai, Jl. Tanassang, Alehanuae, Sinjai Utara,
                Sinjai, Sulawesi Selatan 92615
              </span>
            </li>
            <li class="flex items-center gap-2.5">
              <AppIcon name="envelope" class="text-civic-sage-light shrink-0 text-sm" />
              <a
                href="mailto:info@sinjaikab.go.id"
                class="inline-flex items-center min-h-11 [@media(pointer:fine)]:min-h-0 text-civic-on-dark/90 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent"
              >
                info@sinjaikab.go.id
              </a>
            </li>
          </ul>
        </div>

        <!-- Tautan Cepat -->
        <nav aria-label="Tautan cepat" class="lg:col-span-4">
          <h2 class="text-xs font-semibold uppercase tracking-[0.12em] text-civic-gold-accent mb-4">
            Tautan Cepat
          </h2>
          <ul class="grid grid-cols-1 min-[360px]:grid-cols-2 gap-x-6 gap-y-0 [@media(pointer:fine)]:gap-y-3 text-sm">
            <li>
              <NuxtLink
                to="/informasi"
                class="inline-flex items-center min-h-11 [@media(pointer:fine)]:min-h-0 text-civic-on-dark/85 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent"
              >
                Informasi Publik
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="route.path === '/' ? '#kontak-darurat' : '/#kontak-darurat'"
                @click.prevent="handleNavClick('#kontak-darurat')"
                class="inline-flex items-center min-h-11 [@media(pointer:fine)]:min-h-0 text-civic-on-dark/85 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent"
              >
                Kontak Darurat
              </NuxtLink>
            </li>
            <li v-for="link in connectedPortals" :key="link.label">
              <a
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center min-h-11 [@media(pointer:fine)]:min-h-0 text-civic-on-dark/85 hover:text-white transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent"
              >
                {{ link.label }}<span class="sr-only"> (buka di tab baru)</span>
              </a>
            </li>
          </ul>
        </nav>

        <!-- Media Sosial -->
        <div class="md:col-span-2 lg:col-span-4 lg:flex lg:flex-col lg:items-end">
          <h2 class="text-xs font-semibold uppercase tracking-[0.12em] text-civic-gold-accent mb-4">
            Media Sosial
          </h2>
          <div class="flex flex-wrap lg:justify-end gap-2">
            <a
              v-for="social in socials"
              :key="social.label"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="w-11 h-11 [@media(pointer:fine)]:w-10 [@media(pointer:fine)]:h-10 rounded-lg border border-white/15 bg-white/5 text-civic-on-dark flex items-center justify-center hover:bg-civic-forest hover:border-civic-forest hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-ink-soft"
            >
              <span class="sr-only">{{ social.label }} Pemkab Sinjai (buka di tab baru)</span>
              <AppIcon :name="social.icon" class="text-base" />
            </a>
          </div>
        </div>
      </div>

      <div
        class="pt-6 border-t border-white/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs text-civic-on-dark/80"
      >
        <p class="font-mono tabular-nums text-civic-gold-accent">
          &copy; {{ currentYear }} Pemerintah Kabupaten Sinjai
        </p>
        <p class="text-civic-on-dark/80">
          Dinas Komunikasi, Informatika dan Persandian
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { handleNavClick } = useScrollTo();
const route = useRoute();

const currentYear = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  timeZone: "Asia/Makassar",
}).format(new Date());

const connectedPortals = [
  { label: "Humas Sinjai", href: "https://humas.sinjaikab.go.id/" },
  { label: "PPID Sinjai", href: "https://ppidkab.sinjaikab.go.id/" },
  { label: "Satu Data", href: "https://satudata.sinjaikab.go.id/" },
  { label: "Potensi Investasi", href: "https://potensi-investasi.sinjaikab.go.id/" },
  { label: "SP4N LAPOR", href: "https://lapor.go.id/" },
  { label: "JDIH Sinjai", href: "https://jdih.sinjaikab.go.id/" },
];

const socials = [
  { label: "Facebook", icon: "facebook-f", href: "https://www.facebook.com/FP.KabupatenSinjai" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/sinjaikab" },
  { label: "TikTok", icon: "tiktok", href: "https://www.tiktok.com/@pemkabsinjai" },
  { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/@SINJAITV" },
  { label: "X (Twitter)", icon: "x-twitter", href: "https://x.com/sinjaikab" },
];
</script>
