<template>
  <section
    id="kontak-darurat"
    class="scroll-mt-[calc(4rem+env(safe-area-inset-top))] md:scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] py-14 md:py-20 bg-civic-surface border-t-4 border-t-civic-crimson print:bg-white print:border-t print:border-civic-line"
  >
    <div class="container mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] md:pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(1.5rem,env(safe-area-inset-right))] xl:pl-[max(2rem,env(safe-area-inset-left))] xl:pr-[max(2rem,env(safe-area-inset-right))] max-w-7xl">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-8">
        <h2 class="font-display font-bold text-2xl sm:text-3xl text-civic-ink tracking-[-0.02em]">
          Kontak Darurat Siaga 24 Jam
        </h2>
        <p class="text-sm italic text-civic-muted">
          Pilih nomor untuk menelepon.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-px bg-civic-line border border-civic-line rounded-lg overflow-hidden">
        <div
          v-for="item in emergencyContacts"
          :key="item.name"
          class="bg-white p-5 flex flex-col justify-between gap-5"
          :class="item.name === 'PLN Sinjai' ? 'sm:col-span-2 xl:col-span-1' : ''"
        >
          <div class="space-y-1.5">
            <div class="inline-flex items-center gap-2 text-civic-crimson text-[11px] font-semibold uppercase tracking-[0.08em]">
              <AppIcon :name="item.icon" class="text-sm shrink-0" />
              <span>{{ item.category }}</span>
            </div>
            <h3 class="font-display font-semibold text-base text-civic-ink leading-snug">
              {{ item.name }}
            </h3>
          </div>

          <div v-if="item.phones.length === 1">
            <a
              :href="`tel:${item.phones[0].call}`"
              :class="[
                'min-h-[52px] w-full px-3.5 rounded-lg bg-civic-paper hover:bg-civic-crimson active:bg-civic-crimson text-civic-crimson hover:text-white active:text-white border border-civic-line hover:border-civic-crimson inline-flex items-center justify-between gap-2 tabular-nums whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson focus-visible:ring-offset-1',
                item.phones[0].display.length <= 5 ? 'text-2xl font-extrabold' : 'text-sm xl:text-[15px] font-bold',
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
                <span class="text-[11px] font-semibold uppercase tracking-[0.04em] text-civic-muted group-hover/btn:text-rose-100 group-active/btn:text-rose-100 leading-tight">
                  {{ phone.label }}
                </span>
                <span class="text-xs xl:text-sm font-bold tabular-nums whitespace-nowrap inline-flex items-center justify-between gap-1 leading-tight mt-0.5">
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
  category: string;
  icon: string;
  phones: PhoneOption[];
}

const emergencyContacts: EmergencyContact[] = [
  {
    name: "Polres Sinjai",
    category: "Keamanan",
    icon: "fa-solid fa-shield-halved",
    phones: [{ display: "110", call: "110" }],
  },
  {
    name: "PSC Dinas Kesehatan",
    category: "Medis & Ambulans",
    icon: "fa-solid fa-truck-medical",
    phones: [{ display: "119", call: "119" }],
  },
  {
    name: "Pemadam Kebakaran",
    category: "Kebakaran",
    icon: "fa-solid fa-fire",
    phones: [
      { display: "0482-113", call: "0482113", label: "Posko Induk" },
      { display: "0852-4222-5141", call: "085242225141", label: "Sektor Bikeru" },
      { display: "0813-5662-4625", call: "081356624625", label: "Sektor Manipi" },
    ],
  },
  {
    name: "TRC BPBD Sinjai",
    category: "Kebencanaan",
    icon: "fa-solid fa-triangle-exclamation",
    phones: [{ display: "0823-7772-0910", call: "082377720910" }],
  },
  {
    name: "PLN Sinjai",
    category: "Kelistrikan",
    icon: "fa-solid fa-bolt",
    phones: [
      { display: "123", call: "123", label: "Call Center" },
      { display: "0812-4789-2114", call: "081247892114", label: "Piket Pelayanan" },
    ],
  },
];
</script>
