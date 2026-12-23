<template>
  <section id="visi-misi" class="scroll-mt-[calc(5.5rem+env(safe-area-inset-top))] py-16 md:py-24 bg-civic-crimson-dark text-white">
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <!-- Visi -->
        <div class="lg:col-span-4 lg:sticky lg:top-28">
          <h2 class="font-display font-bold text-sm uppercase tracking-[0.14em] text-amber-300 mb-5">
            Visi &amp; Misi · 2025–2030
          </h2>
          <blockquote
            class="font-display font-extrabold text-2xl sm:text-3xl xl:text-[2.15rem] leading-[1.15] tracking-[-0.02em] text-white uppercase"
          >
            &ldquo;Sinjai Maju, Sejahtera, Mandiri dan Berkeadilan&rdquo;
          </blockquote>
        </div>

        <!-- Misi (2 Kolom) -->
        <div class="lg:col-span-8">
          <h3 class="sr-only">Daftar Misi Kabupaten Sinjai 2025–2030</h3>
          <ol class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            <li
              v-for="(misi, index) in misiList"
              :key="index"
              class="pt-4 border-t border-red-200/25 flex gap-3.5 items-baseline"
            >
              <span
                aria-hidden="true"
                class="font-mono text-xs font-semibold text-amber-300 shrink-0 w-6 tabular-nums"
              >
                {{ String(index + 1).padStart(2, "0") }}
              </span>
              <p class="text-red-50 text-sm leading-relaxed">
                {{ misi }}
              </p>
            </li>
          </ol>
        </div>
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
