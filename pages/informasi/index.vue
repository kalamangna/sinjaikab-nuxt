<template>
  <div>
    <!-- Header Halaman -->
    <section class="bg-civic-band text-white border-b-2 border-civic-gold-accent print:bg-white print:text-civic-ink print:pt-4 print:pb-4 print:border-b print:border-civic-line pt-[calc(4rem+2rem+env(safe-area-inset-top))] md:pt-[calc(6.5rem+3rem+env(safe-area-inset-top))] pb-8 md:pb-12">
      <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem]">
        <Breadcrumbs
          theme="dark"
          :breadcrumbs="[
            { title: 'Beranda', url: '/' },
            { title: 'Informasi Publik' }
          ]"
        />
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="max-w-2xl">
            <h1 class="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white print:text-civic-ink leading-[1.06] tracking-[-0.02em] mb-3.5">
              {{ pageTitle }}
            </h1>
            <div aria-hidden="true" class="w-14 h-[3px] bg-civic-gold-accent print:bg-civic-emerald mb-3.5"></div>
            <p class="text-civic-sage-light print:text-civic-muted text-sm sm:text-base md:text-lg leading-relaxed">
              Cari dan unduh dokumen resmi.
            </p>
          </div>
          <div
            v-if="!isLoading && totalItems > 0"
            class="print:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-civic-emerald border border-white/25 text-xs text-white self-start md:self-auto shrink-0"
          >
            <span aria-hidden="true" class="w-2 h-2 rounded-full bg-civic-gold-bright"></span>
            <span class="font-mono font-semibold tabular-nums">{{ totalItems }} Dokumen</span>
          </div>
        </div>
      </div>
    </section>

    <div class="bg-civic-paper pt-8 pb-10 md:py-12">
        <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem] relative z-20">
            <!-- Notifikasi -->
            <div v-if="notification.message" 
                 :role="notification.type === 'red' ? 'alert' : 'status'"
                 aria-live="polite"
                 :class="[
                   'mb-6 px-4 py-3.5 rounded-xl flex items-start border',
                   notification.type === 'red' ? 'bg-civic-danger/10 border-civic-danger/35 text-civic-danger' : 'bg-civic-variant border-civic-line text-civic-accent'
                 ]">
                <div class="flex-shrink-0 mt-0.5">
                    <AppIcon :name="notification.type === 'red' ? 'circle-exclamation' : 'circle-check'" :class="notification.type === 'red' ? 'text-civic-danger text-base' : 'text-civic-accent text-base'" />
                </div>
                <div class="ml-3 flex-1">
                    <p class="text-sm font-semibold" :class="notification.type === 'red' ? 'text-civic-danger' : 'text-civic-accent'">
                        {{ notification.type === 'red' ? 'Perhatian' : 'Berhasil' }}
                    </p>
                    <p class="mt-0.5 text-sm text-civic-ink">{{ notification.message }}</p>
                </div>
                <button type="button" @click="notification.message = ''" aria-label="Tutup notifikasi" class="ml-auto -mr-2 -my-2 min-w-11 min-h-11 flex items-center justify-center text-civic-muted hover:text-civic-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent rounded">
                    <AppIcon name="xmark" class="text-sm" />
                </button>
            </div>

            <!-- Bilah Filter -->
            <div class="print:hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center bg-civic-card p-4 sm:p-5 rounded-xl border border-civic-line mb-8 relative z-50">
                    <div class="lg:col-span-3 min-w-0 relative z-10 focus-within:z-50 has-[.custom-select-open]:z-50">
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
                    
                    <div class="lg:col-span-3 min-w-0 relative z-10 focus-within:z-50 has-[.custom-select-open]:z-50">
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

                    <div class="lg:col-span-2 min-w-0 relative z-10 focus-within:z-50 has-[.custom-select-open]:z-50">
                        <CustomSelect 
                            v-model="filters.tahun" 
                            :options="tahunOptions" 
                            labelKey="label" 
                            valueKey="value" 
                            placeholder="Semua Tahun"
                            aria-label="Filter berdasarkan tahun"
                            :searchable="false"
                            @change="applyFilters"
                            class="w-full"
                        />
                    </div>

                    <div class="lg:col-span-3 min-w-0 relative z-10">
                        <div class="relative">
                            <input 
                                ref="searchInputRef"
                                type="text" 
                                v-model="filters.search" 
                                @input="handleSearchInput"
                                @keydown.enter.prevent="submitSearchNow"
                                aria-label="Cari dokumen"
                                placeholder="Cari judul dokumen" 
                                class="w-full h-11 pl-9 pr-11 border border-civic-outline rounded-lg focus:outline-none focus:border-civic-accent focus:ring-2 focus:ring-civic-accent focus:ring-offset-1 focus:ring-offset-civic-card transition-colors text-base sm:text-sm bg-civic-card text-civic-ink placeholder:text-civic-muted"
                            >
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-civic-muted">
                                <AppIcon name="magnifying-glass" class="text-xs" />
                            </div>
                            <button 
                                v-if="filters.search" 
                                @click="clearSearch" 
                                type="button" 
                                class="absolute inset-y-0 right-0 min-w-11 flex items-center justify-center text-civic-muted hover:text-civic-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent rounded-r-lg transition-colors"
                                title="Hapus teks pencarian"
                                aria-label="Hapus teks pencarian"
                            >
                                <AppIcon name="xmark" class="text-sm" />
                            </button>
                        </div>
                    </div>

                    <div class="sm:col-span-2 lg:col-span-1">
                        <button
                            type="button"
                            :disabled="!canReset"
                            @click="resetFilters()"
                            class="w-full h-11 px-4 lg:px-2 bg-civic-surface enabled:hover:bg-civic-variant active:bg-civic-line disabled:opacity-45 disabled:cursor-not-allowed text-civic-ink rounded-lg transition-colors flex items-center justify-center gap-2 lg:gap-0 xl:gap-1.5 font-semibold text-sm whitespace-nowrap border border-civic-line focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-1 focus-visible:ring-offset-civic-card"
                            title="Reset Filter"
                            aria-label="Reset filter"
                        >
                            <AppIcon name="rotate-left" class="text-xs" />
                            <span class="lg:sr-only xl:not-sr-only">Reset</span>
                        </button>
                    </div>
            </div>

            <div id="daftar-dokumen" class="scroll-mt-[calc(4rem+1rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1rem+env(safe-area-inset-top))] flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-2 pb-3 mb-5 border-b-2 border-civic-accent relative z-10">
                <div class="flex items-center gap-3">
                    <h2 ref="resultsHeadingRef" tabindex="-1" class="scroll-mt-[calc(4rem+1rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+1rem+env(safe-area-inset-top))] font-display text-2xl sm:text-3xl font-bold text-civic-ink tracking-[-0.015em] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-paper">Daftar Dokumen</h2>
                </div>
                <div v-if="totalItems > 0" class="text-xs text-civic-muted tabular-nums transition-opacity" :class="{ 'opacity-60': isLoading }">
                    Menampilkan <span class="font-semibold text-civic-ink">{{ (currentPage - 1) * Number(filters.per_page) + 1 }}–{{ Math.min(currentPage * Number(filters.per_page), totalItems) }}</span> dari <span class="font-semibold text-civic-ink">{{ totalItems }}</span> dokumen
                </div>
                <div v-else-if="isLoading && totalItems === 0" class="h-4 w-44 bg-civic-surface rounded animate-pulse motion-reduce:animate-none"></div>
            </div>

            <!-- Daftar Dokumen -->
            <div class="bg-civic-card rounded-xl border border-civic-line overflow-hidden relative min-h-[380px]" style="z-index: 10;" :aria-busy="isLoading ? 'true' : 'false'">
                    <!-- Overlay Loading -->
                    <div v-if="isLoading && items.length > 0" role="status" aria-live="polite" class="absolute inset-0 z-50 flex flex-col items-center justify-center bg-civic-card/80 rounded-xl">
                        <AppIcon name="circle-notch" class="animate-spin motion-reduce:animate-none text-3xl text-civic-accent mb-2.5" />
                        <p class="text-civic-ink font-semibold text-sm">Memuat dokumen...</p>
                    </div>

                    <!-- KONDISI 1: DATA DOKUMEN ADA -->
                    <template v-if="items.length > 0">
                        <div tabindex="0" role="region" aria-label="Daftar dokumen informasi publik" class="hidden lg:block overflow-x-auto relative z-10 w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent">
                            <table aria-label="Daftar dokumen informasi publik" class="w-full bg-transparent table-fixed">
                                <thead>
                                    <tr class="bg-civic-surface border-b-2 border-civic-accent/80 text-left">
                                        <th scope="col" class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-12 xl:w-14 text-center">No</th>
                                        <th scope="col" class="py-3.5 px-4 xl:px-5 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase">Judul Dokumen</th>
                                        <th scope="col" class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-52 xl:w-64 3xl:w-72">Kategori &amp; Jenis</th>
                                        <th scope="col" class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-44 xl:w-56 3xl:w-80">Instansi</th>
                                        <th scope="col" class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-36 whitespace-nowrap text-center">Tgl. Publikasi</th>
                                        <th scope="col" class="print:hidden py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-20 text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-civic-line">
                                    <tr v-for="(dokumen, index) in items" :key="dokumen.id" class="transition-colors hover:bg-civic-paper">
                                        <td class="py-4 px-3 xl:px-4 text-center align-middle font-mono font-medium text-xs text-civic-muted tabular-nums">
                                            {{ String((currentPage - 1) * Number(filters.per_page) + index + 1).padStart(2, '0') }}
                                        </td>
                                        <td class="py-4 px-4 xl:px-5 whitespace-normal align-middle">
                                            <NuxtLink :to="`/informasi/${dokumen.slug || dokumen.id}`" class="block text-sm lg:text-[15px] font-semibold text-civic-ink hover:text-civic-accent transition-colors leading-snug rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent">
                                                {{ dokumen.judul }}
                                            </NuxtLink>
                                        </td>
                                        <td class="py-4 px-3 xl:px-4 whitespace-normal align-middle">
                                            <UiDocumentBadges :category="dokumen.kategori" :types="dokumen.jenis_dokumen" />
                                        </td>
                                        <td class="py-4 px-3 xl:px-4 whitespace-normal align-middle">
                                            <span class="block text-xs font-medium text-civic-muted leading-snug">
                                                {{ formatOrgName(dokumen.organization?.name) }}
                                            </span>
                                        </td>
                                        <td class="py-4 px-3 xl:px-4 text-center align-middle">
                                            <span class="text-xs font-medium text-civic-muted tabular-nums whitespace-nowrap">
                                                {{ formatDate(dokumen.published_at || dokumen.created_at) }}
                                            </span>
                                        </td>
                                        <td class="print:hidden py-4 px-3 xl:px-4 text-center align-middle">
                                            <NuxtLink :to="`/informasi/${dokumen.slug || dokumen.id}`" class="inline-flex items-center justify-center w-11 h-11 [@media(pointer:fine)]:w-10 [@media(pointer:fine)]:h-10 bg-civic-card hover:bg-civic-emerald text-civic-ink hover:text-white border border-civic-line hover:border-civic-accent rounded-lg text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-1" title="Lihat Detail" :aria-label="`Lihat detail ${dokumen.judul}`">
                                                <AppIcon name="eye" />
                                            </NuxtLink>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
          
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:hidden relative z-10 gap-px bg-civic-line">
                            <div v-for="dokumen in items" :key="'mob-'+dokumen.id" class="bg-civic-card p-4 sm:p-5 flex flex-col justify-between gap-3">
                                <div class="space-y-2.5">
                                    <NuxtLink :to="`/informasi/${dokumen.slug || dokumen.id}`" class="block text-sm sm:text-base font-semibold text-civic-ink hover:text-civic-accent transition-colors leading-snug rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent">
                                        {{ dokumen.judul }}
                                    </NuxtLink>
              
                                    <div class="text-xs text-civic-muted font-medium">
                                        {{ formatOrgName(dokumen.organization?.name) }}
                                    </div>

                                    <UiDocumentBadges :category="dokumen.kategori" :types="dokumen.jenis_dokumen" />
                                </div>

                                <div class="flex items-center justify-between gap-2 pt-3 border-t border-civic-line">
                                    <span class="text-[11px] font-medium text-civic-muted tabular-nums">
                                        {{ formatDate(dokumen.published_at || dokumen.created_at) }}
                                    </span>
                                    <NuxtLink :to="`/informasi/${dokumen.slug || dokumen.id}`" class="print:hidden inline-flex items-center justify-center min-h-11 px-4 bg-civic-emerald hover:bg-civic-band active:bg-civic-forest text-white rounded-lg text-xs font-semibold transition-colors gap-1.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2" title="Lihat Detail" :aria-label="`Lihat detail ${dokumen.judul}`">
                                        <AppIcon name="eye" class="text-[11px]" />
                                        <span>Lihat Detail</span>
                                    </NuxtLink>
                                </div>
                            </div>
                        </div>
                    </template>

                    <!-- KONDISI 2: SKELETON TABLE LOADING -->
                    <div v-else-if="isLoading" role="status" aria-live="polite" class="w-full">
                        <span class="sr-only">Memuat daftar dokumen...</span>
                        <!-- Skeleton Desktop Table -->
                        <div aria-hidden="true" class="hidden lg:block overflow-x-auto relative z-10 w-full">
                            <table aria-label="Daftar dokumen informasi publik" class="w-full bg-transparent table-fixed">
                                <thead>
                                    <tr class="bg-civic-surface border-b-2 border-civic-accent/80 text-left">
                                        <th class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-12 xl:w-14 text-center">No</th>
                                        <th class="py-3.5 px-4 xl:px-5 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase">Judul Dokumen</th>
                                        <th class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-52 xl:w-64 3xl:w-72">Kategori &amp; Jenis</th>
                                        <th class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-44 xl:w-56 3xl:w-80">Instansi</th>
                                        <th class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-36 whitespace-nowrap text-center">Tgl. Publikasi</th>
                                        <th class="py-3.5 px-3 xl:px-4 font-semibold text-civic-ink/80 text-[11px] tracking-wider uppercase w-20 text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-civic-line">
                                    <tr v-for="n in 5" :key="'skel-row-' + n" class="animate-pulse motion-reduce:animate-none">
                                        <td class="py-5 px-3 xl:px-4 text-center"><div class="h-3.5 w-6 bg-civic-surface rounded mx-auto"></div></td>
                                        <td class="py-5 px-4 xl:px-5"><div class="h-4 bg-civic-surface rounded w-4/5"></div></td>
                                        <td class="py-5 px-3 xl:px-4"><div class="flex gap-1.5"><div class="h-5 w-24 bg-civic-surface rounded"></div><div class="h-5 w-16 bg-civic-variant rounded"></div></div></td>
                                        <td class="py-5 px-3 xl:px-4"><div class="h-3.5 w-32 bg-civic-surface rounded"></div></td>
                                        <td class="py-5 px-3 xl:px-4 text-center"><div class="h-3.5 w-20 bg-civic-surface rounded mx-auto"></div></td>
                                        <td class="py-5 px-3 xl:px-4 text-center"><div class="w-10 h-10 bg-civic-surface rounded-lg mx-auto"></div></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <!-- Skeleton Mobile Cards -->
                        <div aria-hidden="true" class="grid grid-cols-1 md:grid-cols-2 lg:hidden relative z-10 gap-px bg-civic-line">
                            <div v-for="n in 4" :key="'skel-mob-' + n" class="bg-civic-card p-5 space-y-3 animate-pulse motion-reduce:animate-none">
                                <div class="h-4 bg-civic-surface rounded w-4/5"></div>
                                <div class="h-3 bg-civic-surface rounded w-1/3"></div>
                                <div class="flex gap-2">
                                    <div class="h-5 w-20 bg-civic-surface rounded"></div>
                                    <div class="h-5 w-16 bg-civic-variant rounded"></div>
                                </div>
                                <div class="pt-2 flex justify-between items-center border-t border-civic-line">
                                    <div class="h-3 w-24 bg-civic-surface rounded"></div>
                                    <div class="h-9 w-28 bg-civic-surface rounded-lg"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- KONDISI 3: BELUM ADA DATA -->
                    <div v-else class="py-20 px-4 text-center relative z-10">
                        <div class="flex flex-col items-center justify-center">
                            <div class="w-14 h-14 bg-civic-surface rounded-xl flex items-center justify-center mb-4 border border-civic-line">
                                <AppIcon name="folder-open" class="text-2xl text-civic-muted" />
                            </div>
                            <h3 class="font-sans text-lg font-semibold text-civic-ink mb-1">
                                {{ hasActiveFilters ? 'Dokumen Tidak Ditemukan' : 'Belum Ada Dokumen' }}
                            </h3>
                            <p class="text-sm text-civic-muted max-w-sm">
                                {{ hasActiveFilters ? 'Ubah kata kunci atau reset filter.' : 'Muat ulang halaman nanti.' }}
                            </p>
                            <button
                                v-if="hasActiveFilters"
                                type="button"
                                @click="resetFilters(true)"
                                class="mt-5 inline-flex items-center justify-center gap-2 min-h-11 px-5 bg-civic-emerald hover:bg-civic-band text-white rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2"
                            >
                                <AppIcon name="rotate-left" class="text-xs" />
                                <span>Reset Filter</span>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Pagination -->
                    <div v-if="showPagination && visiblePages.length > 1" class="print:hidden relative z-10 px-4 py-5 border-t border-civic-line bg-civic-paper flex justify-center transition-opacity" :class="{ 'opacity-60 pointer-events-none': isLoading }">
                        <nav class="inline-flex items-center gap-1.5 p-1 max-w-full overflow-x-auto" aria-label="Navigasi Halaman">
                            <button 
                                type="button"
                                @click="changePage(currentPage - 1)" 
                                :disabled="currentPage === 1" 
                                class="w-11 h-11 [@media(pointer:fine)]:w-10 [@media(pointer:fine)]:h-10 flex items-center justify-center rounded-lg border border-civic-line bg-civic-card text-xs font-semibold text-civic-ink hover:bg-civic-surface disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-paper"
                                title="Halaman Sebelumnya"
                                aria-label="Halaman Sebelumnya"
                            >
                                <AppIcon name="chevron-left" class="text-xs" />
                            </button>
                            
                            <template v-for="page in visiblePages" :key="page">
                                <span 
                                    v-if="page === '...'" 
                                    aria-hidden="true"
                                    class="w-7 h-11 md:h-10 flex items-center justify-center text-xs font-semibold text-civic-muted select-none"
                                >
                                    ...
                                </span>
                                <button 
                                    v-else 
                                    type="button"
                                    @click="changePage(page)" 
                                    :class="[
                                        'w-11 h-11 [@media(pointer:fine)]:w-10 [@media(pointer:fine)]:h-10 flex items-center justify-center font-mono text-xs sm:text-sm font-semibold tabular-nums rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-paper', 
                                        page === currentPage 
                                            ? 'bg-civic-emerald border-civic-emerald text-white' 
                                            : 'bg-civic-card border-civic-line text-civic-ink hover:bg-civic-surface'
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
                                class="w-11 h-11 [@media(pointer:fine)]:w-10 [@media(pointer:fine)]:h-10 flex items-center justify-center rounded-lg border border-civic-line bg-civic-card text-xs font-semibold text-civic-ink hover:bg-civic-surface disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-paper"
                                title="Halaman Selanjutnya"
                                aria-label="Halaman Selanjutnya"
                            >
                                <AppIcon name="chevron-right" class="text-xs" />
                            </button>
                        </nav>
                    </div>
                </div>
        </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'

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
    return `Hasil pencarian dokumen "${search}" di arsip PPID Pemerintah Kabupaten Sinjai beserta tautan unduh.`
  }
  if (jd || kat) {
    return `Daftar dokumen publik ${jd || kat} di arsip PPID Pemerintah Kabupaten Sinjai beserta tautan unduh.`
  }
  return 'Cari, saring, dan unduh dokumen informasi publik resmi PPID Pemkab Sinjai dengan pratinjau berkas online.'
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
  twitterCard: 'summary_large_image',
  twitterTitle: fullTitle,
  twitterDescription: pageDescription,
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
      }).replace(/</g, '\\u003c'))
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

// Pisahkan teks input dari query aktif agar permintaan API tidak terkirim di tiap ketikan
const appliedSearch = ref(String(route.query.search || '').trim())

const searchInputRef = ref(null)
const resultsHeadingRef = ref(null)

const hasActiveFilters = computed(() =>
  Boolean(
    filters.value.kategori ||
    filters.value.jenis_dokumen ||
    filters.value.tahun ||
    String(filters.value.search || '').trim()
  )
)

const canReset = computed(() =>
  Boolean(
    hasActiveFilters.value ||
    Number(filters.value.page) > 1 ||
    String(filters.value.per_page || '10') !== '10'
  )
)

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
  if (appliedSearch.value) p.search = appliedSearch.value
  if (filters.value.per_page && String(filters.value.per_page) !== '10') p.per_page = filters.value.per_page
  if (filters.value.page && Number(filters.value.page) > 1) p.page = filters.value.page
  return p
})

const cleanFiltersKey = computed(() => JSON.stringify(cleanFilters.value))

const persistentKategoriJenis = useState('ppid-kategori-jenis', () => ({}))

const { data, pending: isLoading, refresh } = useAsyncData(
  'informasi-pemkab',
  () => $fetch(getPpidApiUrl('informasi-pemkab'), { 
    params: cleanFilters.value,
    timeout: 10000
  }),
  { 
    // Pantau string ter-serialisasi agar pergantian referensi objek filters tidak memicu fetch ganda
    watch: [cleanFiltersKey], 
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
            tahun: item.tahun,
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

const currentYear = Number(
  new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone: 'Asia/Makassar' }).format(new Date())
)
const availableYears = useState('ppid-available-years', () => [])
const yearsLoadFailed = ref(false)

const fetchAvailableYears = async () => {
  if (!import.meta.client || availableYears.value.length > 0) return
  try {
    const cached = sessionStorage.getItem('ppid_available_years')
    if (cached) {
      const parsed = JSON.parse(cached)
      if (Array.isArray(parsed) && parsed.length > 0) {
        availableYears.value = parsed
        return
      }
    }
  } catch {
    // Abaikan jika sessionStorage tidak tersedia
  }
  try {
    const res = await $fetch(getPpidApiUrl('informasi-pemkab'), {
      params: { per_page: 100 },
      timeout: 8000,
    })
    const rows = Array.isArray(res?.data?.data) ? res.data.data : []
    const yearSet = new Set()
    for (const row of rows) {
      const y = String(row?.tahun || '').trim()
      if (/^\d{4}$/.test(y)) yearSet.add(y)
    }
    if (yearSet.size > 0) {
      const sorted = Array.from(yearSet).sort((a, b) => Number(b) - Number(a))
      availableYears.value = sorted
      try {
        sessionStorage.setItem('ppid_available_years', JSON.stringify(sorted))
      } catch {
        // Abaikan batas penyimpanan peramban
      }
    } else {
      yearsLoadFailed.value = true
    }
  } catch {
    yearsLoadFailed.value = true
  }
}

onMounted(() => {
  fetchAvailableYears()
})

const tahunOptions = computed(() => {
  const yearSet = new Set(availableYears.value)
  if (Array.isArray(items.value)) {
    for (const item of items.value) {
      const y = String(item?.tahun || '').trim()
      if (/^\d{4}$/.test(y)) yearSet.add(y)
    }
  }
  const activeYear = String(filters.value.tahun || '').trim()
  if (/^\d{4}$/.test(activeYear)) yearSet.add(activeYear)
  if (yearSet.size === 0 && yearsLoadFailed.value) {
    for (let i = 0; i < 3; i++) yearSet.add(String(currentYear - i))
  }
  const sorted = Array.from(yearSet).sort((a, b) => Number(b) - Number(a))
  return [
    { label: 'Semua Tahun', value: '' },
    ...sorted.map(y => ({ label: y, value: y }))
  ]
})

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

let searchDebounceTimeout = null

const applyFilters = (shouldScroll = false) => {
  filters.value.page = 1
  updateRoute()
  if (shouldScroll === true) scrollToTable()
}

const commitSearch = (shouldScroll = false) => {
  if (searchDebounceTimeout) {
    clearTimeout(searchDebounceTimeout)
    searchDebounceTimeout = null
  }
  const nextSearch = String(filters.value.search || '').trim()
  if (nextSearch === appliedSearch.value && String(route.query.search || '').trim() === nextSearch) {
    return
  }
  appliedSearch.value = nextSearch
  applyFilters(shouldScroll)
}

const handleSearchInput = () => {
  if (searchDebounceTimeout) clearTimeout(searchDebounceTimeout)
  searchDebounceTimeout = setTimeout(() => {
    commitSearch(false)
  }, 400)
}

const submitSearchNow = () => {
  commitSearch(false)
}

const clearSearch = () => {
  filters.value.search = ''
  commitSearch(false)
  searchInputRef.value?.focus()
}

const resetFilters = (focusResults = false) => {
  if (!canReset.value) return
  if (searchDebounceTimeout) {
    clearTimeout(searchDebounceTimeout)
    searchDebounceTimeout = null
  }
  appliedSearch.value = ''
  filters.value = {
    kategori: '',
    jenis_dokumen: '',
    tahun: '',
    search: '',
    per_page: '10',
    page: 1
  }
  if (Object.keys(route.query).length > 0) {
    updateRoute()
  }
  if (focusResults) {
    nextTick(() => resultsHeadingRef.value?.focus())
  }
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
  if (appliedSearch.value) query.search = appliedSearch.value
  if (filters.value.per_page && String(filters.value.per_page) !== '10') query.per_page = filters.value.per_page
  if (filters.value.page && Number(filters.value.page) > 1) query.page = filters.value.page

  router.push({ query })
}

watch(
  () => route.query,
  (newQuery) => {
    if (searchDebounceTimeout) {
      clearTimeout(searchDebounceTimeout)
      searchDebounceTimeout = null
    }
    const nextSearch = String(newQuery.search || '')
    const nextFilters = {
      kategori: String(newQuery.kategori || ''),
      jenis_dokumen: String(newQuery.jenis_dokumen || ''),
      tahun: String(newQuery.tahun || ''),
      search: nextSearch,
      per_page: String(newQuery.per_page || '10'),
      page: Number(newQuery.page) || 1
    }
    const current = filters.value
    const isSame =
      String(current.kategori || '') === nextFilters.kategori &&
      String(current.jenis_dokumen || '') === nextFilters.jenis_dokumen &&
      String(current.tahun || '') === nextFilters.tahun &&
      String(current.search || '') === nextFilters.search &&
      String(current.per_page || '10') === nextFilters.per_page &&
      (Number(current.page) || 1) === nextFilters.page
    if (isSame && appliedSearch.value === nextSearch.trim()) return

    appliedSearch.value = nextSearch.trim()
    filters.value = nextFilters
  },
  { deep: true }
)

onUnmounted(() => {
  if (searchDebounceTimeout) {
    clearTimeout(searchDebounceTimeout)
    searchDebounceTimeout = null
  }
  if (notificationTimeout) {
    clearTimeout(notificationTimeout)
    notificationTimeout = null
  }
})
</script>
