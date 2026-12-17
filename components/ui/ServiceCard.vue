<template>
  <a 
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="group flex flex-col items-center p-4 sm:p-5 md:p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-red-900/5 hover:-translate-y-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
    :title="description"
  >
    <!-- Icon Container -->
    <div class="mb-3 md:mb-4 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center bg-red-50 rounded-2xl group-hover:bg-red-700 transition-colors duration-300">
      <AppIcon
        :name="icon"
        class="text-2xl sm:text-3xl md:text-4xl text-red-700 group-hover:text-white group-hover:scale-110 transition-all duration-300"
      />
    </div>
    
    <!-- Text -->
    <h3 class="text-xs sm:text-sm md:text-base font-bold text-slate-900 text-center mb-1 group-hover:text-red-700 transition-colors uppercase tracking-tight">
      {{ title }}
    </h3>
    <p class="text-[9px] sm:text-[10px] md:text-xs text-slate-600 text-center line-clamp-1 group-hover:text-slate-700 transition-colors">
      {{ description }}
    </p>
  </a>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
  icon: string;
  href: string;
}>();
</script>