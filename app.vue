<script lang="ts" setup>
import { DARK_THEME_COLOR, LIGHT_THEME_COLOR, THEME_INIT_SCRIPT } from "~/composables/useTheme";

const config = useRuntimeConfig();
const route = useRoute();
const { isDark, syncFromDom, listenToStorage } = useTheme();

let stopStorageListener: (() => void) | null = null;
onMounted(() => {
  syncFromDom();
  stopStorageListener = listenToStorage();
});
onBeforeUnmount(() => {
  stopStorageListener?.();
  stopStorageListener = null;
});

const themeColor = computed(() => (isDark.value ? DARK_THEME_COLOR : LIGHT_THEME_COLOR));

const isAdminRoute = computed(() => route.path.startsWith("/admin"));

const defaultTitle = "Pemerintah Kabupaten Sinjai";
const defaultDescription =
  "Portal resmi Pemkab Sinjai: berita daerah, dokumen PPID, daftar OPD & wilayah, layanan publik, investasi, dan kontak darurat.";
const robotsMeta = computed(() =>
  isAdminRoute.value
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large"
);
const rawBaseUrl = (config.public.baseUrl as string) || "https://sinjaikab.go.id";
const baseUrl = rawBaseUrl.endsWith("/") ? rawBaseUrl.slice(0, -1) : rawBaseUrl;
const imageUrl = `${baseUrl}/og-sinjai.jpg`;

const canonicalUrl = computed(() => {
  const path = route.path === "/" ? "/" : route.path;
  return `${baseUrl}${path}`;
});

useHead({
  titleTemplate: (titleChunk?: string) => {
    if (
      !titleChunk ||
      titleChunk === defaultTitle
    ) {
      return defaultTitle;
    }
    if (titleChunk.includes(defaultTitle)) {
      return titleChunk;
    }
    return `${titleChunk} - ${defaultTitle}`;
  },
  title: defaultTitle,
  meta: [
    { name: "description", content: defaultDescription },
    {
      name: "keywords",
      content:
        "pemerintah kabupaten sinjai, pemkab sinjai, sinjaikab, bupati sinjai, diskominfo sinjai, portal sinjai, layanan publik sinjai, sulawesi selatan",
    },
    { name: "author", content: "Diskominfo-SP Kabupaten Sinjai" },
    { name: "robots", content: robotsMeta },
    { name: "theme-color", content: themeColor },
    // Local SEO & Geotagging (WebGIS resmi Pemkab Sinjai)
    { name: "geo.region", content: "ID-SN" },
    { name: "geo.placename", content: "Kabupaten Sinjai" },
    { name: "geo.position", content: "-5.120203;120.235233" },
    { name: "ICBM", content: "-5.120203, 120.235233" },
    // Open Graph
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "id_ID" },
    { property: "og:site_name", content: "Pemerintah Kabupaten Sinjai" },
    { property: "og:url", content: canonicalUrl },
    { property: "og:title", content: defaultTitle },
    { property: "og:description", content: defaultDescription },
    { property: "og:image", content: imageUrl },
    { property: "og:image:secure_url", content: imageUrl },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Portal Resmi Pemerintah Kabupaten Sinjai" },
    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: "@sinjaikab" },
    { name: "twitter:creator", content: "@sinjaikab" },
    { name: "twitter:title", content: defaultTitle },
    { name: "twitter:description", content: defaultDescription },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: "Portal Resmi Pemerintah Kabupaten Sinjai" },
    // Viewport & Mobile
    {
      name: "viewport",
      content: "width=device-width, initial-scale=1, viewport-fit=cover",
    },
  ],
  link: [
    { rel: "icon", type: "image/png", href: `${config.app.baseURL}sinjai.png` },
    { rel: "apple-touch-icon", sizes: "180x180", href: `${config.app.baseURL}apple-touch-icon.png` },
    { rel: "manifest", href: `${config.app.baseURL}manifest.webmanifest` },
    { key: "canonical", rel: "canonical", href: canonicalUrl },
    { rel: "preconnect", href: "https://cdn.jsdelivr.net" },
    { rel: "dns-prefetch", href: "https://cdn.jsdelivr.net" },
    { rel: "dns-prefetch", href: "https://www.googletagmanager.com" },
    {
      rel: "preload",
      as: "font",
      type: "font/woff2",
      href: `${config.app.baseURL}fonts/cormorant-latin.woff2`,
      crossorigin: "",
    },
    {
      rel: "preload",
      as: "font",
      type: "font/woff2",
      href: `${config.app.baseURL}fonts/merriweather-sans-latin.woff2`,
      crossorigin: "",
    },
  ],
  script: computed(() => {
    // Pasang .dark sebelum render pertama agar halaman tidak berkedip putih
    const themeInitScript = {
      key: "theme-init",
      innerHTML: THEME_INIT_SCRIPT,
    };

    // Dimuat di app.vue (bukan nuxt.config) agar halaman error/404 tidak memicu telemetri widget; pin commit SHA + SRI mencegah eksekusi perubahan tak terduga
    const a11yWidgetScript = {
      key: "a11y-widget",
      src: "https://cdn.jsdelivr.net/gh/kalamangna/a11y-sinjaikab@34e27e2fa7a8aee93c9bafe207ffcd534f8af24b/dist/widget.min.js",
      integrity: "sha384-ACCkx6TTzTRNJDCzs5r2RUeaZQAthQjpbKYV54sparUqHHG7qaMpE4GUnu1UOFSf",
      crossorigin: "anonymous",
      "data-position": "bottom-left",
      "data-lang": "id",
      "data-color": "#004129",
      defer: true,
    };

    if (isAdminRoute.value) {
      return [themeInitScript, a11yWidgetScript];
    }

    return [
      themeInitScript,
      a11yWidgetScript,
      {
        key: "site-jsonld",
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${baseUrl}#website`,
              url: baseUrl,
              name: "Pemerintah Kabupaten Sinjai",
              alternateName: "Portal Resmi Pemkab Sinjai",
              description: defaultDescription,
              inLanguage: "id-ID",
              publisher: {
                "@id": `${baseUrl}#organization`,
              },
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: `${baseUrl}/informasi?search={search_term_string}`,
                },
                "query-input": "required name=search_term_string",
              },
            },
            {
              "@type": "GovernmentOrganization",
              "@id": `${baseUrl}#organization`,
              name: "Pemerintah Kabupaten Sinjai",
              alternateName: [
                "Pemkab Sinjai",
                "Pemerintah Daerah Kabupaten Sinjai",
                "Sinjaikab",
              ],
              url: baseUrl,
              logo: `${baseUrl}/sinjai.png`,
              image: imageUrl,
              description: defaultDescription,
              address: {
                "@type": "PostalAddress",
                streetAddress: "Jl. Tanassang, Kel. Alehanuae, Kec. Sinjai Utara",
                addressLocality: "Kabupaten Sinjai",
                addressRegion: "Sulawesi Selatan",
                postalCode: "92615",
                addressCountry: "ID",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: -5.120203,
                longitude: 120.235233,
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Customer Support",
                email: "info@sinjaikab.go.id",
                availableLanguage: ["id"],
              },
              sameAs: [
                "https://www.facebook.com/FP.KabupatenSinjai",
                "https://www.instagram.com/sinjaikab",
                "https://www.tiktok.com/@pemkabsinjai",
                "https://www.youtube.com/@SINJAITV",
                "https://x.com/sinjaikab",
              ],
            },
            {
              "@type": "AdministrativeArea",
              "@id": `${baseUrl}#area`,
              name: "Kabupaten Sinjai",
              description: "Daerah Tingkat II di Provinsi Sulawesi Selatan, Indonesia",
              geo: {
                "@type": "GeoCoordinates",
                latitude: -5.120203,
                longitude: 120.235233,
              },
            },
          ],
        }).replace(/</g, "\\u003c"),
      },
    ];
  }),
  htmlAttrs: {
    lang: "id",
  },
  bodyAttrs: {
    class: "selection:bg-civic-variant selection:text-civic-accent",
  },
});

</script>

<template>
  <div>
    <NuxtLoadingIndicator color="#004129" :height="3" :throttle="0" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
