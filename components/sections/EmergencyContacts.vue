<template>
  <section
    id="kontak-darurat"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(6.5rem+env(safe-area-inset-top))] py-14 md:py-20 bg-civic-surface border-t-4 border-t-civic-crimson print:bg-white print:border-t print:border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-3.5 mb-7 border-b-2 border-civic-crimson print:border-civic-line">
        <h2 class="font-display font-bold text-3xl sm:text-4xl text-civic-ink tracking-[-0.015em]">
          Kontak Darurat
        </h2>
        <p class="text-sm text-civic-muted">
          Pilih nomor untuk menelepon.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-px bg-civic-line border border-civic-line rounded-xl overflow-hidden">
        <div
          v-for="item in emergencyContacts"
          :key="item.name"
          class="bg-white p-5 flex flex-col justify-between gap-5"
          :class="item.name === 'PLN Sinjai' ? 'sm:col-span-2 xl:col-span-1' : ''"
        >
          <div class="flex items-center gap-2.5">
            <AppIcon :name="item.icon" class="text-base text-civic-crimson shrink-0" />
            <h3 class="font-sans font-semibold text-base text-civic-ink leading-snug">
              {{ item.name }}
            </h3>
          </div>

          <div v-if="item.phones.length === 1">
            <a
              :href="`tel:${item.phones[0].call}`"
              :class="[
                'min-h-[56px] w-full px-3.5 rounded-lg bg-civic-paper hover:bg-civic-crimson active:bg-civic-crimson text-civic-crimson hover:text-white active:text-white border border-civic-crimson/40 hover:border-civic-crimson inline-flex items-center justify-between gap-2 font-mono tabular-nums whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-1',
                item.phones[0].display.length <= 5 ? 'text-[1.75rem] font-semibold' : 'text-[13px] xl:text-sm font-semibold',
              ]"
              :aria-label="`Panggil ${item.name} di nomor ${item.phones[0].display}`"
            >
              <span>{{ item.phones[0].display }}</span>
              <AppIcon name="phone" class="text-xs shrink-0" />
            </a>
          </div>

          <ul
            v-else
            class="grid grid-cols-1 gap-2"
            :class="item.phones.length === 2 ? 'sm:grid-cols-2 xl:grid-cols-1' : ''"
          >
            <li v-for="phone in item.phones" :key="phone.call">
              <a
                :href="`tel:${phone.call}`"
                class="min-h-11 [@media(pointer:fine)]:min-h-10 w-full px-3 py-1.5 rounded-md bg-civic-paper hover:bg-civic-crimson active:bg-civic-crimson text-civic-crimson hover:text-white active:text-white border border-civic-line hover:border-civic-crimson flex flex-col justify-center group/btn transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-1"
                :aria-label="`Panggil ${item.name}${phone.label ? ' ' + phone.label : ''} di nomor ${phone.display}`"
              >
                <span class="text-[11px] font-semibold uppercase tracking-[0.04em] text-civic-muted group-hover/btn:text-white/90 group-active/btn:text-white/90 leading-tight">
                  {{ phone.label }}
                </span>
                <span class="font-mono text-sm font-semibold tabular-nums whitespace-nowrap inline-flex items-center justify-between gap-1 leading-tight mt-0.5">
                  <span>{{ phone.display }}</span>
                  <AppIcon name="phone" class="text-[10px] opacity-80 shrink-0" />
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface PhoneOption {
  display: string;
  call: string;
  label?: string;
}

interface EmergencyContact {
  name: string;
  icon: string;
  phones: PhoneOption[];
}

const emergencyContacts: EmergencyContact[] = [
  {
    name: "Polres Sinjai",
    icon: "fa-solid fa-shield-halved",
    phones: [{ display: "110", call: "110" }],
  },
  {
    name: "PSC Dinas Kesehatan",
    icon: "fa-solid fa-truck-medical",
    phones: [{ display: "119", call: "119" }],
  },
  {
    name: "Pemadam Kebakaran",
    icon: "fa-solid fa-fire",
    phones: [
      { display: "0482-113", call: "0482113", label: "Posko Induk" },
      { display: "0852-4222-5141", call: "085242225141", label: "Sektor Bikeru" },
      { display: "0813-5662-4625", call: "081356624625", label: "Sektor Manipi" },
    ],
  },
  {
    name: "TRC BPBD Sinjai",
    icon: "fa-solid fa-triangle-exclamation",
    phones: [{ display: "0823-7772-0910", call: "082377720910" }],
  },
  {
    name: "PLN Sinjai",
    icon: "fa-solid fa-bolt",
    phones: [
      { display: "123", call: "123", label: "Pusat Layanan" },
      { display: "0812-4789-2114", call: "081247892114", label: "Piket Pelayanan" },
    ],
  },
];
</script>
