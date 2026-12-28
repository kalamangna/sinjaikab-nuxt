<template>
  <div class="w-full min-h-screen bg-civic-paper">
    <!-- Header Dokumen -->
    <section class="bg-civic-band text-white border-b-2 border-civic-gold-accent print:bg-white print:text-civic-ink print:pt-4 print:pb-4 print:border-b print:border-civic-line pt-[calc(4rem+2rem+env(safe-area-inset-top))] md:pt-[calc(6.5rem+3rem+env(safe-area-inset-top))] pb-8 md:pb-12">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
        <Breadcrumbs
          theme="dark"
          :breadcrumbs="[
            { title: 'Beranda', url: '/' },
            { title: 'Informasi Publik', url: '/informasi' },
            { title: 'Detail Dokumen' }
          ]"
        />

        <!-- Dokumen Selesai Dimuat -->
        <template v-if="dokumen">
          <h1 class="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] text-white print:text-civic-ink tracking-[-0.02em] leading-[1.1] max-w-4xl break-words">
            {{ dokumen.judul }}
          </h1>
          <div aria-hidden="true" class="w-14 h-[3px] bg-civic-gold-accent print:bg-civic-emerald mt-4"></div>
          <ul class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-civic-sage-light print:text-civic-muted">
            <li class="text-pretty font-medium">{{ formatOrgName(dokumen.organization?.name) }}</li>
            <li class="tabular-nums">{{ formatDate(dokumen.published_at || dokumen.created_at) }}</li>
            <li class="tabular-nums">{{ dokumen.views_count || 0 }} kali dilihat</li>
          </ul>
        </template>

        <!-- Error / Tidak Ditemukan -->
        <h1 v-else-if="isError" class="font-display font-bold text-3xl sm:text-4xl text-white tracking-[-0.02em] leading-tight max-w-4xl">
          Dokumen Tidak Ditemukan
        </h1>

        <!-- Skeleton Placeholder Judul -->
        <div v-else class="space-y-3 max-w-4xl">
          <h1 class="sr-only">Memuat detail dokumen</h1>
          <div aria-hidden="true" class="animate-pulse motion-reduce:animate-none">
            <div class="space-y-3">
              <div class="h-8 md:h-10 bg-white/20 rounded-lg w-5/6"></div>
              <div class="h-8 md:h-10 bg-white/20 rounded-lg w-3/5"></div>
            </div>
            <div class="h-4 bg-white/15 rounded w-72 mt-4"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content Area -->
    <div class="bg-civic-paper pt-8 pb-10 md:py-12">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem] relative z-20">
        
        <!-- KONDISI 1: ERROR / NOT FOUND -->
        <div v-if="isError" class="bg-civic-card rounded-xl border border-civic-line p-8 md:p-14 text-center max-w-xl mx-auto">
          <div class="w-14 h-14 bg-civic-danger/10 text-civic-danger rounded-xl border border-civic-danger/35 flex items-center justify-center mx-auto mb-5 text-2xl">
            <AppIcon name="triangle-exclamation" />
          </div>
          <p class="text-sm text-civic-muted mb-6">Dokumen ini tidak ada di arsip atau alamatnya sudah berubah.</p>
          <button @click="goBack" type="button" class="inline-flex items-center justify-center min-h-11 px-5 bg-civic-emerald hover:bg-civic-band text-white font-semibold rounded-lg transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2">
            <AppIcon name="arrow-left" class="mr-2 text-xs" /> Kembali ke Daftar Dokumen
          </button>
        </div>

        <!-- KONDISI 2: DATA DOKUMEN SIAP -->
        <div v-else-if="dokumen" class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <!-- Kolom Kiri (Desktop): Deskripsi & Pratinjau; Mobile: Deskripsi (order-1), Pratinjau (order-2) -->
          <div class="contents lg:flex lg:flex-col lg:col-span-8 lg:gap-6">
            <!-- Deskripsi Dokumen -->
            <div v-if="dokumen.deskripsi" class="order-1 lg:order-none bg-civic-card rounded-xl border border-civic-line overflow-hidden">
              <div class="border-b-2 border-civic-accent/80 bg-civic-surface px-5 sm:px-6 py-4">
                <h2 class="font-sans text-base font-semibold text-civic-ink flex items-center gap-2">
                  <AppIcon name="circle-info" class="text-civic-accent text-base" />
                  <span>Deskripsi</span>
                </h2>
              </div>
              <div class="p-5 sm:p-6 overflow-x-auto">
                <div
                  class="max-w-none text-civic-ink leading-relaxed text-sm sm:text-base break-words [&_p]:mb-3 [&_p]:max-w-[70ch] [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3 [&_ul]:max-w-[70ch] [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-3 [&_ol]:max-w-[70ch] [&_li]:mb-1 [&_h2]:font-sans [&_h2]:font-semibold [&_h2]:text-lg [&_h2]:mt-5 [&_h2]:mb-2 [&_h3]:font-sans [&_h3]:font-semibold [&_h3]:text-base [&_h3]:mt-4 [&_h3]:mb-2 [&_h4]:font-semibold [&_h4]:mt-3 [&_h4]:mb-1 [&_strong]:font-semibold [&_b]:font-semibold [&_em]:italic [&_a]:text-civic-accent [&_a]:underline [&_a]:break-words [&_blockquote]:border-l-2 [&_blockquote]:border-civic-line [&_blockquote]:pl-4 [&_blockquote]:max-w-[70ch] [&_blockquote]:text-civic-muted [&_table]:w-full [&_table]:border-collapse [&_table]:my-3 [&_th]:border [&_th]:border-civic-line [&_th]:bg-civic-surface [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_td]:border [&_td]:border-civic-line [&_td]:px-3 [&_td]:py-2"
                >
                  <div v-html="sanitizedDescription"></div>
                </div>
              </div>
            </div>

            <!-- Pratinjau Dokumen -->
            <div class="print:hidden order-2 lg:order-none bg-civic-card rounded-xl border border-civic-line overflow-hidden">
              <div class="border-b-2 border-civic-accent/80 bg-civic-surface px-5 sm:px-6 py-4 flex justify-between items-center flex-wrap gap-3">
                <h2 class="font-sans text-base font-semibold text-civic-ink flex items-center gap-2">
                  <AppIcon name="eye" class="text-civic-accent text-base" />
                  <span>Pratinjau Berkas</span>
                </h2>
              </div>
              <div class="p-0 h-[65svh] min-h-[340px] max-h-[600px] lg:h-[720px] lg:max-h-none xl:h-[780px] 2xl:h-[840px] 3xl:h-[880px] w-full bg-civic-surface">
                <template v-if="dokumen.file_path">
                  <div v-if="isGoogleDriveFolder(dokumen.file_path) || isExternalWebpage(dokumen.file_path)" class="w-full h-full flex flex-col items-center justify-center bg-civic-surface p-6 sm:p-8 text-center">
                    <div class="w-14 h-14 rounded-xl bg-civic-card border border-civic-line flex items-center justify-center text-civic-muted mb-4">
                      <AppIcon name="arrow-up-right-from-square" class="text-xl" />
                    </div>
                    <h3 class="font-sans text-base font-semibold text-civic-ink mb-1">Tautan Eksternal</h3>
                    <p class="text-civic-muted text-sm max-w-sm mb-5">Tautan eksternal tidak mendukung pratinjau. Buka langsung di tab baru.</p>
                    <a :href="getDownloadUrl(dokumen)" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center min-h-11 px-5 bg-civic-emerald hover:bg-civic-band text-white font-semibold rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2">
                      Buka Tautan<span class="sr-only"> (buka di tab baru)</span> <AppIcon name="arrow-up-right-from-square" class="ml-2 text-xs" />
                    </a>
                  </div>
                  <div v-else-if="isImage(dokumen.file_path)" class="w-full h-full flex items-center justify-center p-4 bg-civic-surface overflow-hidden">
                    <img :src="getStorageUrl(dokumen.file_path)" :alt="dokumen.judul" loading="lazy" decoding="async" class="max-w-full max-h-full object-contain rounded-lg border border-civic-line bg-civic-card">
                  </div>
                  <!-- Google Drive File: On-Demand Preview -->
                  <div v-else-if="isGoogleDriveFile(dokumen.file_path) && !showGoogleDrivePreview" class="w-full h-full flex flex-col items-center justify-center bg-civic-surface p-4 sm:p-8 text-center">
                    <div class="w-full max-w-lg border border-dashed border-civic-outline/60 bg-civic-card rounded-xl p-5 sm:p-10 flex flex-col items-center">
                      <div class="w-14 h-14 rounded-xl bg-civic-variant border border-civic-line flex items-center justify-center text-civic-accent mb-4">
                        <AppIcon name="file-pdf" class="text-2xl" />
                      </div>
                      <h3 class="font-sans text-base font-semibold text-civic-ink mb-5">Berkas di Google Drive</h3>
                      <button 
                        @click="showGoogleDrivePreview = true" 
                        type="button" 
                        class="min-h-11 px-5 bg-civic-emerald hover:bg-civic-band text-white font-semibold rounded-lg text-sm transition-colors inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
                      >
                        <AppIcon name="eye" class="text-xs" />
                        <span>Lihat Pratinjau</span>
                      </button>
                    </div>
                  </div>

                  <ClientOnly v-else>
                    <iframe 
                      :src="getEmbedUrl(dokumen.file_path)" 
                      :title="`Pratinjau dokumen: ${dokumen.judul}`" 
                      loading="lazy" 
                      allow="fullscreen"
                      class="w-full h-full border-0"
                    ></iframe>
                    <template #fallback>
                      <div class="w-full h-full flex items-center justify-center text-civic-muted flex-col">
                        <AppIcon name="circle-notch" class="animate-spin motion-reduce:animate-none text-3xl text-civic-accent mb-3" />
                        <p class="text-sm font-medium text-civic-muted">Memuat pratinjau dokumen...</p>
                      </div>
                    </template>
                  </ClientOnly>
                </template>
                <div v-else class="w-full h-full flex items-center justify-center text-civic-muted flex-col gap-2">
                  <AppIcon name="ban" class="text-3xl text-civic-muted" />
                  <p class="text-sm">Berkas belum tersedia.</p>
                </div>
              </div>

              <!-- Action Bar -->
              <div class="border-t border-civic-line bg-civic-paper px-5 sm:px-6 py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3">
                <template v-if="dokumen.file_path">
                  <a :href="getDownloadUrl(dokumen)" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     :download="(!isGoogleDriveFolder(dokumen.file_path) && !isExternalWebpage(dokumen.file_path)) ? (dokumen.judul || 'dokumen') : undefined"
                     class="inline-flex items-center justify-center min-h-11 px-5 bg-civic-emerald hover:bg-civic-band text-white font-semibold rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2">
                    <AppIcon :name="(isGoogleDriveFolder(dokumen.file_path) || isExternalWebpage(dokumen.file_path)) ? 'arrow-up-right-from-square' : 'cloud-arrow-down'" class="mr-2 text-xs" />
                    {{ (isGoogleDriveFolder(dokumen.file_path) || isExternalWebpage(dokumen.file_path)) ? 'Buka Tautan' : 'Unduh Dokumen' }}<span class="sr-only"> (buka di tab baru)</span>
                  </a>
                </template>
                <span v-else class="inline-flex items-center justify-center min-h-11 px-5 bg-civic-surface text-civic-muted border border-civic-line font-semibold rounded-lg cursor-not-allowed text-sm">
                  <AppIcon name="ban" class="mr-2 text-xs" /> Berkas Belum Tersedia
                </span>

                <button type="button" @click="copyShareLink(dokumen)" 
                   :class="[
                     'inline-flex items-center justify-center min-h-11 px-5 border font-semibold rounded-lg transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2',
                     isCopied 
                       ? 'bg-civic-variant border-civic-accent text-civic-accent' 
                       : 'bg-civic-card hover:bg-civic-surface border-civic-line text-civic-ink'
                   ]">
                  <AppIcon :name="isCopied ? 'check' : 'share-nodes'" :class="[isCopied ? 'text-civic-accent' : '', 'mr-2 text-xs']" />
                  {{ isCopied ? 'Tautan Disalin' : 'Salin Tautan' }}
                </button>
                <span class="sr-only" role="status" aria-live="polite">{{ isCopied ? 'Tautan dokumen disalin' : '' }}</span>
              </div>
            </div>
          </div>

          <!-- Kolom Kanan (Desktop): Sidebar Metadata & Kembali; Mobile: Metadata (order-3), Dokumen Terkait (order-4), Kembali (order-5) -->
          <div class="contents lg:flex lg:flex-col lg:col-span-4 lg:gap-4 lg:sticky lg:top-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] lg:self-start">
            <div class="print:break-inside-avoid order-3 lg:order-none bg-civic-card rounded-xl border border-civic-line overflow-hidden">
              <div class="border-b-2 border-civic-accent/80 bg-civic-surface px-5 py-4">
                <h2 class="font-sans text-base font-semibold text-civic-ink">
                  Rincian Dokumen
                </h2>
              </div>
              <div class="px-5">
                <ul class="divide-y divide-civic-line">
                  <li class="py-4 flex flex-col gap-1">
                    <span class="text-xs font-medium text-civic-muted uppercase tracking-wider">Instansi</span>
                    <span class="text-sm font-semibold text-civic-ink">
                      {{ formatOrgName(dokumen.organization?.name) }}
                    </span>
                  </li>
                  <li class="py-4 flex flex-col gap-2">
                    <span class="text-xs font-medium text-civic-muted uppercase tracking-wider">Kategori &amp; Jenis</span>
                    <UiDocumentBadges :category="dokumen.kategori" :types="dokumen.jenis_dokumen" />
                  </li>
                  <li class="py-4 flex flex-col gap-1">
                    <span class="text-xs font-medium text-civic-muted uppercase tracking-wider">Sifat Akses</span>
                    <span v-if="dokumen.visibility === 'public'" class="inline-flex items-center gap-1.5 text-sm font-semibold text-civic-accent">
                      <span aria-hidden="true" class="w-2 h-2 rounded-full bg-civic-accent"></span>
                      Publik
                    </span>
                    <span v-else class="inline-flex items-center gap-1.5 text-sm font-semibold text-civic-gold">
                      <span aria-hidden="true" class="w-2 h-2 rounded-full bg-civic-gold"></span>
                      Terbatas
                    </span>
                  </li>
                  <li class="py-4 flex flex-col gap-1">
                    <span class="text-xs font-medium text-civic-muted uppercase tracking-wider">Tanggal Publikasi</span>
                    <span class="font-mono text-sm font-medium text-civic-ink tabular-nums">
                      {{ formatDate(dokumen.published_at || dokumen.created_at) }}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Dokumen Terkait (Kategori Sama) -->
            <div v-if="relatedDocs.length > 0" class="print:hidden order-4 lg:order-none bg-civic-card rounded-xl border border-civic-line overflow-hidden">
              <div class="border-b-2 border-civic-accent/80 bg-civic-surface px-5 py-4">
                <h2 class="font-sans text-base font-semibold text-civic-ink">
                  Dokumen Terkait
                </h2>
              </div>
              <ul class="divide-y divide-civic-line">
                <li v-for="item in relatedDocs" :key="item.id || item.slug">
                  <NuxtLink
                    :to="`/informasi/${encodeURIComponent(String(item.slug || item.id))}`"
                    class="group min-h-11 px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-civic-paper active:bg-civic-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent"
                  >
                    <span class="text-sm font-semibold text-civic-ink group-hover:text-civic-accent transition-colors line-clamp-2 leading-snug">
                      {{ item.judul }}
                    </span>
                    <AppIcon name="chevron-right" class="text-xs text-civic-muted group-hover:text-civic-accent shrink-0 transition-colors" />
                  </NuxtLink>
                </li>
              </ul>
            </div>

            <button @click="goBack" type="button" class="print:hidden order-5 lg:order-none w-full min-h-11 flex items-center justify-center px-5 bg-civic-card border border-civic-line text-civic-ink hover:border-civic-accent hover:text-civic-accent hover:bg-civic-paper font-semibold rounded-lg transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2">
              <AppIcon name="arrow-left" class="mr-2 text-xs" /> Kembali ke Daftar Dokumen
            </button>
          </div>
        </div>

        <!-- KONDISI 3: SKELETON LOADING STATE -->
        <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div class="lg:col-span-8">
            <div class="bg-civic-card rounded-xl border border-civic-line overflow-hidden">
              <div class="border-b-2 border-civic-accent/80 bg-civic-surface px-5 sm:px-6 py-4 flex justify-between items-center gap-3">
                <span class="font-sans font-semibold text-civic-ink text-base flex items-center gap-2">
                  <AppIcon name="eye" class="text-civic-accent text-base" />
                  Pratinjau Berkas
                </span>
              </div>
              <div class="h-[65svh] min-h-[340px] max-h-[600px] lg:h-[720px] lg:max-h-none xl:h-[780px] 2xl:h-[840px] 3xl:h-[880px] w-full bg-civic-surface flex flex-col items-center justify-center p-8">
                <div class="text-center" role="status" aria-live="polite">
                  <AppIcon name="circle-notch" class="animate-spin motion-reduce:animate-none text-3xl text-civic-accent mb-3" />
                  <p class="text-civic-ink font-semibold text-sm">Memuat detail dokumen...</p>
                </div>
              </div>
              <div class="border-t border-civic-line bg-civic-paper px-5 sm:px-6 py-4 flex flex-col sm:flex-row gap-3 animate-pulse motion-reduce:animate-none">
                <div class="h-11 w-40 bg-civic-variant rounded-lg"></div>
                <div class="h-11 w-28 bg-civic-surface rounded-lg"></div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-4 space-y-4 lg:sticky lg:top-[calc(6.5rem+1.5rem+env(safe-area-inset-top))] self-start">
            <div class="bg-civic-card rounded-xl border border-civic-line overflow-hidden">
              <div class="border-b-2 border-civic-accent/80 bg-civic-surface px-5 py-4">
                <span class="font-sans font-semibold text-civic-ink text-base">Rincian Dokumen</span>
              </div>
              <div class="px-5 py-4 space-y-5 animate-pulse motion-reduce:animate-none">
                <div><div class="h-3 bg-civic-surface rounded w-16 mb-2"></div><div class="h-4 bg-civic-surface rounded w-44"></div></div>
                <div class="pt-4 border-t border-civic-line"><div class="h-3 bg-civic-surface rounded w-28 mb-2"></div><div class="flex gap-2"><div class="h-5 bg-civic-surface rounded w-24"></div><div class="h-5 bg-civic-variant rounded w-20"></div></div></div>
                <div class="pt-4 border-t border-civic-line"><div class="h-3 bg-civic-surface rounded w-20 mb-2"></div><div class="h-4 bg-civic-variant rounded w-20"></div></div>
                <div class="pt-4 border-t border-civic-line"><div class="h-3 bg-civic-surface rounded w-32 mb-2"></div><div class="h-4 bg-civic-surface rounded w-36"></div></div>
              </div>
            </div>

            <button @click="goBack" type="button" class="w-full min-h-11 flex items-center justify-center px-5 bg-civic-card border border-civic-line text-civic-ink hover:bg-civic-surface font-semibold rounded-lg transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2">
              <AppIcon name="arrow-left" class="mr-2 text-xs" /> Kembali ke Daftar Dokumen
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig()
const slug = route.params.slug

const goBack = () => {
  if (import.meta.client && window.history.length > 1) {
    router.back()
    return
  }
  router.push('/informasi')
}

const rawBaseUrl = config.public?.baseUrl || 'https://sinjaikab.go.id'
const baseUrl = rawBaseUrl.endsWith('/') ? rawBaseUrl.slice(0, -1) : rawBaseUrl
const pageUrl = computed(() => `${baseUrl}/informasi/${encodeURIComponent(String(slug))}`)

const getPpidApiUrl = (path = '') => {
  const base = import.meta.dev ? '/api/ppid' : 'https://ppidkab.sinjaikab.go.id/api/v1'
  return path ? `${base}/${path}` : base
}

const hasMounted = ref(false)

// Ambil metadata ringkas saat SSR agar tag meta dan Open Graph tidak jatuh ke fallback generik
const { data: ssrMeta } = await useAsyncData(
  'document-meta-' + slug,
  async () => {
    if (!import.meta.server) return null
    return await $fetch(`/api/document-meta/${encodeURIComponent(String(slug))}`).catch(() => null)
  },
  {
    default: () => null
  }
)

const { data: detailData, pending: isLoading, error: fetchError, refresh } = useAsyncData(
  'informasi-' + slug,
  () => $fetch(getPpidApiUrl(`informasi-pemkab/${encodeURIComponent(String(slug))}`), { timeout: 10000 }),
  {
    server: false,
    transform: (doc) => {
      if (!doc) return null
      return {
        id: doc.id,
        judul: doc.judul,
        slug: doc.slug,
        kategori: doc.kategori,
        jenis_dokumen: doc.jenis_dokumen,
        tahun: doc.tahun,
        deskripsi: doc.deskripsi ? doc.deskripsi.replace(/\r\n/g, '\n') : '',
        file_path: doc.file_path,
        status: doc.status,
        views_count: doc.views_count,
        downloads_count: doc.downloads_count,
        visibility: doc.visibility,
        published_at: doc.published_at,
        created_at: doc.created_at,
        updated_at: doc.updated_at,
        organization: doc.organization ? {
          name: doc.organization.name,
          slug: doc.organization.slug,
        } : null
      }
    }
  }
)

onMounted(() => {
  hasMounted.value = true
  if (!detailData.value) {
    refresh()
  }
})

const dokumen = computed(() => detailData.value || null)

const ALLOWED_HTML_TAGS = new Set([
  'p', 'br', 'strong', 'b', 'em', 'i', 'u', 'ul', 'ol', 'li',
  'h2', 'h3', 'h4', 'blockquote', 'a', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
])

const decodeHtmlEntities = (value) =>
  String(value)
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);?/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')

const escapeHtmlAttr = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const sanitizeDescriptionHtml = (raw) => {
  if (!raw) return ''
  let html = String(raw).replace(/<!--[\s\S]*?-->/g, '')

  // Hapus blok tag berbahaya beserta isinya berulang kali untuk mencegah bypass bertingkat
  const blockedTagRe = /<\s*(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi
  let prev
  do {
    prev = html
    html = html.replace(blockedTagRe, '')
  } while (html !== prev)

  // Hapus sisa tag pembuka berbahaya yang berdiri sendiri
  html = html.replace(/<\s*\/?\s*(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select|meta|link|base)\b[^>]*>/gi, '')

  return html.replace(/<\s*(\/?)\s*([a-zA-Z0-9-]+)([^>]*)>/g, (full, slash, rawTag, rawAttrs) => {
    const tag = String(rawTag).toLowerCase()
    if (!ALLOWED_HTML_TAGS.has(tag)) return ''
    if (slash) return tag === 'br' ? '' : `</${tag}>`
    if (tag === 'br') return '<br>'
    if (tag !== 'a') return `<${tag}>`

    const hrefMatch = String(rawAttrs).match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i)
    const rawHref = hrefMatch ? decodeHtmlEntities(hrefMatch[1] ?? hrefMatch[2] ?? hrefMatch[3] ?? '').trim() : ''
    const cleanHref = rawHref.replace(/[\u0000-\u0020]+/g, '')
    const isSafeHref = /^(https?:|mailto:|\/(?!\/))/i.test(cleanHref)

    if (!isSafeHref) return '<a>'
    return `<a href="${escapeHtmlAttr(rawHref)}" target="_blank" rel="noopener noreferrer">`
  })
}

const sanitizedDescription = computed(() => sanitizeDescriptionHtml(dokumen.value?.deskripsi))
const showGoogleDrivePreview = ref(false)
const relatedDocs = ref([])
let relatedRequestId = 0

watch(
  () => [dokumen.value?.id, dokumen.value?.kategori],
  async ([docId, kategori]) => {
    const reqId = ++relatedRequestId
    if (!import.meta.client || !docId || !kategori) {
      relatedDocs.value = []
      return
    }
    try {
      const res = await $fetch(getPpidApiUrl('informasi-pemkab'), {
        params: { kategori, per_page: 4 },
        timeout: 8000,
      })
      if (reqId !== relatedRequestId) return
      const rows = Array.isArray(res?.data?.data) ? res.data.data : []
      relatedDocs.value = rows
        .filter((item) => String(item.id) !== String(docId) && item.slug !== dokumen.value?.slug)
        .slice(0, 3)
        .map((item) => ({
          id: item.id,
          slug: item.slug,
          judul: item.judul,
        }))
    } catch {
      if (reqId === relatedRequestId) relatedDocs.value = []
    }
  },
  { immediate: true }
)

const isError = computed(() => hasMounted.value && !isLoading.value && (!dokumen.value || !!fetchError.value))

// Throw HTTP 404 agar Google tidak mengindeks halaman kosong dengan status 200 OK
watchEffect(() => {
  if (hasMounted.value && !isLoading.value && fetchError.value) {
    const status = fetchError.value?.status || fetchError.value?.statusCode
    if (status === 404 || status === 422) {
      throw createError({ statusCode: 404, statusMessage: 'Dokumen tidak ditemukan', fatal: true })
    }
  }
})

const parseAbsoluteHttpUrl = (raw) => {
  const value = String(raw || '').trim()
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(value)) return null
  try {
    const parsed = new URL(value)
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

const resolveSafeFileUrl = (rawPath) => {
  const trimmed = String(rawPath || '').trim()
  if (!trimmed || trimmed.startsWith('//')) return ''
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    const parsed = parseAbsoluteHttpUrl(trimmed)
    return parsed ? parsed.toString() : ''
  }
  const normalized = trimmed.replace(/^\/+/, '')
  if (!normalized || normalized.split('/').includes('..')) return ''
  return `https://ppidkab.sinjaikab.go.id/storage/${normalized}`
}

const getDownloadUrl = (dok) => {
  if (!dok || !dok.file_path) return '#'
  return resolveSafeFileUrl(dok.file_path) || '#'
}

const getStorageUrl = (path) => resolveSafeFileUrl(path)

const isGoogleDriveFile = (path) => {
  const parsed = parseAbsoluteHttpUrl(path)
  return Boolean(parsed && parsed.hostname === 'drive.google.com' && parsed.pathname.includes('/file/d/'))
}

const isGoogleDriveFolder = (path) => {
  const parsed = parseAbsoluteHttpUrl(path)
  return Boolean(
    parsed &&
    parsed.hostname === 'drive.google.com' &&
    (parsed.pathname.includes('/drive/folders') || !parsed.pathname.includes('/file/d/'))
  )
}

const isExternalWebpage = (path) => {
  const parsed = parseAbsoluteHttpUrl(path)
  return Boolean(parsed && !isGoogleDriveFolder(path) && !isGoogleDriveFile(path))
}

const getEmbedUrl = (path) => {
  const safeUrl = resolveSafeFileUrl(path)
  if (!safeUrl) return ''
  if (isGoogleDriveFile(safeUrl)) {
    return safeUrl.replace(/\/view(\?.*)?$/, '/preview')
  }
  if (parseAbsoluteHttpUrl(path)) {
    return safeUrl
  }
  return safeUrl + '#toolbar=0'
}

const isImage = (path) => {
  if (!path) return false
  const cleanPath = String(path).split(/[?#]/)[0]
  const ext = cleanPath.split('.').pop().toLowerCase()
  return ['png', 'jpg', 'jpeg', 'webp', 'svg', 'gif'].includes(ext)
}

const isCopied = ref(false)
let copyTimeout = null

const copyShareLink = (dok) => {
  if (!dok) return;
  const dokSlug = dok.slug || dok.id;
  const url = `${baseUrl}/informasi/${encodeURIComponent(String(dokSlug))}`;
  
  const setCopied = () => {
    isCopied.value = true
    if (copyTimeout) clearTimeout(copyTimeout)
    copyTimeout = setTimeout(() => {
      isCopied.value = false
    }, 2500)
  }

  if (navigator?.clipboard?.writeText) {
    navigator.clipboard.writeText(url).then(() => {
      setCopied();
    }).catch(() => {
      prompt('Salin tautan berikut:', url);
    });
  } else {
    prompt('Salin tautan berikut:', url);
  }
}

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'Asia/Makassar' })
}

const sanitizeMetaDescription = (rawHtml) => {
  if (!rawHtml) return ''

  // Ganti tag HTML dengan spasi agar teks antar-paragraf tidak menempel
  let text = String(rawHtml).replace(/<[^>]*>/g, ' ')

  const entityMap = {
    '&nbsp;': ' ',
    '&amp;': '&',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&lt;': '<',
    '&gt;': '>',
  }

  text = text
    .replace(/&(nbsp|amp|quot|#39|apos|lt|gt);/gi, (match) => entityMap[match.toLowerCase()] || match)
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/\s+/g, ' ')
    .trim()

  if (!text) return ''

  if (text.length > 160) {
    const truncated = text.substring(0, 157).trim()
    const lastSpace = truncated.lastIndexOf(' ')
    const base = (lastSpace > 120 ? truncated.substring(0, lastSpace) : truncated).replace(/[.,;:\s]+$/, '')
    return base + '...'
  }

  return text
}

const metaSource = computed(() => dokumen.value || ssrMeta.value || null)

const pageTitle = computed(() => metaSource.value?.judul?.trim() || 'Detail Dokumen')
const fullTitle = computed(() => {
  if (!pageTitle.value || pageTitle.value === 'Pemerintah Kabupaten Sinjai') {
    return 'Pemerintah Kabupaten Sinjai'
  }
  if (pageTitle.value.includes('Pemerintah Kabupaten Sinjai')) {
    return pageTitle.value
  }
  return `${pageTitle.value} - Pemerintah Kabupaten Sinjai`
})

const pageDesc = computed(() => {
  if (!metaSource.value) {
    return 'Lihat rincian, pratinjau berkas, dan tautan unduh dokumen informasi publik PPID Pemerintah Kabupaten Sinjai.'
  }
  const doc = metaSource.value

  if (doc.deskripsi) {
    const cleanText = sanitizeMetaDescription(doc.deskripsi)
    if (cleanText) {
      return cleanText
    }
  }

  if (doc.judul?.trim()) {
    return `Lihat rincian, pratinjau berkas, dan tautan unduh dokumen ${doc.judul.trim()} dari PPID Pemkab Sinjai.`
  }

  return 'Lihat rincian, pratinjau berkas, dan tautan unduh dokumen informasi publik PPID Pemerintah Kabupaten Sinjai.'
})

useSeoMeta({
  title: pageTitle,
  ogTitle: fullTitle,
  description: pageDesc,
  ogDescription: pageDesc,
  ogType: 'article',
  ogUrl: pageUrl,
  articlePublishedTime: computed(() => metaSource.value?.published_at || undefined),
  articleModifiedTime: computed(() => metaSource.value?.updated_at || metaSource.value?.published_at || undefined),
  twitterCard: 'summary_large_image',
  twitterTitle: fullTitle,
  twitterDescription: pageDesc,
})

const structuredData = computed(() => {
  if (!metaSource.value) return []

  const doc = metaSource.value
  const docSchema = {
    '@type': 'DigitalDocument',
    '@id': `${pageUrl.value}#document`,
    url: pageUrl.value,
    name: doc.judul,
    headline: doc.judul,
    description: pageDesc.value,
    datePublished: doc.published_at || doc.created_at,
    dateModified: doc.updated_at || doc.published_at || doc.created_at,
    inLanguage: 'id-ID',
    publisher: {
      '@type': 'GovernmentOrganization',
      '@id': `${baseUrl}#organization`,
      name: 'Pemerintah Kabupaten Sinjai',
      url: baseUrl,
    },
    creator: doc.organization?.name
      ? {
          '@type': 'GovernmentOrganization',
          name: formatOrgName(doc.organization.name),
        }
      : undefined,
    encodingFormat: doc.file_path?.toLowerCase().endsWith('.pdf') ? 'application/pdf' : undefined,
    isAccessibleForFree: true,
  }

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl.value}#breadcrumb`,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Beranda',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Informasi Publik',
        item: `${baseUrl}/informasi`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: doc.judul,
        item: pageUrl.value,
      },
    ],
  }

  return [
    {
      key: 'document-jsonld',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [docSchema, breadcrumbSchema],
      }).replace(/</g, '\\u003c'),
    },
  ]
})

useHead({
  link: [
    { key: 'canonical', rel: 'canonical', href: pageUrl }
  ],
  script: structuredData,
})
</script>
