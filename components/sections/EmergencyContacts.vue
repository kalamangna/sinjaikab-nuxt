<template>
  <section
    id="kontak-darurat"
    class="scroll-mt-[calc(5.5rem+env(safe-area-inset-top))] bg-white border border-civic-line rounded-lg p-5 flex flex-col"
  >
    <div class="flex items-center justify-between gap-2 mb-2">
      <h2 class="font-display font-extrabold text-xl sm:text-2xl text-civic-ink tracking-[-0.02em]">
        Kontak Darurat
      </h2>
      <span class="font-mono text-[10px] font-semibold text-civic-crimson uppercase tracking-wider inline-flex items-center gap-1.5 shrink-0">
        <span aria-hidden="true" class="w-1.5 h-1.5 rounded-full bg-civic-crimson"></span>
        Siaga 24 Jam
      </span>
    </div>

    <p class="text-xs text-civic-muted mb-3">
      Ketuk nomor untuk menelepon langsung.
    </p>

    <ul class="divide-y divide-civic-line border-t border-civic-line">
      <li
        v-for="item in emergencyContacts"
        :key="item.name"
        class="py-2 flex flex-col gap-1.5"
      >
        <div
          v-if="item.phones.length === 1"
          class="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5"
        >
          <span class="text-sm font-semibold text-civic-ink inline-flex items-center gap-2">
            <AppIcon :name="item.icon" class="text-xs text-civic-crimson shrink-0" />
            <span>{{ item.name }}</span>
          </span>
          <a
            :href="`tel:${item.phones[0].call}`"
            class="min-h-11 [@media(pointer:fine)]:min-h-9 px-2.5 -mr-2.5 inline-flex items-center gap-1.5 rounded-lg font-mono text-sm font-bold text-civic-crimson hover:bg-civic-crimson hover:text-white active:bg-civic-crimson-dark tabular-nums whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson"
            :aria-label="`Panggil ${item.name} di nomor ${item.phones[0].display}`"
          >
            <span>{{ item.phones[0].display }}</span>
            <AppIcon name="phone" class="text-[10px] opacity-75 shrink-0" />
          </a>
        </div>

        <template v-else>
          <span class="text-sm font-semibold text-civic-ink inline-flex items-center gap-2 pt-0.5">
            <AppIcon :name="item.icon" class="text-xs text-civic-crimson shrink-0" />
            <span>{{ item.name }}</span>
          </span>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-1.5">
            <a
              v-for="(phone, pIdx) in item.phones"
              :key="phone.call"
              :href="`tel:${phone.call}`"
              :class="[
                'min-h-11 [@media(pointer:fine)]:min-h-10 px-2.5 py-1.5 bg-civic-paper hover:bg-civic-crimson active:bg-civic-crimson-dark border border-civic-line hover:border-civic-crimson rounded-lg flex flex-col items-start justify-center group/btn transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-civic-crimson',
                item.phones.length === 3 && pIdx === 0 ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : '',
              ]"
              :aria-label="`Panggil ${item.name}${phone.label ? ' ' + phone.label : ''} di nomor ${phone.display}`"
            >
              <span class="text-[10px] font-medium text-civic-muted group-hover/btn:text-red-100 leading-tight">
                {{ phone.label }}
              </span>
              <span class="font-mono text-xs font-bold text-civic-crimson group-hover/btn:text-white tabular-nums whitespace-nowrap inline-flex items-center gap-1 leading-tight mt-0.5">
                {{ phone.display }}
                <AppIcon name="phone" class="text-[9px] opacity-75 shrink-0" />
              </span>
            </a>
          </div>
        </template>
      </li>
    </ul>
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
    name: "TRC BPBD Sinjai",
    icon: "fa-solid fa-triangle-exclamation",
    phones: [{ display: "0823-7772-0910", call: "082377720910" }],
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
    name: "PLN Sinjai",
    icon: "fa-solid fa-bolt",
    phones: [
      { display: "123", call: "123", label: "Call Center" },
      { display: "0812-4789-2114", call: "081247892114", label: "Piket Pelayanan" },
    ],
  },
];
</script>
