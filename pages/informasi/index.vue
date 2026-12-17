<template>
  <div>
    <div class="relative bg-gradient-to-br from-red-900 via-red-800 to-red-600 pt-28 sm:pt-32 md:pt-36 pb-32 md:pb-36 overflow-hidden">
        <div class="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        <div class="container mx-auto px-4 md:px-6 xl:px-8 max-w-7xl relative z-10 text-center">
            <div class="max-w-4xl mx-auto">
                <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-lg mb-4">
                    {{ pageTitle }}
                </h1>
                <p class="text-red-100 text-base sm:text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
                    Akses dan unduh dokumen resmi Pemerintah Kabupaten Sinjai secara transparan.
                </p>
            </div>
        </div>
        
        <div class="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none transform translate-y-1">
            <svg class="relative block w-full h-[50px] md:h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118,130.83,121.22,201.2,110.53Z" class="fill-slate-50"></path>
            </svg>
        </div>
    </div>

    <div class="bg-slate-50 pb-28 md:pb-36">
        <div class="container mx-auto px-4 md:px-6 xl:px-8 max-w-7xl -mt-12 md:-mt-16 relative z-20">
            <!-- Notifikasi -->
            <div v-if="notification.message" 
                 :role="notification.type === 'red' ? 'alert' : 'status'"
                 aria-live="polite"
                 :class="[
                   'mb-6 px-6 py-4 rounded-2xl shadow-sm flex items-start backdrop-blur-sm relative z-50 border',
                   notification.type === 'red' ? 'bg-red-50/90 border-red-200 text-red-700' : 'bg-emerald-50/90 border-emerald-200 text-emerald-700'
                 ]">
                <div class="flex-shrink-0 mt-0.5">
                    <i :class="notification.type === 'red' ? 'fas fa-exclamation-circle text-red-600 text-xl' : 'fas fa-check-circle text-emerald-600 text-xl'" aria-hidden="true"></i>
                </div>
                <div class="ml-4 flex-1">
                    <p class="text-sm font-bold" :class="notification.type === 'red' ? 'text-red-800' : 'text-emerald-800'">
                        {{ notification.type === 'red' ? 'Perhatian' : 'Berhasil' }}
                    </p>
                    <p class="mt-1 text-sm">{{ notification.message }}</p>
                </div>
                <button type="button" @click="notification.message = ''" aria-label="Tutup notifikasi" class="ml-auto pl-3 text-slate-400 hover:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-lg">
                    <i class="fas fa-times" aria-hidden="true"></i>
                </button>
            </div>

            <div class="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center bg-white p-4 sm:p-6 lg:p-7 rounded-3xl shadow-sm border border-slate-100 hover:border-red-100/80 transition-all duration-300 mb-8 sm:mb-10 relative z-50">
                    <div class="flex-1 min-w-0 relative" style="z-index: 50;">
                        <CustomSelect 
                            v-model="filters.kategori" 
                            :options="kategoriOptions" 
                            labelKey="label" 
                            valueKey="value" 
                            placeholder="Semua Kategori"
                            aria-label="Filter berdasarkan kategori"
                            @change="resetJenis"
                            class="w-full"
                        />
                    </div>
                    
                    <div class="flex-1 min-w-0 relative" style="z-index: 49;">
                        <CustomSelect 
                            v-model="filters.jenis_dokumen" 
                            :options="jenisDokumenOptions" 
                            labelKey="label" 
                            valueKey="value" 
                            :placeholder="jenisDokumenPlaceholder"
                            aria-label="Filter berdasarkan jenis dokumen"
                            @change="applyFilters"
                            class="w-full transition-opacity"
                        />
                    </div>

                    <div class="flex-1 min-w-0 relative" style="z-index: 48;">
                        <CustomSelect 
                            v-model="filters.tahun" 
                            :options="tahunOptions" 
                            labelKey="label" 
                            valueKey="value" 
                            placeholder="Semua Tahun"
                            aria-label="Filter berdasarkan tahun"
                            @change="applyFilters"
                            class="w-full"
                        />
                    </div>

                    <div class="flex-1 min-w-0 relative" style="z-index: 47;">
                        <div class="relative">
                            <input 
                                type="text" 
                                v-model="filters.search" 
                                aria-label="Cari dokumen"
                                placeholder="Cari dokumen..." 
                                class="w-full h-[52px] pl-10 pr-10 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-red-700/10 focus:border-red-700 outline-none transition-all text-sm bg-slate-50/50 focus:bg-white text-slate-800 placeholder:text-slate-500 placeholder:font-medium"
                            >
                            <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                                <i class="fas fa-search text-xs" aria-hidden="true"></i>
                            </div>
                            <button 
                                v-if="filters.search" 
                                @click="filters.search = ''" 
                                type="button" 
                                class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-lg transition-colors"
                                title="Hapus teks pencarian"
                                aria-label="Hapus teks pencarian"
                            >
                                <i class="fas fa-times-circle text-sm" aria-hidden="true"></i>
                            </button>
                        </div>
                    </div>

                    <div class="w-full lg:w-auto flex-none">
                        <button type="button" @click="resetFilters" class="w-full lg:w-auto px-5 lg:px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 shadow-sm rounded-2xl h-[52px] transition-all flex items-center justify-center gap-2 font-bold uppercase tracking-wider text-xs border-2 border-slate-200 hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2" title="Reset Semua Filter">
                            <i class="fas fa-undo-alt text-xs" aria-hidden="true"></i>
                            <span>Reset</span>
                        </button>
                    </div>
            </div>

            <div id="daftar-dokumen" class="scroll-mt-24 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 relative z-10">
                <div class="flex items-center gap-3">
                    <h2 class="text-2xl font-black text-slate-900 uppercase tracking-tight">Daftar Dokumen</h2>
                    <span v-if="!isLoading && totalItems > 0" class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200/60 shadow-sm">
                        {{ totalItems }} Dokumen
                    </span>
                    <span v-else-if="isLoading && totalItems === 0" class="inline-block h-6 w-24 bg-slate-200/70 rounded-full animate-pulse"></span>
                </div>
                <div v-if="!isLoading && totalItems > 0" class="text-xs font-medium text-slate-500">
                    Menampilkan <span class="font-bold text-slate-800">{{ (currentPage - 1) * Number(filters.per_page) + 1 }}-{{ Math.min(currentPage * Number(filters.per_page), totalItems) }}</span> dari <span class="font-bold text-slate-800">{{ totalItems }}</span> dokumen
                </div>
                <div v-else-if="isLoading && totalItems === 0" class="h-4 w-44 bg-slate-200/60 rounded-md animate-pulse"></div>
            </div>

            <!-- Daftar Dokumen -->
            <div class="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden relative min-h-[400px] hover:border-red-100/50 transition-all duration-300" style="z-index: 10;" :aria-busy="isLoading ? 'true' : 'false'">
                    <!-- Overlay Loading (Saat update halaman / pagination ketika data sudah ada) -->
                    <div v-if="isLoading && items.length > 0" role="status" aria-live="polite" class="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/75 backdrop-blur-[2px] rounded-3xl transition-all duration-300">
                        <i class="fas fa-circle-notch fa-spin text-4xl text-red-700 mb-3" aria-hidden="true"></i>
                        <p class="text-slate-700 font-bold text-sm tracking-wide">Memperbarui data...</p>
                    </div>

                    <!-- KONDISI 1: DATA DOKUMEN ADA -->
                    <template v-if="items.length > 0">
                        <div class="hidden md:block overflow-x-auto relative z-10 w-full">
                            <table class="w-full bg-transparent table-fixed min-w-[860px] lg:min-w-full">
                                <thead>
                                    <tr class="bg-slate-50 border-b border-slate-200 text-left">
                                        <th scope="col" class="py-4 px-4 font-bold text-slate-700 text-xs tracking-wider uppercase w-14 text-center">No</th>
                                        <th scope="col" class="py-4 px-6 font-bold text-slate-700 text-xs tracking-wider uppercase min-w-[280px] lg:min-w-[340px]">Judul Dokumen</th>
                                        <th scope="col" class="py-4 px-3 lg:px-6 font-bold text-slate-700 text-xs tracking-wider uppercase w-36 lg:w-44">Kategori & Jenis</th>
                                        <th scope="col" class="py-4 px-3 lg:px-6 font-bold text-slate-700 text-xs tracking-wider uppercase w-40 lg:w-52">Sumber</th>
                                        <th scope="col" class="py-4 px-3 lg:px-6 font-bold text-slate-700 text-xs tracking-wider uppercase w-32 lg:w-36 text-center">Tanggal</th>
                                        <th scope="col" class="py-4 px-3 lg:px-4 font-bold text-slate-700 text-xs tracking-wider uppercase w-16 lg:w-20 text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100">
                                    <tr v-for="(dokumen, index) in items" :key="dokumen.id" class="transition-colors group hover:bg-red-50/40">
                                        <td class="py-4 px-4 text-center align-middle font-bold text-slate-500 text-sm">
                                            {{ (currentPage - 1) * Number(filters.per_page) + index + 1 }}
                                        </td>
                                        <td class="py-4 px-6 whitespace-normal align-middle">
                                            <NuxtLink :to="`/informasi/${dokumen.slug || dokumen.id}`" class="block text-base font-bold text-slate-900 hover:text-red-700 transition-colors duration-200 leading-snug">
                                                {{ dokumen.judul }}
                                            </NuxtLink>
                                        </td>
                                        <td class="py-4 px-3 lg:px-6 whitespace-normal align-middle">
                                            <span class="inline-block px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200/60 mb-1">
                                                {{ dokumen.kategori }}
                                            </span>
                                            <br>
                                            <span class="inline-block px-3 py-1 bg-red-50 text-red-700 text-xs font-semibold rounded-lg border border-red-100 mt-1">
                                                {{ dokumen.jenis_dokumen }}
                                            </span>
                                        </td>
                                        <td class="py-4 px-3 lg:px-6 whitespace-normal align-middle">
                                            <span v-if="dokumen.organization" class="block text-xs font-semibold text-slate-700 leading-snug">
                                                {{ dokumen.organization.name }}
                                            </span>
                                            <span v-else class="text-xs text-slate-500 italic">Pemerintah Kabupaten</span>
                                        </td>
                                        <td class="py-4 px-3 lg:px-6 text-center align-middle">
                                            <span class="inline-block bg-slate-50 px-2.5 lg:px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 border border-slate-200 whitespace-nowrap">
                                                {{ formatDate(dokumen.published_at || dokumen.created_at) }}
                                            </span>
                                        </td>
                                        <td class="py-4 px-3 lg:px-4 text-center align-middle">
                                            <NuxtLink :to="`/informasi/${dokumen.slug || dokumen.id}`" class="inline-flex items-center justify-center w-9 h-9 bg-red-50 hover:bg-red-700 text-red-700 hover:text-white border border-red-200/80 rounded-xl text-sm transition-all duration-300 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2" title="Lihat Detail" :aria-label="`Lihat detail ${dokumen.judul}`">
                                                <i class="fas fa-eye" aria-hidden="true"></i>
                                            </NuxtLink>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
          
                        <div class="block md:hidden relative z-10 p-4 sm:p-6 space-y-4 bg-slate-50/50">
                            <div v-for="dokumen in items" :key="'mob-'+dokumen.id" class="bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-red-100 p-4 sm:p-6 relative flex flex-col group transition-all duration-300">
                                <div>
                                    <NuxtLink :to="`/informasi/${dokumen.slug || dokumen.id}`" class="block text-sm sm:text-base font-bold text-slate-900 hover:text-red-700 transition-colors duration-200 leading-snug">
                                        {{ dokumen.judul }}
                                    </NuxtLink>
                                </div>
          
                                <div class="mt-3.5 pt-3 border-t border-slate-100 flex flex-col gap-2">
                                    <div v-if="dokumen.organization" class="text-xs text-slate-600 font-medium">
                                        {{ dokumen.organization.name }}
                                    </div>
                                    <div class="flex items-center justify-between gap-2 text-xs flex-wrap">
                                        <div class="flex items-center gap-1.5 flex-wrap">
                                            <span class="px-2.5 py-0.5 bg-slate-100 text-slate-700 font-semibold rounded-md text-[11px]">
                                                {{ dokumen.kategori }}
                                            </span>
                                            <span v-if="dokumen.jenis_dokumen" class="px-2.5 py-0.5 bg-red-50 text-red-700 font-semibold rounded-md text-[11px] border border-red-100">
                                                {{ dokumen.jenis_dokumen }}
                                            </span>
                                        </div>
                                        <span class="text-slate-500 font-semibold text-[11px]">
                                            {{ formatDate(dokumen.published_at || dokumen.created_at) }}
                                        </span>
                                    </div>
                                </div>
          
                                <div class="mt-3 pt-3 border-t border-slate-100 flex justify-end">
                                    <NuxtLink :to="`/informasi/${dokumen.slug || dokumen.id}`" class="inline-flex items-center justify-center px-4 py-2 bg-red-50 hover:bg-red-700 text-red-700 hover:text-white border border-red-200/80 rounded-xl text-xs font-bold transition-all duration-300 shadow-sm gap-1.5" title="Lihat Detail">
                                        <i class="fas fa-eye text-xs" aria-hidden="true"></i>
                                        <span>Lihat Detail</span>
                                    </NuxtLink>
                                </div>
                            </div>
                        </div>
                    </template>

                    <!-- KONDISI 2: SKELETON TABLE LOADING (Saat pemuatan awal dokumen) -->
                    <div v-else-if="isLoading" role="status" aria-live="polite" class="w-full">
                        <span class="sr-only">Memuat daftar dokumen...</span>
                        <!-- Skeleton Desktop Table -->
                        <div aria-hidden="true" class="hidden md:block overflow-x-auto relative z-10 w-full">
                            <table class="w-full bg-transparent table-fixed min-w-[860px] lg:min-w-full">
                                <thead>
                                    <tr class="bg-slate-50 border-b border-slate-200 text-left">
                                        <th class="py-4 px-4 font-bold text-slate-700 text-xs tracking-wider uppercase w-14 text-center">No</th>
                                        <th class="py-4 px-6 font-bold text-slate-700 text-xs tracking-wider uppercase min-w-[280px] lg:min-w-[340px]">Judul Dokumen</th>
                                        <th class="py-4 px-3 lg:px-6 font-bold text-slate-700 text-xs tracking-wider uppercase w-36 lg:w-44">Kategori & Jenis</th>
                                        <th class="py-4 px-3 lg:px-6 font-bold text-slate-700 text-xs tracking-wider uppercase w-40 lg:w-52">Sumber</th>
                                        <th class="py-4 px-3 lg:px-6 font-bold text-slate-700 text-xs tracking-wider uppercase w-32 lg:w-36 text-center">Tanggal</th>
                                        <th class="py-4 px-3 lg:px-4 font-bold text-slate-700 text-xs tracking-wider uppercase w-16 lg:w-20 text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100">
                                    <tr v-for="n in 5" :key="'skel-row-' + n" class="animate-pulse">
                                        <td class="py-5 px-4 text-center align-middle">
                                            <div class="h-4 w-6 bg-slate-200/80 rounded mx-auto"></div>
                                        </td>
                                        <td class="py-5 px-6 align-middle">
                                            <div class="h-4 bg-slate-200/80 rounded-lg w-4/5"></div>
                                        </td>
                                        <td class="py-5 px-6 align-middle">
                                            <div class="h-5 w-24 bg-slate-200/70 rounded-lg mb-1.5"></div>
                                            <div class="h-5 w-20 bg-red-100/60 rounded-lg"></div>
                                        </td>
                                        <td class="py-5 px-6 align-middle">
                                            <div class="h-4 w-36 bg-slate-200/70 rounded-lg"></div>
                                        </td>
                                        <td class="py-5 px-6 text-center align-middle">
                                            <div class="h-6 w-24 bg-slate-200/70 rounded-xl mx-auto"></div>
                                        </td>
                                        <td class="py-5 px-4 text-center align-middle">
                                            <div class="w-9 h-9 bg-slate-200/70 rounded-xl mx-auto"></div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <!-- Skeleton Mobile Cards -->
                        <div aria-hidden="true" class="block md:hidden relative z-10 p-4 sm:p-6 space-y-4 bg-slate-50/50">
                            <div v-for="n in 3" :key="'skel-mob-' + n" class="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 sm:p-6 flex flex-col space-y-3.5 animate-pulse">
                                <div class="h-4 bg-slate-200/80 rounded-lg w-4/5"></div>
                                <div class="pt-3 border-t border-slate-100 space-y-2">
                                    <div class="h-3 bg-slate-200/60 rounded w-1/3"></div>
                                    <div class="flex justify-between items-center">
                                        <div class="h-5 w-20 bg-slate-200/70 rounded-md"></div>
                                        <div class="h-3 w-24 bg-slate-200/60 rounded"></div>
                                    </div>
                                </div>
                                <div class="pt-3 border-t border-slate-100 flex justify-end">
                                    <div class="w-9 h-9 bg-slate-200/70 rounded-xl"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- KONDISI 3: BELUM ADA DATA -->
                    <div v-else class="py-20 text-center relative z-10">
                        <div class="flex flex-col items-center justify-center">
                            <div class="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 border border-slate-100">
                                <i class="fas fa-folder-open text-3xl text-slate-300" aria-hidden="true"></i>
                            </div>
                            <h3 class="text-xl font-bold text-slate-800 mb-2">Belum Ada Dokumen</h3>
                            <p class="text-slate-500 font-medium">Silakan sesuaikan filter pencarian Anda.</p>
                        </div>
                    </div>
                    
                    <!-- Pagination (Hanya tampil jika ada lebih dari 1 halaman) -->
                    <div v-if="showPagination && visiblePages.length > 1" class="relative z-10 px-3 sm:px-6 py-4 sm:py-6 border-t border-slate-100 bg-white/80 backdrop-blur-sm flex justify-center">
                        <nav class="inline-flex items-center gap-1 sm:gap-1.5 max-w-full overflow-x-auto rounded-2xl shadow-sm border border-slate-200/80 bg-white p-1.5" aria-label="Navigasi Halaman">
                            <button 
                                type="button"
                                @click="changePage(currentPage - 1)" 
                                :disabled="currentPage === 1" 
                                class="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl text-xs sm:text-sm font-bold text-slate-500 hover:bg-red-50 hover:text-red-700 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                                title="Halaman Sebelumnya"
                                aria-label="Halaman Sebelumnya"
                            >
                                <i class="fas fa-chevron-left text-xs" aria-hidden="true"></i>
                            </button>
                            
                            <template v-for="page in visiblePages" :key="page">
                                <span 
                                    v-if="page === '...'" 
                                    aria-hidden="true"
                                    class="w-7 sm:w-8 h-9 sm:h-10 flex items-center justify-center text-xs sm:text-sm font-bold text-slate-400 select-none tracking-wider"
                                >
                                    ...
                                </span>
                                <button 
                                    v-else 
                                    type="button"
                                    @click="changePage(page)" 
                                    :class="[
                                        'w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700', 
                                        page === currentPage 
                                            ? 'bg-red-700 text-white shadow-md shadow-red-700/25' 
                                            : 'text-slate-600 hover:bg-red-50 hover:text-red-700'
                                    ]"
                                    :title="'Halaman ' + page"
                                    :aria-label="'Halaman ' + page"
                                    :aria-current="page === currentPage ? 'page' : undefined"
                                >
                                    {{ page }}
                                </button>
                            </template>
                            
                            <button 
                                type="button"
                                @click="changePage(currentPage + 1)" 
                                :disabled="currentPage === lastPage" 
                                class="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl text-xs sm:text-sm font-bold text-slate-500 hover:bg-red-50 hover:text-red-700 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                                title="Halaman Selanjutnya"
                                aria-label="Halaman Selanjutnya"
                            >
                                <i class="fas fa-chevron-right text-xs" aria-hidden="true"></i>
                            </button>
                        </nav>
                    </div>
                </div>
        </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, nextTick } from 'vue'

const route = useRoute()
const router = useRouter()

const notification = ref({ type: '', message: '' })
let notificationTimeout = null

watch(() => notification.value.message, (newMsg) => {
  if (newMsg) {
    if (notificationTimeout) clearTimeout(notificationTimeout)
    notificationTimeout = setTimeout(() => {
      notification.value.message = ''
    }, 5000)
  }
})

// OG meta dinamis berbasis filter aktif
const config = useRuntimeConfig()
const rawBaseUrl = config.public?.baseUrl || 'https://sinjaikab.go.id'
const baseUrl = rawBaseUrl.endsWith('/') ? rawBaseUrl.slice(0, -1) : rawBaseUrl
const pageCanonical = `${baseUrl}/informasi`

const sanitizeQueryParam = (val) => {
  if (!val) return ''
  const raw = Array.isArray(val) ? val[0] : val
  return String(raw)
    .replace(/["'<>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60)
}

const pageTitle = computed(() => {
  const search = sanitizeQueryParam(route.query.search)
  const jd = sanitizeQueryParam(route.query.jenis_dokumen)
  const kat = sanitizeQueryParam(route.query.kategori)

  if (search) {
    return `Pencarian "${search}"`
  }
  if (jd) {
    return `Dokumen ${jd}`
  }
  if (kat) {
    return `Informasi ${kat}`
  }
  return 'Informasi Publik'
})

const pageDescription = computed(() => {
  const search = sanitizeQueryParam(route.query.search)
  const jd = sanitizeQueryParam(route.query.jenis_dokumen)
  const kat = sanitizeQueryParam(route.query.kategori)

  if (search) {
    return `Hasil pencarian dokumen "${search}" Pemerintah Kabupaten Sinjai.`
  }
  if (jd || kat) {
    return `Daftar dokumen ${jd || kat} Pemerintah Kabupaten Sinjai.`
  }
  return 'Layanan Informasi Publik Pemerintah Kabupaten Sinjai.'
})

const fullTitle = computed(() => {
  if (!pageTitle.value || pageTitle.value === 'Pemerintah Kabupaten Sinjai') {
    return 'Pemerintah Kabupaten Sinjai'
  }
  return `${pageTitle.value} - Pemerintah Kabupaten Sinjai`
})

useSeoMeta({
  title: pageTitle,
  ogTitle: fullTitle,
  description: pageDescription,
  ogDescription: pageDescription,
  ogUrl: pageCanonical,
  robots: computed(() => (route.query.search ? 'noindex, follow' : 'index, follow, max-image-preview:large')),
  ogImage: `${baseUrl}/meta.png`,
  twitterCard: 'summary_large_image',
  twitterTitle: fullTitle,
  twitterDescription: pageDescription,
  twitterImage: `${baseUrl}/meta.png`,
})

useHead({
  link: [
    { key: 'canonical', rel: 'canonical', href: pageCanonical }
  ],
  script: [
    {
      key: 'collection-jsonld',
      type: 'application/ld+json',
      innerHTML: computed(() => JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${pageCanonical}#webpage`,
            url: pageCanonical,
            name: `${pageTitle.value} - Pemerintah Kabupaten Sinjai`,
            description: pageDescription.value,
            isPartOf: {
              '@type': 'WebSite',
              '@id': `${baseUrl}#website`,
              url: baseUrl,
              name: 'Pemerintah Kabupaten Sinjai'
            },
            publisher: {
              '@type': 'GovernmentOrganization',
              '@id': `${baseUrl}#organization`,
              name: 'Pemerintah Kabupaten Sinjai',
              url: baseUrl
            },
            inLanguage: 'id-ID'
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${pageCanonical}#breadcrumb`,
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Beranda',
                item: baseUrl
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Informasi Publik',
                item: pageCanonical
              }
            ]
          }
        ]
      }))
    }
  ]
})

const filters = ref({
  kategori: route.query.kategori || '',
  jenis_dokumen: route.query.jenis_dokumen || '',
  tahun: route.query.tahun || '',
  search: route.query.search || '',
  per_page: route.query.per_page || '10',
  page: route.query.page || 1
})

const getDownloadUrl = (dokumen) => {
  if (!dokumen || !dokumen.file_path) return '#'
  if (dokumen.file_path.startsWith('http://') || dokumen.file_path.startsWith('https://')) {
    return dokumen.file_path
  }
  return `https://ppidkab.sinjaikab.go.id/storage/${dokumen.file_path}`
}


const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Makassar' })
}

const getPpidApiUrl = (path = '') => {
  const base = import.meta.dev ? '/api/ppid' : 'https://ppidkab.sinjaikab.go.id/api/v1'
  return path ? `${base}/${path}` : base
}

const cleanFilters = computed(() => {
  const p = {}
  if (filters.value.kategori) p.kategori = filters.value.kategori
  if (filters.value.jenis_dokumen) p.jenis_dokumen = filters.value.jenis_dokumen
  if (filters.value.tahun) p.tahun = filters.value.tahun
  if (filters.value.search) p.search = filters.value.search
  if (filters.value.per_page && String(filters.value.per_page) !== '10') p.per_page = filters.value.per_page
  if (filters.value.page && Number(filters.value.page) > 1) p.page = filters.value.page
  return p
})

const filterHash = computed(() => new URLSearchParams(cleanFilters.value).toString() || 'all')
const persistentKategoriJenis = useState('ppid-kategori-jenis', () => ({}))

const { data, pending: isLoading, refresh } = useAsyncData(
  'informasi-pemkab-' + filterHash.value,
  () => $fetch(getPpidApiUrl('informasi-pemkab'), { 
    params: cleanFilters.value,
    timeout: 10000
  }),
  { 
    watch: [cleanFilters], 
    server: false,
    transform: (res) => {
      if (!res) return res
      if (res.kategori_jenis && Object.keys(res.kategori_jenis).length > 0) {
        persistentKategoriJenis.value = res.kategori_jenis
      }
      return {
        _filtersHash: JSON.stringify(cleanFilters.value),
        kategori_jenis: res.kategori_jenis || persistentKategoriJenis.value || {},
        data: {
          current_page: res.data?.current_page || 1,
          last_page: res.data?.last_page || 1,
          total: res.data?.total || 0,
          data: (res.data?.data || []).map((item) => ({
            id: item.id,
            judul: item.judul,
            slug: item.slug,
            kategori: item.kategori,
            jenis_dokumen: item.jenis_dokumen,
            file_path: item.file_path,
            published_at: item.published_at,
            created_at: item.created_at,
            organization: item.organization ? {
              name: item.organization.name,
            } : null
          }))
        }
      }
    }
  }
)

if (data.value?.kategori_jenis && Object.keys(data.value.kategori_jenis).length > 0) {
  persistentKategoriJenis.value = data.value.kategori_jenis
}

onMounted(() => {
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const currentFilterStr = JSON.stringify(cleanFilters.value)
  const cachedFilterStr = data.value?._filtersHash

  // Jika data belum ada atau data di cache tidak sama persis dengan query saat ini, lakukan refresh
  if (!data.value || cachedFilterStr !== currentFilterStr) {
    refresh()
  }
})

const kategori_jenis = computed(() => {
  if (data.value?.kategori_jenis && Object.keys(data.value.kategori_jenis).length > 0) {
    return data.value.kategori_jenis
  }
  return persistentKategoriJenis.value || {}
})

const currentYear = new Date().getFullYear()
const availableYears = Array.from({ length: currentYear - 2000 + 1 }, (_, i) => currentYear - i)

const tahunOptions = [
  { label: 'Semua Tahun', value: '' },
  ...availableYears.map(y => ({ label: y.toString(), value: y.toString() }))
]

const kategoriOptions = computed(() => {
    const opts = [{ label: 'Semua Kategori', value: '' }]
    const catSet = new Set()
    if (kategori_jenis.value) {
      Object.keys(kategori_jenis.value).forEach(k => catSet.add(k))
    }
    if (items.value && Array.isArray(items.value)) {
      items.value.forEach(item => {
        if (item.kategori) catSet.add(item.kategori)
      })
    }
    catSet.forEach(k => opts.push({ label: k, value: k }))
    return opts
})

const jenisDokumenPlaceholder = computed(() => {
    return 'Semua Jenis Dokumen'
})

const jenisDokumenOptions = computed(() => {
    const opts = [{ label: 'Semua Jenis Dokumen', value: '' }]
    const kj = kategori_jenis.value
    if (!kj) return opts

    const typeSet = new Set()
    if (filters.value.kategori && kj[filters.value.kategori]) {
        kj[filters.value.kategori].forEach(j => typeSet.add(j))
    } else {
        for (const cat in kj) {
            if (Array.isArray(kj[cat])) {
                for (let i = 0; i < kj[cat].length; i++) {
                    typeSet.add(kj[cat][i])
                }
            }
        }
    }

    if (items.value && Array.isArray(items.value)) {
        items.value.forEach(item => {
            if (!filters.value.kategori || item.kategori === filters.value.kategori) {
                if (item.jenis_dokumen) {
                    item.jenis_dokumen.split(',').forEach(part => {
                        const trimmed = part.trim()
                        if (trimmed) typeSet.add(trimmed)
                    })
                }
            }
        })
    }

    const allTypes = Array.from(typeSet).sort()
    allTypes.forEach(j => opts.push({ label: j, value: j }))
    return opts
})

const items = computed(() => data.value?.data?.data || [])
const totalItems = computed(() => Number(data.value?.data?.total) || 0)
const perPageNumber = computed(() => Number(filters.value.per_page) || 10)
const currentPage = computed(() => Number(data.value?.data?.current_page) || 1)
const lastPage = computed(() => {
  const total = totalItems.value
  const perPage = perPageNumber.value
  if (total <= perPage) return 1
  return Number(data.value?.data?.last_page) || Math.max(1, Math.ceil(total / perPage))
})

const showPagination = computed(() => {
  if (isLoading.value) return false
  if (!items.value || items.value.length === 0) return false
  if (totalItems.value <= perPageNumber.value) return false
  if (lastPage.value <= 1) return false
  return true
})

const visiblePages = computed(() => {
  const current = currentPage.value
  const last = lastPage.value
  if (last <= 1) return []
  if (last <= 7) {
    return Array.from({ length: last }, (_, i) => i + 1)
  }
  if (current <= 4) {
    return [1, 2, 3, 4, 5, '...', last]
  }
  if (current >= last - 3) {
    return [1, '...', last - 4, last - 3, last - 2, last - 1, last]
  }
  return [1, '...', current - 1, current, current + 1, '...', last]
})

const resetJenis = () => {
  filters.value.jenis_dokumen = ''
  applyFilters()
}

const scrollToTable = () => {
  if (import.meta.client) {
    nextTick(() => {
      const el = document.getElementById('daftar-dokumen')
      if (el) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
      }
    })
  }
}

const applyFilters = () => {
  filters.value.page = 1
  updateRoute()
  scrollToTable()
}

const resetFilters = () => {
  filters.value = {
    kategori: '',
    jenis_dokumen: '',
    tahun: '',
    search: '',
    per_page: '10',
    page: 1
  }
  updateRoute()
  scrollToTable()
}

const changePage = (p) => {
  if (p >= 1 && p <= lastPage.value) {
    filters.value.page = p
    updateRoute()
    scrollToTable()
  }
}

const updateRoute = () => {
  const query = {}
  if (filters.value.kategori) query.kategori = filters.value.kategori
  if (filters.value.jenis_dokumen) query.jenis_dokumen = filters.value.jenis_dokumen
  if (filters.value.tahun) query.tahun = filters.value.tahun
  if (filters.value.search) query.search = filters.value.search
  if (filters.value.per_page && String(filters.value.per_page) !== '10') query.per_page = filters.value.per_page
  if (filters.value.page && Number(filters.value.page) > 1) query.page = filters.value.page

  router.push({ query })
}

let searchDebounceTimeout = null
watch(
  () => filters.value.search,
  (newVal, oldVal) => {
    if (newVal !== oldVal) {
      if (searchDebounceTimeout) clearTimeout(searchDebounceTimeout)
      searchDebounceTimeout = setTimeout(() => {
        applyFilters()
      }, 400)
    }
  }
)

watch(
  () => route.query,
  (newQuery) => {
    filters.value = {
      kategori: newQuery.kategori || '',
      jenis_dokumen: newQuery.jenis_dokumen || '',
      tahun: newQuery.tahun || '',
      search: newQuery.search || '',
      per_page: newQuery.per_page || '10',
      page: Number(newQuery.page) || 1
    }
  },
  { deep: true }
)
</script>
