<template>
  <nav v-if="breadcrumbs && breadcrumbs.length > 0" aria-label="Lokasi halaman" class="mb-4 overflow-hidden">
    <ol class="flex flex-wrap items-center text-xs md:text-sm font-medium gap-y-2" :class="theme === 'dark' ? 'text-civic-on-dark/90' : 'text-civic-muted'">
      <template v-for="(breadcrumb, index) in breadcrumbs" :key="index">
        <li v-if="index !== breadcrumbs.length - 1" class="flex items-center">
          <template v-if="breadcrumb.url">
            <NuxtLink :to="breadcrumb.url" class="transition-colors duration-200 flex items-center group whitespace-nowrap rounded focus-visible:outline-none focus-visible:ring-2" :class="theme === 'dark' ? 'hover:text-white focus-visible:ring-civic-gold-bright' : 'hover:text-civic-emerald focus-visible:ring-civic-gold-accent'">
              <i v-if="breadcrumb.icon" :class="[breadcrumb.icon, 'mr-1.5 transition-colors', theme === 'dark' ? 'text-civic-sage-light group-hover:text-white' : 'text-civic-muted group-hover:text-civic-emerald']" aria-hidden="true"></i>
              <span class="max-w-[120px] md:max-w-[220px] truncate">{{ breadcrumb.title }}</span>
            </NuxtLink>
          </template>
          <template v-else>
            <span class="flex items-center whitespace-nowrap">
              <i v-if="breadcrumb.icon" :class="[breadcrumb.icon, 'mr-1.5', theme === 'dark' ? 'text-civic-sage-light' : 'text-civic-muted']" aria-hidden="true"></i>
              <span class="max-w-[120px] md:max-w-[220px] truncate">{{ breadcrumb.title }}</span>
            </span>
          </template>
          <span class="mx-2" :class="theme === 'dark' ? 'text-white/50' : 'text-civic-line'" aria-hidden="true">
            <i class="fas fa-chevron-right text-[10px]" aria-hidden="true"></i>
          </span>
        </li>
        <li v-else aria-current="page" class="flex items-center min-w-0" :class="theme === 'dark' ? 'text-white' : 'text-civic-ink'">
          <i v-if="breadcrumb.icon" :class="[breadcrumb.icon, 'mr-1.5 flex-shrink-0']" aria-hidden="true"></i>
          <span class="truncate font-semibold">
            <span class="hidden md:inline">{{ breadcrumb.title }}</span>
            <span class="md:hidden">{{ breadcrumb.title.length > 20 ? breadcrumb.title.substring(0, 20) + '...' : breadcrumb.title }}</span>
          </span>
        </li>
      </template>
    </ol>
  </nav>
</template>

<script setup>
defineProps({
  breadcrumbs: {
    type: Array,
    default: () => []
  },
  theme: {
    type: String,
    default: 'light'
  }
})
</script>

