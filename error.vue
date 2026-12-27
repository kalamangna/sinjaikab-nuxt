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
    { rel: 'apple-touch-icon', href: `${config.app.baseURL}sinjai.png` },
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
    ? 'inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg transition-colors cursor-pointer text-white bg-civic-emerald hover:bg-civic-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2'
    : 'inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg transition-colors cursor-pointer border border-civic-line bg-white text-civic-ink hover:bg-civic-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2'
)
</script>

<template>
  <main class="min-h-screen flex items-center justify-center bg-civic-paper pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(3rem,env(safe-area-inset-top))] pb-[max(3rem,env(safe-area-inset-bottom))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] lg:pl-[max(2rem,env(safe-area-inset-left))] lg:pr-[max(2rem,env(safe-area-inset-right))] font-sans antialiased">
    <div class="max-w-lg w-full text-center bg-white border border-civic-line rounded-xl p-8 sm:p-10 space-y-6">
      <!-- Logo -->
      <picture class="block">
        <source srcset="/sinjai.webp" type="image/webp" />
        <img class="mx-auto h-14 w-auto" src="/sinjai.png" width="56" height="56" alt="Lambang Daerah Sinjai" decoding="async" />
      </picture>

      <!-- Kode Error -->
      <div v-if="error?.statusCode">
        <p aria-hidden="true" class="font-display text-6xl sm:text-7xl font-bold text-civic-crimson tracking-[-0.025em] leading-none tabular-nums">
          {{ error.statusCode }}
        </p>
      </div>

      <!-- Pesan -->
      <div class="space-y-2">
        <h1 class="font-display text-3xl font-bold text-civic-ink tracking-[-0.015em]">
          {{ is404 ? (isFromPpid ? 'Dokumen Tidak Ditemukan' : 'Halaman Tidak Ditemukan') : 'Halaman Gagal Dimuat' }}
        </h1>
        <p class="text-civic-muted text-sm max-w-sm mx-auto leading-relaxed">
          <template v-if="is404 && isFromPpid">
            Dokumen ini tidak tersedia di arsip atau belum terbit.
          </template>
          <template v-else-if="is404">
            Periksa alamat tautan atau lanjutkan ke beranda dan daftar dokumen PPID.
          </template>
          <template v-else>
            Terjadi gangguan saat memuat halaman ini. Muat ulang atau coba lagi nanti.
          </template>
        </p>
      </div>

      <!-- Tombol Aksi -->
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
        <button
          v-if="!is404"
          type="button"
          @click="handleReload"
          class="inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg text-white bg-civic-emerald hover:bg-civic-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2 transition-colors cursor-pointer"
        >
          Muat Ulang
        </button>

        <button
          v-else-if="isFromPpid"
          type="button"
          @click="handleDocs"
          class="inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg text-white bg-civic-emerald hover:bg-civic-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2 transition-colors cursor-pointer"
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
          class="inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg transition-colors cursor-pointer border border-civic-line bg-white text-civic-ink hover:bg-civic-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2"
        >
          <AppIcon name="list-ul" class="mr-2 text-xs" />
          Daftar Dokumen
        </button>
      </div>
    </div>
  </main>
</template>
