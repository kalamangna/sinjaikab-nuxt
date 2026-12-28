<template>
  <section
    id="visi-misi"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+env(safe-area-inset-top))] py-14 md:py-20 bg-civic-forest text-white print:bg-white print:text-civic-ink print:border-b print:border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl 2xl:max-w-[90rem] 3xl:max-w-[110rem] flex flex-col gap-10 md:gap-12">
      <!-- Baris Visi -->
      <div class="pb-10 md:pb-12 border-b border-white/25 print:border-civic-line flex flex-col gap-5">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h2 class="font-display font-bold text-3xl sm:text-4xl text-white print:text-civic-ink tracking-[-0.015em]">
            Visi Daerah
          </h2>
          <span class="font-mono text-xs font-semibold text-civic-gold-bright print:text-civic-muted tabular-nums">
            2025–2030
          </span>
        </div>
        <div aria-hidden="true" class="w-14 h-[3px] bg-civic-gold-accent print:bg-civic-emerald"></div>
        <blockquote class="max-w-5xl font-display italic font-bold text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-white print:text-civic-ink text-balance">
          &ldquo;Sinjai Maju, Sejahtera, Mandiri dan Berkeadilan&rdquo;
        </blockquote>
      </div>

      <!-- Daftar 8 Misi Resmi (2 Kolom) -->
      <div>
        <h2 class="font-display font-bold text-3xl sm:text-4xl text-white print:text-civic-ink tracking-[-0.015em] mb-6">
          Misi Daerah
        </h2>
        <ol class="grid grid-cols-1 sm:grid-cols-2 gap-x-10 2xl:gap-x-16 gap-y-6">
          <li
            v-for="(misi, index) in misiList"
            :key="index"
            class="pt-4 border-t border-white/25 print:border-civic-line flex gap-4 items-baseline"
          >
            <span
              aria-hidden="true"
              class="font-mono text-base font-semibold text-civic-gold-bright print:text-civic-emerald shrink-0 w-7 tabular-nums"
            >
              {{ String(index + 1).padStart(2, "0") }}
            </span>
            <p class="max-w-[68ch] text-civic-on-dark print:text-civic-ink text-[15px] leading-relaxed">
              {{ misi }}
            </p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const misiList = [
  "Mewujudkan sumber daya manusia yang unggul melalui pendidikan dan kesehatan berkualitas.",
  "Menerapkan teknologi informasi dan komunikasi, hasil riset dan inovasi untuk meningkatkan daya saing daerah.",
  "Mewujudkan tata kelola pemerintahan yang profesional dan akuntabel.",
  "Meningkatkan pertumbuhan ekonomi melalui pengembangan potensi daerah berbasis agribisnis, agroindustri, pariwisata, pemberdayaan UMKM dan ramah investasi.",
  "Mewujudkan ketahanan keluarga, sosial budaya berdasarkan nilai religius kearifan lokal.",
  "Melestarikan sumber daya alam, lingkungan hidup dan kehutanan secara berkelanjutan.",
  "Meningkatkan kualitas dan kuantitas infrastruktur yang merata dan berkeadilan.",
  "Mewujudkan masyarakat yang taat hukum, tertib, aman dan tangguh bencana.",
];
</script>
