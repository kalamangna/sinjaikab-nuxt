<template>
  <section
    id="visi-misi"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] py-14 md:py-20 bg-civic-paper border-b border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Kartu Visi (Sticky Desktop, Tanpa Teks Bertumpuk) -->
        <div class="lg:col-span-4 lg:sticky lg:top-28 bg-white border border-civic-line rounded-lg p-6 sm:p-8">
          <h2 class="text-xs font-semibold uppercase tracking-[0.14em] text-civic-emerald mb-4">
            Visi 2025–2030
          </h2>
          <blockquote class="font-display italic font-semibold text-2xl sm:text-[1.75rem] leading-[1.28] tracking-[-0.015em] text-civic-ink text-balance">
            &ldquo;Sinjai Maju, Sejahtera, Mandiri dan Berkeadilan&rdquo;
          </blockquote>
        </div>

        <!-- Daftar 8 Misi Resmi (2 Kolom) -->
        <div class="lg:col-span-8">
          <h2 class="font-display font-bold text-2xl sm:text-3xl text-civic-ink tracking-[-0.02em] mb-6">
            8 Misi Pembangunan Daerah
          </h2>
          <ol class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
            <li
              v-for="(misi, index) in misiList"
              :key="index"
              class="pt-4 border-t border-civic-line flex gap-3.5 items-baseline"
            >
              <span
                aria-hidden="true"
                class="text-sm italic font-bold text-civic-emerald shrink-0 w-7 tabular-nums"
              >
                {{ String(index + 1).padStart(2, "0") }}
              </span>
              <p class="text-civic-ink text-sm leading-relaxed">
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
