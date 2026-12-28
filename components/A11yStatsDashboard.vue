<script setup lang="ts">
const { isDark, toggleTheme } = useTheme();
const accessKey = ref('');
const isAuthenticated = ref(false);
const authError = ref('');
const refreshError = ref('');
const loading = ref(false);
const stats = ref<any>(null);
const lastUpdated = ref('');

onMounted(() => {
  const savedKey = sessionStorage.getItem('a11y_admin_key');
  if (savedKey) {
    accessKey.value = savedKey;
    fetchStats();
  }
});

async function handleLogin() {
  if (!accessKey.value.trim()) {
    authError.value = 'Isi kunci akses.';
    return;
  }
  authError.value = '';
  await fetchStats();
}

async function fetchStats() {
  loading.value = true;
  authError.value = '';
  refreshError.value = '';
  try {
    const res: any = await $fetch(`/api/a11y/stats?_t=${Date.now()}`, {
      headers: {
        'x-a11y-key': accessKey.value.trim(),
      },
    });

    if (res && res.success) {
      stats.value = res.data;
      lastUpdated.value = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      isAuthenticated.value = true;
      sessionStorage.setItem('a11y_admin_key', accessKey.value.trim());
    }
  } catch (err: any) {
    const status = err?.statusCode || err?.response?.status;
    const isAuthFailure = status === 401 || status === 403 || status === 503;

    let message = err.data?.statusMessage || 'Data gagal dimuat. Periksa koneksi lalu coba lagi.';
    if (status === 401 || status === 403) {
      message = 'Kunci akses salah. Coba lagi.';
    } else if (status === 503) {
      message = err.data?.statusMessage || 'Kunci akses belum diatur di server.';
    }

    // Pertahankan sesi dan data lama saat gangguan jaringan/5xx sementara
    if (isAuthenticated.value && !isAuthFailure) {
      refreshError.value = message;
    } else {
      isAuthenticated.value = false;
      authError.value = message;
      sessionStorage.removeItem('a11y_admin_key');
    }
  } finally {
    loading.value = false;
  }
}

function handleLogout() {
  isAuthenticated.value = false;
  accessKey.value = '';
  refreshError.value = '';
  sessionStorage.removeItem('a11y_admin_key');
}

function formatNumber(value: unknown) {
  return new Intl.NumberFormat('id-ID').format(Number(value) || 0);
}

function formatDate(isoStr: string) {
  if (!isoStr) return '-';
  try {
    const d = new Date(isoStr);
    return d.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return isoStr;
  }
}

function formatRelativeTime(isoStr: string) {
  if (!isoStr) return '-';
  try {
    const now = new Date().getTime();
    const past = new Date(isoStr).getTime();
    const diffSec = Math.floor((now - past) / 1000);

    if (diffSec < 60) return 'Baru saja';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin} mnt lalu`;
    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour} jam lalu`;
    const diffDay = Math.floor(diffHour / 24);
    return `${diffDay} hr lalu`;
  } catch {
    return isoStr;
  }
}

const FEATURE_LABELS: Record<string, string> = {
  dyslexiaFont: 'Font Disleksia',
  contrast: 'Kontras Warna',
  textSize: 'Ukuran Teks',
  textSpacing: 'Jarak Teks',
  highlightLinks: 'Sorot Tautan',
  cursor: 'Kursor Besar',
  pauseAnimations: 'Hentikan Animasi',
};

function getFeatureLabel(key: string) {
  return FEATURE_LABELS[key] || key;
}

function getEventDescription(event: any) {
  const type = event.event_type || event.type;
  const feat = event.feature_name || event.feature;
  const val = event.feature_value || event.value;

  if (type === 'impression') return { label: 'Tayangan Widget', badge: 'bg-civic-surface text-civic-muted border-civic-line' };
  if (type === 'modal_open') return { label: 'Buka Panel', badge: 'bg-civic-variant text-civic-accent border-civic-line' };
  if (type === 'reset') return { label: 'Reset Opsi', badge: 'bg-civic-surface-low text-civic-gold border-civic-gold-accent/40' };
  if (type === 'feature_toggle') {
    const featName = getFeatureLabel(feat);
    const detail = val && val !== 'true' ? `: ${val}` : '';
    return { label: `${featName}${detail}`, badge: 'bg-civic-danger/10 text-civic-danger border-civic-danger/35' };
  }
  return { label: type || 'Interaksi', badge: 'bg-civic-surface text-civic-muted border-civic-line' };
}

const totalFeatureUsage = computed(() => {
  if (!stats.value?.featureCounts) return 0;
  return Object.values(stats.value.featureCounts).reduce((a: any, b: any) => a + Number(b), 0);
});

const sortedFeatureList = computed(() => {
  const counts = stats.value?.featureCounts || {};
  const total = totalFeatureUsage.value;
  return Object.keys(FEATURE_LABELS)
    .map((key) => {
      const count = Number(counts[key]) || 0;
      return {
        key,
        label: FEATURE_LABELS[key],
        count,
        percentage: total > 0 ? Math.round((count / total) * 100) : 0,
      };
    })
    .sort((a, b) => b.count - a.count);
});
</script>

<template>
  <div class="min-h-screen bg-civic-paper text-civic-ink font-sans antialiased">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-[60] focus:px-5 focus:py-2.5 focus:bg-civic-ink focus:text-white focus:font-semibold focus:rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-civic-accent"
    >
      Lewati ke konten utama
    </a>
    <!-- Header -->
    <header class="bg-civic-card border-b-2 border-civic-accent sticky top-0 z-30 pt-[env(safe-area-inset-top)]">
      <div class="max-w-5xl mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] h-16 flex items-center justify-between gap-2 sm:gap-3">
        <div class="flex items-center gap-2 sm:gap-3 min-w-0">
          <picture class="shrink-0">
            <source srcset="/sinjai.webp" type="image/webp" />
            <img src="/sinjai.png" width="32" height="32" alt="Lambang Daerah Sinjai" class="h-8 w-auto object-contain" decoding="async" />
          </picture>
          <div class="flex items-center gap-2 min-w-0">
            <h1 class="font-sans font-bold text-sm sm:text-base text-civic-ink truncate">Statistik Aksesibilitas</h1>
            <span class="hidden sm:inline-block text-[11px] font-medium text-civic-muted bg-civic-surface border border-civic-line px-2 py-0.5 rounded-md shrink-0">
              a11y-sinjaikab
            </span>
          </div>
        </div>

        <div class="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            @click="toggleTheme"
            :aria-pressed="isDark ? 'true' : 'false'"
            :aria-label="isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'"
            :title="isDark ? 'Mode terang' : 'Mode gelap'"
            class="inline-flex items-center justify-center min-h-11 min-w-11 [@media(pointer:fine)]:min-h-10 [@media(pointer:fine)]:min-w-10 rounded-lg border border-civic-line bg-civic-card hover:bg-civic-surface text-civic-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent"
          >
            <AppIcon :name="isDark ? 'sun' : 'moon'" class="text-sm" />
          </button>

          <a
            href="/"
            class="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 [@media(pointer:fine)]:min-h-10 [@media(pointer:fine)]:min-w-10 px-2 sm:px-3 text-xs font-semibold text-civic-muted hover:text-civic-ink hover:bg-civic-surface rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent"
          >
            <AppIcon name="arrow-left" class="text-[10px]" />
            <span class="sr-only sm:not-sr-only">Beranda</span>
          </a>

          <template v-if="isAuthenticated">
            <button
              type="button"
              @click="fetchStats"
              :disabled="loading"
              :aria-busy="loading ? 'true' : 'false'"
              class="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 [@media(pointer:fine)]:min-h-10 [@media(pointer:fine)]:min-w-10 px-2 sm:px-3 text-xs font-semibold text-civic-ink bg-civic-card hover:bg-civic-surface border border-civic-line rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent"
              title="Segarkan data"
            >
              <AppIcon name="rotate-right" :class="['text-[11px]', loading ? 'animate-spin motion-reduce:animate-none text-civic-accent' : '']" />
              <span class="sr-only sm:not-sr-only">Segarkan</span>
            </button>
            <button
              type="button"
              @click="handleLogout"
              class="inline-flex items-center justify-center min-h-11 [@media(pointer:fine)]:min-h-10 px-2.5 sm:px-3 text-xs font-semibold text-civic-danger hover:bg-civic-danger/10 border border-civic-danger/35 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent"
            >
              Keluar
            </button>
          </template>
        </div>
      </div>
    </header>

    <!-- Konten Utama -->
    <main id="main-content" tabindex="-1" class="max-w-5xl mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] pt-8 pb-[max(5rem,env(safe-area-inset-bottom))] focus:outline-none">
      <!-- Form Kunci Akses -->
      <div v-if="!isAuthenticated" class="max-w-sm mx-auto my-12 bg-civic-card border border-civic-line rounded-xl p-6">
        <h2 class="font-display text-2xl font-bold text-civic-ink text-center tracking-[-0.015em] mb-2.5">Akses Statistik</h2>
        <div aria-hidden="true" class="w-10 h-[3px] bg-civic-gold-accent mx-auto mb-3"></div>
        <p class="text-xs text-civic-muted text-center mb-5">Masukkan kunci akses untuk melihat data widget.</p>

        <form @submit.prevent="handleLogin" class="space-y-3">
          <div>
            <label for="a11y-access-key" class="block text-xs font-semibold text-civic-ink mb-1.5">Kunci akses</label>
            <input
              id="a11y-access-key"
              v-model="accessKey"
              type="password"
              autocomplete="current-password"
              :aria-invalid="authError ? 'true' : undefined"
              :aria-describedby="authError ? 'a11y-access-key-error' : undefined"
              class="w-full min-h-11 px-3.5 text-base sm:text-sm rounded-lg border bg-civic-card text-civic-ink focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-civic-card transition-colors"
              :class="authError ? 'border-civic-danger focus:border-civic-danger focus:ring-civic-danger' : 'border-civic-outline focus:border-civic-accent focus:ring-civic-accent'"
              required
            />
          </div>

          <p v-if="authError" id="a11y-access-key-error" role="alert" class="text-xs text-civic-danger bg-civic-danger/10 border border-civic-danger/35 rounded-md p-2.5 text-center">
            {{ authError }}
          </p>

          <button
            type="submit"
            :disabled="loading"
            class="w-full min-h-11 bg-civic-emerald hover:bg-civic-band disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-civic-card"
          >
            <span v-if="!loading">Lihat Statistik</span>
            <span v-else class="flex items-center justify-center gap-1.5">
              <AppIcon name="spinner" class="animate-spin motion-reduce:animate-none" /> Memeriksa kunci...
            </span>
          </button>
        </form>
      </div>

      <!-- Tampilan Data -->
      <div v-else class="space-y-6">
        <div
          v-if="refreshError"
          role="alert"
          class="flex items-center justify-between gap-3 text-xs text-civic-danger bg-civic-danger/10 border border-civic-danger/35 rounded-lg px-4 py-2.5"
        >
          <span>{{ refreshError }}</span>
          <button
            type="button"
            @click="refreshError = ''"
            aria-label="Tutup pesan galat"
            class="shrink-0 min-h-8 min-w-8 inline-flex items-center justify-center rounded hover:bg-civic-danger/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-danger"
          >
            <AppIcon name="xmark" />
          </button>
        </div>

        <!-- 4 Metrik Ringkas -->
        <div class="space-y-2">
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-px bg-civic-line border border-civic-line rounded-lg overflow-hidden">
            <div class="bg-civic-card p-4 sm:p-5">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-civic-muted block">Domain Terpasang</span>
              <div class="mt-2 flex items-baseline gap-1.5">
                <span class="text-2xl sm:text-3xl font-extrabold text-civic-accent tabular-nums tracking-[-0.02em]">{{ formatNumber(stats?.totalDomains) }}</span>
                <span class="text-xs text-civic-muted">domain</span>
              </div>
            </div>

            <div class="bg-civic-card p-4 sm:p-5">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-civic-muted block">Tayangan</span>
              <div class="mt-2 flex items-baseline gap-1.5">
                <span class="text-2xl sm:text-3xl font-extrabold text-civic-accent tabular-nums tracking-[-0.02em]">{{ formatNumber(stats?.totalImpressions) }}</span>
                <span class="text-xs text-civic-muted">kali</span>
              </div>
            </div>

            <div class="bg-civic-card p-4 sm:p-5">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-civic-muted block">Buka Panel</span>
              <div class="mt-2 flex items-baseline gap-1.5">
                <span class="text-2xl sm:text-3xl font-extrabold text-civic-accent tabular-nums tracking-[-0.02em]">{{ formatNumber(stats?.totalModalOpens) }}</span>
                <span class="text-xs text-civic-muted">kali</span>
              </div>
            </div>

            <div class="bg-civic-card p-4 sm:p-5">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-civic-muted block">Pemakaian Fitur</span>
              <div class="mt-2 flex items-baseline gap-1.5">
                <span class="text-2xl sm:text-3xl font-extrabold text-civic-accent tabular-nums tracking-[-0.02em]">{{ formatNumber(totalFeatureUsage) }}</span>
                <span class="text-xs text-civic-muted">kali</span>
              </div>
            </div>
          </div>
          <p v-if="stats?.totalEventsSampled" class="text-xs text-civic-muted">
            Buka Panel, Pemakaian Fitur, dan Preferensi Fitur memakai sampel {{ formatNumber(stats.totalEventsSampled) }} interaksi terakhir.
          </p>
        </div>

        <!-- Grid: Preferensi Fitur & Daftar Domain -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="bg-civic-card border border-civic-line rounded-lg overflow-hidden flex flex-col">
            <div class="px-5 py-3.5 border-b-2 border-civic-accent/80 bg-civic-surface">
              <h2 class="font-sans text-sm font-bold text-civic-ink">Preferensi Fitur</h2>
            </div>

            <div class="p-5 flex-1">
              <div v-if="!sortedFeatureList.length" class="text-center py-6 text-civic-muted text-xs">
                Belum ada fitur tercatat.
              </div>
              <div v-else class="space-y-3.5">
                <div v-for="item in sortedFeatureList" :key="item.key" class="space-y-1">
                  <div class="flex items-center justify-between text-xs">
                    <span class="font-medium text-civic-ink">{{ item.label }}</span>
                    <span class="text-civic-muted text-[11px] tabular-nums whitespace-nowrap">{{ formatNumber(item.count) }}x ({{ item.percentage }}%)</span>
                  </div>
                  <div aria-hidden="true" class="w-full bg-civic-surface rounded-full h-1.5 overflow-hidden">
                    <div
                      class="bg-civic-accent h-1.5 w-full rounded-full origin-left transition-transform duration-500 motion-reduce:transition-none"
                      :style="{ transform: `scaleX(${item.percentage / 100})` }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="lg:col-span-2 bg-civic-card border border-civic-line rounded-lg overflow-hidden flex flex-col">
            <div class="px-5 py-3.5 border-b-2 border-civic-accent/80 bg-civic-surface flex items-center justify-between gap-2">
              <h2 class="font-sans text-sm font-bold text-civic-ink truncate">Daftar Domain</h2>
              <span role="status" aria-live="polite" class="font-mono font-medium text-[11px] text-civic-muted tabular-nums whitespace-nowrap shrink-0">Diperbarui {{ lastUpdated }}</span>
            </div>

            <div tabindex="0" role="region" aria-label="Daftar domain" class="overflow-x-auto overflow-y-auto lg:max-h-[306px] flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent">
              <table aria-label="Daftar domain" class="w-full min-w-[480px] text-left text-xs text-civic-ink border-separate border-spacing-0">
                <thead class="sticky top-0 z-10 text-[11px] uppercase bg-civic-paper text-civic-muted font-semibold">
                  <tr>
                    <th scope="col" class="px-5 py-3 bg-civic-paper border-b border-civic-line">Domain</th>
                    <th scope="col" class="px-4 py-3 bg-civic-paper border-b border-civic-line">Status</th>
                    <th scope="col" class="px-4 py-3 bg-civic-paper border-b border-civic-line">Terakhir Aktif</th>
                    <th scope="col" class="px-5 py-3 bg-civic-paper border-b border-civic-line text-right">Tayangan</th>
                  </tr>
                </thead>
                <tbody class="[&>tr:not(:last-child)>td]:border-b [&>tr:not(:last-child)>td]:border-civic-line">
                  <tr v-if="!stats?.domains?.length">
                    <td colspan="4" class="text-center py-8 text-civic-muted text-xs">
                      Belum ada domain yang mengirim data.
                    </td>
                  </tr>
                  <tr
                    v-for="dom in stats?.domains"
                    :key="dom.domain"
                    class="hover:bg-civic-paper transition-colors"
                  >
                    <td class="px-5 py-3 font-medium text-civic-ink">
                      <a
                        :href="`https://${dom.domain}`"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="hover:text-civic-accent inline-flex items-center gap-1.5 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-accent"
                      >
                        <span>{{ dom.domain }}<span class="sr-only"> (buka di tab baru)</span></span>
                        <AppIcon name="arrow-up-right-from-square" class="text-[9px] text-civic-muted" />
                      </a>
                    </td>
                    <td class="px-4 py-3">
                      <span
                        :class="[
                          'inline-flex items-center gap-1.5 text-xs font-semibold',
                          dom.is_active === false ? 'text-civic-muted' : 'text-civic-accent'
                        ]"
                      >
                        <span
                          :class="[
                            'w-1.5 h-1.5 rounded-full',
                            dom.is_active === false ? 'bg-civic-muted' : 'bg-civic-accent'
                          ]"
                          aria-hidden="true"
                        ></span>
                        {{ dom.is_active === false ? 'Nonaktif' : 'Aktif' }}
                      </span>
                    </td>
                    <td class="px-4 py-3 text-[11px] text-civic-muted tabular-nums whitespace-nowrap">
                      {{ formatDate(dom.last_active_at) }}
                    </td>
                    <td class="px-5 py-3 text-right font-semibold text-civic-ink tabular-nums">
                      {{ formatNumber(dom.total_impressions) }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Log Interaksi Terkini -->
        <div class="bg-civic-card border border-civic-line rounded-lg overflow-hidden">
          <div class="px-5 py-3.5 border-b-2 border-civic-accent/80 bg-civic-surface flex items-center justify-between gap-2">
            <div>
              <h2 class="font-sans text-sm font-bold text-civic-ink">Riwayat Interaksi</h2>
            </div>
            <span class="text-[11px] text-civic-muted tabular-nums shrink-0">30 terakhir</span>
          </div>

          <div tabindex="0" role="region" aria-label="Riwayat interaksi" class="overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-civic-accent">
            <table aria-label="Riwayat interaksi" class="w-full min-w-[520px] text-left text-xs text-civic-ink">
              <thead class="text-[11px] uppercase bg-civic-paper text-civic-muted font-semibold border-b border-civic-line">
                <tr>
                  <th scope="col" class="px-5 py-3 w-28">Waktu</th>
                  <th scope="col" class="px-4 py-3 w-44">Domain</th>
                  <th scope="col" class="px-4 py-3">Jenis Interaksi</th>
                  <th scope="col" class="px-5 py-3 text-right">Halaman</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-civic-line">
                <tr v-if="!stats?.recentEvents?.length">
                  <td colspan="4" class="text-center py-8 text-civic-muted text-xs">
                    Belum ada interaksi tercatat.
                  </td>
                </tr>
                <tr
                  v-for="(evt, idx) in stats?.recentEvents"
                  :key="evt.id || `${evt.created_at}-${evt.domain}-${idx}`"
                  class="hover:bg-civic-paper transition-colors"
                >
                  <td class="px-5 py-2.5 text-civic-muted text-[11px] tabular-nums whitespace-nowrap" :title="formatDate(evt.created_at)">
                    {{ formatRelativeTime(evt.created_at) }}
                  </td>
                  <td class="px-4 py-2.5 font-medium text-civic-ink whitespace-nowrap">
                    {{ evt.domain }}
                  </td>
                  <td class="px-4 py-2.5">
                    <span
                      :class="[
                        'inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border whitespace-nowrap',
                        getEventDescription(evt).badge
                      ]"
                    >
                      {{ getEventDescription(evt).label }}
                    </span>
                  </td>
                  <td class="px-5 py-2.5 text-right text-civic-muted text-[11px] truncate max-w-xs" :title="evt.path">
                    {{ evt.path || '/' }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
