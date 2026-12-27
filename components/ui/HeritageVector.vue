<script setup lang="ts">
// 4 ilustrasi vektor utuh dari board Stitch Sinjai Vector Heritage (dipetakan ke token civic-*)
defineProps<{
  name: 'balangnipa' | 'tongke-tongke' | 'karampuang' | 'pulau-sembilan';
}>();
</script>

<template>
  <svg
    v-if="name === 'balangnipa'"
    viewBox="0 0 480 260"
    aria-hidden="true"
  >
    <rect width="480" height="260" class="fill-civic-ink-soft" />
    <path d="M0 132 Q90 88 190 118 Q310 82 480 120 L480 190 L0 190 Z" class="fill-civic-forest opacity-40" />
    <circle cx="410" cy="48" r="18" class="fill-civic-gold-accent" />
    <polygon points="122,126 146,102 214,102 230,126" class="fill-civic-gold-accent" />
    <polygon points="266,126 286,100 356,100 374,126" class="fill-civic-gold-accent" />
    <polygon points="36,198 36,112 96,106 108,198" class="fill-civic-surface" />
    <line x1="36" y1="126" x2="98" y2="122" stroke-width="2" class="stroke-civic-ink-soft" />
    <rect x="52" y="136" width="5" height="18" class="fill-civic-ink-soft" />
    <rect x="76" y="136" width="5" height="18" class="fill-civic-ink-soft" />
    <polygon points="372,198 384,106 444,112 444,198" class="fill-civic-surface" />
    <line x1="382" y1="122" x2="444" y2="126" stroke-width="2" class="stroke-civic-ink-soft" />
    <rect x="400" y="136" width="5" height="18" class="fill-civic-ink-soft" />
    <rect x="424" y="136" width="5" height="18" class="fill-civic-ink-soft" />
    <rect x="104" y="122" width="272" height="76" class="fill-civic-variant" />
    <rect x="104" y="118" width="272" height="5" class="fill-civic-surface" />
    <g class="fill-civic-ink-soft">
      <rect x="122" y="136" width="4" height="18" />
      <rect x="142" y="136" width="4" height="18" />
      <rect x="162" y="136" width="4" height="18" />
      <rect x="182" y="136" width="4" height="18" />
      <rect x="294" y="136" width="4" height="18" />
      <rect x="314" y="136" width="4" height="18" />
      <rect x="334" y="136" width="4" height="18" />
      <rect x="354" y="136" width="4" height="18" />
    </g>
    <rect x="134" y="166" width="22" height="16" class="fill-civic-forest" />
    <line x1="141" y1="166" x2="141" y2="182" stroke-width="1.5" class="stroke-civic-surface" />
    <line x1="149" y1="166" x2="149" y2="182" stroke-width="1.5" class="stroke-civic-surface" />
    <rect x="324" y="166" width="22" height="16" class="fill-civic-forest" />
    <line x1="331" y1="166" x2="331" y2="182" stroke-width="1.5" class="stroke-civic-surface" />
    <line x1="339" y1="166" x2="339" y2="182" stroke-width="1.5" class="stroke-civic-surface" />
    <rect x="206" y="114" width="68" height="84" class="fill-civic-surface" />
    <polygon points="200,114 240,94 280,114" class="fill-civic-surface" />
    <polygon points="212,112 240,99 268,112" class="fill-civic-gold-accent" />
    <path d="M222 198 L222 154 A18 18 0 0 1 258 154 L258 198 Z" class="fill-civic-ink-soft" />
    <line x1="240" y1="136" x2="240" y2="198" stroke-width="1.5" class="stroke-civic-gold-accent" />
    <rect x="0" y="198" width="480" height="22" class="fill-civic-forest" />
    <rect x="0" y="220" width="480" height="40" class="fill-civic-ink-soft" />
    <line x1="36" y1="234" x2="174" y2="234" stroke-width="2" stroke-linecap="round" class="stroke-civic-sage-light opacity-55" />
    <line x1="286" y1="244" x2="438" y2="244" stroke-width="2" stroke-linecap="round" class="stroke-civic-sage-light opacity-45" />
  </svg>
  <svg
    v-else-if="name === 'tongke-tongke'"
    viewBox="0 0 480 260"
    aria-hidden="true"
  >
    <rect width="480" height="260" class="fill-civic-surface" />
    <path d="M310 128 Q340 112 372 128 Q402 114 432 128 L466 128 L466 134 L310 134 Z" class="fill-civic-variant" />
    <circle cx="424" cy="48" r="18" class="fill-civic-gold-accent" />
    <rect x="0" y="134" width="480" height="126" class="fill-civic-variant" />
    <rect x="0" y="168" width="480" height="92" class="fill-civic-forest opacity-15" />
    <path d="M0 140 L0 94 Q32 72 68 96 Q112 68 158 98 Q206 72 252 102 L252 140 Z" class="fill-civic-sage-light" />
    <path d="M12 146 Q48 102 88 126 Q134 86 182 124 Q226 94 266 138 L12 146 Z" class="fill-civic-forest" />
    <g stroke-width="2.5" stroke-linecap="round" class="stroke-civic-ink-soft">
      <line x1="274" y1="74" x2="264" y2="152" />
      <line x1="304" y1="74" x2="314" y2="152" />
      <line x1="271" y1="98" x2="308" y2="122" stroke-width="1.5" />
      <line x1="307" y1="98" x2="268" y2="122" stroke-width="1.5" />
      <line x1="268" y1="122" x2="312" y2="146" stroke-width="1.5" />
    </g>
    <rect x="266" y="72" width="46" height="6" class="fill-civic-gold-accent" />
    <rect x="272" y="54" width="34" height="18" class="fill-civic-forest" />
    <polygon points="264,54 289,38 314,54" class="fill-civic-ink-soft" />
    <g stroke-width="2" stroke-linecap="round" fill="none" class="stroke-civic-ink-soft">
      <path d="M54 140 C44 152, 38 162, 34 172" />
      <path d="M54 140 C62 153, 68 163, 72 172" />
      <path d="M138 136 C126 150, 120 162, 116 174" />
      <path d="M138 136 C150 150, 156 162, 160 174" />
      <path d="M214 138 C204 152, 198 162, 194 172" />
      <path d="M214 138 C224 152, 230 162, 234 172" />
    </g>
    <rect x="356" y="130" width="44" height="18" class="fill-civic-forest" />
    <polygon points="350,130 378,112 406,130" class="fill-civic-ink-soft" />
    <line x1="362" y1="148" x2="362" y2="164" stroke-width="2.5" class="stroke-civic-ink-soft" />
    <line x1="394" y1="148" x2="394" y2="164" stroke-width="2.5" class="stroke-civic-ink-soft" />
    <g stroke-width="2" stroke-linecap="round" class="stroke-civic-ink-soft">
      <line x1="56" y1="194" x2="56" y2="214" />
      <line x1="114" y1="214" x2="114" y2="236" />
      <line x1="184" y1="220" x2="184" y2="242" />
      <line x1="256" y1="208" x2="256" y2="230" />
      <line x1="322" y1="184" x2="322" y2="206" />
    </g>
    <path d="M28 174 C62 218, 134 226, 206 218 C276 210, 326 184, 358 148" fill="none" stroke-width="10" stroke-linecap="round" class="stroke-civic-gold-accent" />
    <path d="M28 174 C62 218, 134 226, 206 218 C276 210, 326 184, 358 148" fill="none" stroke-width="2" stroke-linecap="round" class="stroke-civic-ink-soft" />
  </svg>
  <svg
    v-else-if="name === 'karampuang'"
    viewBox="0 0 480 260"
    aria-hidden="true"
  >
    <rect width="480" height="260" class="fill-civic-surface" />
    <path d="M0 206 L0 120 Q76 76 164 116 Q254 68 346 114 Q414 82 480 118 L480 206 Z" class="fill-civic-variant" />
    <g class="opacity-60">
      <polygon points="318,124 378,86 438,124" class="fill-civic-forest" />
      <polygon points="352,118 378,100 404,118" class="fill-civic-gold-accent" />
      <rect x="364" y="112" width="28" height="4" class="fill-civic-surface" />
      <rect x="330" y="124" width="96" height="28" class="fill-civic-forest" />
      <line x1="340" y1="152" x2="340" y2="206" stroke-width="3.5" class="stroke-civic-ink-soft" />
      <line x1="378" y1="152" x2="378" y2="206" stroke-width="3.5" class="stroke-civic-ink-soft" />
      <line x1="416" y1="152" x2="416" y2="206" stroke-width="3.5" class="stroke-civic-ink-soft" />
    </g>
    <g class="fill-civic-ink-soft">
      <rect x="78" y="200" width="14" height="6" rx="1" />
      <rect x="128" y="200" width="14" height="6" rx="1" />
      <rect x="178" y="200" width="14" height="6" rx="1" />
      <rect x="228" y="200" width="14" height="6" rx="1" />
      <rect x="278" y="200" width="14" height="6" rx="1" />
    </g>
    <g stroke-width="5" stroke-linecap="round" class="stroke-civic-ink-soft">
      <line x1="85" y1="154" x2="85" y2="200" />
      <line x1="135" y1="154" x2="135" y2="200" />
      <line x1="185" y1="154" x2="185" y2="200" />
      <line x1="235" y1="154" x2="235" y2="200" />
      <line x1="285" y1="154" x2="285" y2="200" />
    </g>
    <rect x="72" y="108" width="226" height="46" class="fill-civic-forest" />
    <rect x="84" y="116" width="48" height="28" class="fill-civic-surface opacity-90" />
    <rect x="238" y="116" width="48" height="28" class="fill-civic-surface opacity-90" />
    <rect x="154" y="110" width="62" height="44" class="fill-civic-ink-soft" />
    <polygon points="64,104 78,104 78,120 64,116" class="fill-civic-gold-accent" />
    <polygon points="292,104 306,104 306,116 292,120" class="fill-civic-gold-accent" />
    <polygon points="54,108 185,26 316,108" class="fill-civic-ink-soft" />
    <polygon points="178,26 185,12 192,26" class="fill-civic-gold-accent" />
    <polygon points="134,94 185,46 236,94" class="fill-civic-gold-accent" />
    <rect x="148" y="86" width="74" height="6" class="fill-civic-surface" />
    <rect x="160" y="73" width="50" height="6" class="fill-civic-surface" />
    <rect x="171" y="60" width="28" height="6" class="fill-civic-surface" />
    <line x1="172" y1="154" x2="154" y2="206" stroke-width="4.5" stroke-linecap="round" class="stroke-civic-gold-accent" />
    <line x1="198" y1="154" x2="180" y2="206" stroke-width="4.5" stroke-linecap="round" class="stroke-civic-gold-accent" />
    <g stroke-width="2" class="stroke-civic-ink-soft">
      <line x1="168" y1="166" x2="194" y2="166" />
      <line x1="164" y1="178" x2="190" y2="178" />
      <line x1="160" y1="190" x2="186" y2="190" />
    </g>
    <rect x="0" y="206" width="480" height="54" class="fill-civic-forest" />
  </svg>
  <svg
    v-else
    viewBox="0 0 480 260"
    aria-hidden="true"
  >
    <rect width="480" height="260" class="fill-civic-forest" />
    <circle cx="88" cy="48" r="18" class="fill-civic-gold-accent" />
    <path d="M18 150 Q36 136 54 150 Z" class="fill-civic-sage-light opacity-65" />
    <path d="M58 150 Q84 126 110 150 Z" class="fill-civic-variant opacity-80" />
    <path d="M116 150 Q140 132 164 150 Z" class="fill-civic-sage-light opacity-70" />
    <path d="M170 150 Q192 138 214 150 Z" class="fill-civic-variant opacity-75" />
    <path d="M220 150 Q242 136 264 150 Z" class="fill-civic-sage-light opacity-65" />
    <path d="M54 162 Q100 120 146 162 Z" class="fill-civic-surface" />
    <path d="M188 162 Q232 124 276 162 Z" class="fill-civic-surface" />
    <path d="M136 158 Q167 148 198 158" fill="none" stroke-width="3.5" class="stroke-civic-gold-accent" />
    <line x1="152" y1="154" x2="152" y2="164" stroke-width="2" class="stroke-civic-gold-accent" />
    <line x1="182" y1="154" x2="182" y2="164" stroke-width="2" class="stroke-civic-gold-accent" />
    <path d="M284 162 Q314 152 344 162 Z" class="fill-civic-gold-accent" />
    <path d="M336 164 Q402 96 480 116 L480 164 Z" class="fill-civic-ink-soft" />
    <g>
      <rect x="318" y="152" width="16" height="10" class="fill-civic-surface" />
      <polygon points="316,152 326,144 336,152" class="fill-civic-gold-accent" />
      <rect x="342" y="150" width="18" height="12" class="fill-civic-surface" />
      <polygon points="340,150 351,142 362,150" class="fill-civic-gold-accent" />
      <rect x="368" y="150" width="18" height="12" class="fill-civic-surface" />
      <polygon points="366,150 377,142 388,150" class="fill-civic-gold-accent" />
      <rect x="394" y="152" width="16" height="10" class="fill-civic-surface" />
      <polygon points="392,152 402,144 412,152" class="fill-civic-gold-accent" />
    </g>
    <rect x="0" y="162" width="480" height="98" class="fill-civic-ink-soft" />
    <path d="M96 204 Q158 210 226 202 L246 190 L224 197 L114 199 L88 192 Z" class="fill-civic-surface" />
    <path d="M134 197 L186 197 L180 188 L140 188 Z" class="fill-civic-gold-accent" />
    <path d="M262 226 Q312 230 364 224 L378 215 L360 220 L276 222 L254 217 Z" class="fill-civic-sage-light" />
  </svg>
</template>
