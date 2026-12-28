<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps({
  error: Object as () => NuxtError
})

const route = useRoute()
const config = useRuntimeConfig()

const is404 = computed(() => props.error?.statusCode === 404)
const isFromPpid = computed(() => route.path.startsWith('/informasi/'))

useHead({
  htmlAttrs: {
    lang: 'id',
  },
  title: computed(() =>
    is404.value
      ? (isFromPpid.value
          ? 'Dokumen Tidak Ditemukan (404) - Pemerintah Kabupaten Sinjai'
          : 'Halaman Tidak Ditemukan (404) - Pemerintah Kabupaten Sinjai')
      : 'Terjadi Kesalahan - Pemerintah Kabupaten Sinjai'
  ),
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'theme-color', content: '#004129' },
    {
      name: 'description',
      content: computed(() =>
        is404.value
          ? (isFromPpid.value
              ? 'Dokumen ini tidak tersedia atau belum terbit.'
              : 'Halaman tidak ditemukan di portal Pemkab Sinjai.')
          : 'Halaman gagal dimuat.'
      ),
    },
  ],
  link: [
    { rel: 'icon', type: 'image/png', href: `${config.app.baseURL}sinjai.png` },
    { rel: 'apple-touch-icon', sizes: '180x180', href: `${config.app.baseURL}apple-touch-icon.png` },
  ],
})

const handleDocs = () => clearError({ redirect: '/informasi' })

const handleHome = () => clearError({ redirect: '/' })

const handleReload = () => {
  if (import.meta.client) {
    window.location.reload()
  }
}

const isPrimaryHome = computed(() => is404.value && !isFromPpid.value)

const homeButtonClass = computed(() =>
  isPrimaryHome.value
    ? 'inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg transition-colors cursor-pointer text-white bg-civic-emerald hover:bg-civic-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2'
    : 'inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg transition-colors cursor-pointer border border-civic-line bg-white text-civic-ink hover:bg-civic-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2'
)
</script>

<template>
  <main class="min-h-[100svh] flex items-center justify-center bg-civic-paper pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] lg:pl-[max(2rem,env(safe-area-inset-left))] lg:pr-[max(2rem,env(safe-area-inset-right))] font-sans antialiased">
    <div class="max-w-md w-full text-center bg-white rounded-xl overflow-hidden shadow-[0_14px_32px_-12px_rgba(0,65,41,0.28)]">
      <div class="h-1 bg-civic-crimson" aria-hidden="true" />
      <div class="p-6 sm:p-8 space-y-4">
      <!-- Logo -->
      <picture class="block">
        <source srcset="/sinjai.webp" type="image/webp" />
        <img class="mx-auto h-10 w-auto" src="/sinjai.png" width="40" height="40" alt="Lambang Daerah Sinjai" decoding="async" />
      </picture>

      <!-- Kode Error -->
      <div v-if="error?.statusCode">
        <p aria-hidden="true" class="font-display text-5xl sm:text-6xl font-bold text-civic-crimson tracking-[-0.025em] leading-none tabular-nums">
          {{ error.statusCode }}
        </p>
      </div>

      <!-- Pesan -->
      <div class="space-y-1.5">
        <h1 class="font-display text-2xl sm:text-3xl font-bold text-civic-ink tracking-[-0.015em]">
          {{ is404 ? (isFromPpid ? 'Dokumen Tidak Ditemukan' : 'Halaman Tidak Ditemukan') : 'Halaman Gagal Dimuat' }}
        </h1>
        <p class="text-civic-muted text-sm max-w-sm mx-auto leading-relaxed">
          <template v-if="is404 && isFromPpid">
            Dokumen ini tidak tersedia di arsip atau belum terbit.
          </template>
          <template v-else-if="is404">
            Periksa alamat tautan.
          </template>
          <template v-else>
            Terjadi gangguan saat memuat halaman ini. Muat ulang atau coba lagi nanti.
          </template>
        </p>
      </div>

      <!-- Tombol Aksi -->
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
        <button
          v-if="!is404"
          type="button"
          @click="handleReload"
          class="inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg text-white bg-civic-emerald hover:bg-civic-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2 transition-colors cursor-pointer"
        >
          Muat Ulang
        </button>

        <button
          v-else-if="isFromPpid"
          type="button"
          @click="handleDocs"
          class="inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg text-white bg-civic-emerald hover:bg-civic-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2 transition-colors cursor-pointer"
        >
          <AppIcon name="list-ul" class="mr-2 text-xs" />
          Daftar Dokumen
        </button>

        <button
          type="button"
          @click="handleHome"
          :class="homeButtonClass"
        >
          <AppIcon name="home" class="mr-2 text-xs" />
          Ke Beranda
        </button>

        <button
          v-if="is404 && !isFromPpid"
          type="button"
          @click="handleDocs"
          class="inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg transition-colors cursor-pointer border border-civic-line bg-white text-civic-ink hover:bg-civic-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-emerald focus-visible:ring-offset-2"
        >
          <AppIcon name="list-ul" class="mr-2 text-xs" />
          Daftar Dokumen
        </button>
      </div>
      </div>
    </div>
  </main>
</template>
