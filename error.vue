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
              ? 'Dokumen yang Anda cari tidak tersedia atau belum terbit.'
              : 'Halaman yang Anda cari tidak ditemukan di portal Pemerintah Kabupaten Sinjai.')
          : 'Terjadi gangguan saat memuat halaman.'
      ),
    },
  ],
  link: [
    { rel: 'icon', type: 'image/png', href: `${config.app.baseURL}sinjai.png` },
    { rel: 'apple-touch-icon', href: `${config.app.baseURL}sinjai.png` },
  ],
})

const handleBack = () => {
  if (isFromPpid.value) {
    clearError({ redirect: '/informasi' })
  } else {
    clearError({ redirect: '/' })
  }
}

const handleHome = () => clearError({ redirect: '/' })

const homeButtonClass = computed(() =>
  isFromPpid.value
    ? 'inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg transition-colors cursor-pointer border border-civic-line bg-white text-civic-ink hover:bg-civic-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2'
    : 'inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg transition-colors cursor-pointer text-white bg-civic-emerald hover:bg-civic-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2'
)
</script>

<template>
  <main class="min-h-screen flex items-center justify-center bg-civic-paper pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(3rem,env(safe-area-inset-top))] pb-[max(3rem,env(safe-area-inset-bottom))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] lg:pl-[max(2rem,env(safe-area-inset-left))] lg:pr-[max(2rem,env(safe-area-inset-right))] font-sans antialiased">
    <div class="max-w-lg w-full text-center bg-white border border-civic-line rounded-xl p-8 sm:p-10 space-y-6">
      <!-- Logo -->
      <picture class="block">
        <source srcset="/sinjai.webp" type="image/webp" />
        <img class="mx-auto h-14 w-auto" src="/sinjai.png" width="56" height="56" alt="Pemerintah Kabupaten Sinjai" decoding="async" />
      </picture>

      <!-- Kode Error -->
      <div>
        <p class="font-display text-6xl sm:text-7xl font-bold text-civic-crimson tracking-[-0.025em] leading-none tabular-nums">
          {{ error?.statusCode || '?' }}
        </p>
      </div>

      <!-- Pesan -->
      <div class="space-y-2">
        <h1 class="font-display text-3xl font-bold text-civic-ink tracking-[-0.015em]">
          {{ is404 ? (isFromPpid ? 'Dokumen Tidak Ditemukan' : 'Halaman Tidak Ditemukan') : 'Terjadi Kesalahan' }}
        </h1>
        <p class="text-civic-muted text-sm max-w-sm mx-auto leading-relaxed">
          <template v-if="is404 && isFromPpid">
            Dokumen ini tidak ada di arsip atau belum terbit.
          </template>
          <template v-else-if="is404">
            Alamat halaman ini tidak ada atau sudah berubah.
          </template>
          <template v-else>
            Server gagal memuat halaman ini. Muat ulang atau coba lagi nanti.
          </template>
        </p>
      </div>

      <!-- Tombol Aksi -->
      <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
        <button
          v-if="isFromPpid"
          type="button"
          @click="handleBack"
          class="inline-flex items-center justify-center min-h-11 px-5 text-sm font-semibold rounded-lg text-white bg-civic-emerald hover:bg-civic-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-gold-accent focus-visible:ring-offset-2 transition-colors cursor-pointer"
        >
          <AppIcon name="list-ul" class="mr-2 text-xs" />
          Kembali ke Daftar Dokumen
        </button>

        <button
          type="button"
          @click="handleHome"
          :class="homeButtonClass"
        >
          <AppIcon name="home" class="mr-2 text-xs" />
          Kembali ke Beranda
        </button>
      </div>
    </div>
  </main>
</template>
