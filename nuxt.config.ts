// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    baseURL: "/",
    head: {
      script: [
        {
          src: "https://cdn.jsdelivr.net/gh/kalamangna/a11y-sinjaikab@main/dist/widget.min.js",
          "data-position": "bottom-left",
          "data-lang": "id",
          "data-color": "#004129",
          defer: true,
        },
      ],
    },
  },

  runtimeConfig: {
    supabaseUrl: process.env.SUPABASE_URL || "",
    supabaseKey: process.env.SUPABASE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "",
    a11yAdminSecret: process.env.A11Y_ADMIN_SECRET || "",
    public: {
      gtagId: "G-QX439KY437",
      baseUrl: process.env.NUXT_PUBLIC_BASE_URL || "https://sinjaikab.go.id",
    },
  },

  css: ["~/assets/css/fonts.css"],

  modules: ["@nuxtjs/tailwindcss", "@vercel/analytics"],

  routeRules: {
    "/": { prerender: true },
    "/opd-wilayah": { prerender: true },
    "/kebijakan-privasi": { prerender: true },
    "/aksesibilitas": { prerender: true },
    "/instansi": { redirect: { to: "/opd-wilayah", statusCode: 301 } },
    "/sitemap.xml": { swr: 900 },
    "/informasi/*": { swr: 3600 },
  },

  features: {
    inlineStyles: true,
  },

  experimental: {
    appManifest: false,
    payloadExtraction: false,
  },

  compatibilityDate: "2025-02-25",
});
