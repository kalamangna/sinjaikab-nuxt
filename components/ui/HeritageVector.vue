<script setup lang="ts">
// 4 ilustrasi vektor utuh dari board Stitch Sinjai Vector Heritage (dipetakan ke token civic-*)
withDefaults(
  defineProps<{
    name: 'balangnipa' | 'tongke-tongke' | 'karampuang' | 'pulau-sembilan';
    cropped?: boolean;
    theme?: 'light' | 'dark';
    transparentSky?: boolean;
  }>(),
  { cropped: false, theme: 'light', transparentSky: false }
);
</script>

<template>
  <svg
    v-if="name === 'balangnipa'"
    :viewBox="cropped ? '0 80 480 118' : '0 0 480 260'"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <rect
      v-if="!cropped && !transparentSky"
      width="480"
      height="260"
      :class="theme === 'dark' ? 'fill-civic-ink-soft' : 'fill-civic-surface'"
    />
    <path
      d="M0 132 Q90 88 190 118 Q310 82 480 120 L480 198 L0 198 Z"
      :class="cropped ? 'fill-civic-line/45' : theme === 'dark' ? 'fill-civic-forest opacity-40' : 'fill-civic-variant'"
    />
    <!-- Atap genteng pelana/perisai bangunan dalam gaya Indis -->
    <polygon points="108,128 132,106 212,106 230,128" class="fill-civic-gold-accent" />
    <polygon points="250,128 268,106 348,106 372,128" class="fill-civic-gold-accent" />
    <line x1="132" y1="106" x2="212" y2="106" stroke-width="1.5" class="stroke-civic-ink-soft opacity-35" />
    <line x1="268" y1="106" x2="348" y2="106" stroke-width="1.5" class="stroke-civic-ink-soft opacity-35" />
    <!-- Dinding benteng utama putih kolonial ±4 m + lis atas + dasar plester -->
    <rect
      x="100"
      y="124"
      width="280"
      height="74"
      :stroke-width="theme === 'light' && !cropped ? '1.5' : '0'"
      :class="[
        cropped ? 'fill-civic-ink-soft' : theme === 'dark' ? 'fill-civic-variant' : 'fill-civic-paper dark:fill-civic-outline stroke-civic-ink-soft',
      ]"
    />
    <rect
      x="101"
      y="186"
      width="278"
      height="11"
      :class="cropped ? 'fill-civic-ink-soft' : theme === 'dark' ? 'fill-civic-line opacity-50' : 'fill-civic-variant dark:fill-civic-line'"
    />
    <rect
      x="98"
      y="120"
      width="284"
      height="5"
      :class="cropped ? 'fill-civic-gold-accent' : theme === 'dark' ? 'fill-civic-surface' : 'fill-civic-line dark:fill-civic-muted'"
    />
    <!-- 2 bastion sudut depan (datar sejajar dinding) -->
    <g>
      <polygon
        points="34,198 34,120 100,120 100,198"
        :stroke-width="theme === 'light' && !cropped ? '1.5' : '0'"
        :class="cropped ? 'fill-civic-ink-soft' : theme === 'dark' ? 'fill-civic-surface' : 'fill-civic-paper dark:fill-civic-outline stroke-civic-ink-soft'"
      />
      <rect x="82" y="121" width="17" height="76" :class="cropped ? 'fill-civic-forest opacity-40' : theme === 'dark' ? 'fill-civic-line opacity-50' : 'fill-civic-variant dark:fill-civic-line'" />
      <rect x="30" y="116" width="72" height="5" :class="cropped ? 'fill-civic-gold-accent' : theme === 'dark' ? 'fill-civic-surface' : 'fill-civic-line dark:fill-civic-muted'" />
      <rect x="50" y="140" width="4" height="16" :class="cropped ? 'fill-civic-surface' : 'fill-civic-ink-soft'" />
      <rect x="68" y="140" width="4" height="16" :class="cropped ? 'fill-civic-surface' : 'fill-civic-ink-soft'" />
    </g>
    <g>
      <polygon
        points="380,198 380,120 446,120 446,198"
        :stroke-width="theme === 'light' && !cropped ? '1.5' : '0'"
        :class="cropped ? 'fill-civic-ink-soft' : theme === 'dark' ? 'fill-civic-surface' : 'fill-civic-paper dark:fill-civic-outline stroke-civic-ink-soft'"
      />
      <rect x="381" y="121" width="17" height="76" :class="cropped ? 'fill-civic-forest opacity-40' : theme === 'dark' ? 'fill-civic-line opacity-50' : 'fill-civic-variant dark:fill-civic-line'" />
      <rect x="378" y="116" width="72" height="5" :class="cropped ? 'fill-civic-gold-accent' : theme === 'dark' ? 'fill-civic-surface' : 'fill-civic-line dark:fill-civic-muted'" />
      <rect x="408" y="140" width="4" height="16" :class="cropped ? 'fill-civic-surface' : 'fill-civic-ink-soft'" />
      <rect x="426" y="140" width="4" height="16" :class="cropped ? 'fill-civic-surface' : 'fill-civic-ink-soft'" />
    </g>
    <!-- 8 lubang bidik / tembak pada dinding utara -->
    <g :class="cropped ? 'fill-civic-surface' : 'fill-civic-ink-soft'">
      <rect x="118" y="142" width="4" height="16" />
      <rect x="140" y="142" width="4" height="16" />
      <rect x="162" y="142" width="4" height="16" />
      <rect x="184" y="142" width="4" height="16" />
      <rect x="292" y="142" width="4" height="16" />
      <rect x="314" y="142" width="4" height="16" />
      <rect x="336" y="142" width="4" height="16" />
      <rect x="358" y="142" width="4" height="16" />
    </g>
    <!-- Gerbang utama datar kolonial (±4 m lebar, dua daun pintu) -->
    <rect
      x="208"
      y="112"
      width="64"
      height="86"
      :stroke-width="theme === 'light' && !cropped ? '1.5' : '0'"
      :class="cropped ? 'fill-civic-ink-soft' : theme === 'dark' ? 'fill-civic-surface' : 'fill-civic-paper dark:fill-civic-outline stroke-civic-ink-soft'"
    />
    <rect x="204" y="108" width="72" height="5" :class="cropped ? 'fill-civic-gold-accent' : theme === 'dark' ? 'fill-civic-surface' : 'fill-civic-ink-soft dark:fill-civic-muted'" />
    <rect x="210" y="116" width="60" height="3" class="fill-civic-gold-accent" />
    <rect x="212" y="122" width="6" height="75" :class="cropped ? 'fill-civic-forest opacity-40' : theme === 'dark' ? 'fill-civic-line opacity-50' : 'fill-civic-variant dark:fill-civic-line'" />
    <rect x="262" y="122" width="6" height="75" :class="cropped ? 'fill-civic-forest opacity-40' : theme === 'dark' ? 'fill-civic-line opacity-50' : 'fill-civic-variant dark:fill-civic-line'" />
    <path
      d="M222 198 L222 146 Q240 134 258 146 L258 198 Z"
      :class="cropped ? 'fill-civic-surface' : 'fill-civic-ink-soft'"
    />
    <line x1="240" y1="140" x2="240" y2="198" stroke-width="1.5" class="stroke-civic-gold-accent" />
    <!-- Halaman depan, kerb, dan Jl. Sungai Tangka -->
    <template v-if="!cropped">
      <rect
        x="0"
        y="198"
        width="480"
        height="20"
        :class="theme === 'dark' ? 'fill-civic-forest' : 'fill-civic-sage-light dark:fill-civic-forest'"
      />
      <rect x="0" y="218" width="480" height="3" class="fill-civic-line opacity-75" />
      <rect x="0" y="221" width="480" height="39" class="fill-civic-ink-soft" />
      <line x1="26" y1="240" x2="454" y2="240" stroke-width="2.5" stroke-dasharray="28 22" class="stroke-civic-surface opacity-70 dark:stroke-civic-outline dark:opacity-80" />
    </template>
  </svg>
  <svg
    v-else-if="name === 'tongke-tongke'"
    :viewBox="cropped ? '0 28 480 214' : '0 0 480 260'"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <rect v-if="!cropped" width="480" height="260" class="fill-civic-surface" />
    <path d="M310 128 Q340 112 372 128 Q402 114 432 128 L466 128 L466 134 L310 134 Z" :class="cropped ? 'fill-civic-variant' : 'fill-civic-line opacity-65'" />
    <circle cx="424" cy="48" r="18" class="fill-civic-gold-accent" />
    <template v-if="!cropped">
      <rect x="0" y="134" width="480" height="126" class="fill-civic-variant dark:fill-civic-surface-low" />
      <rect x="0" y="134" width="480" height="126" class="fill-civic-emerald opacity-10 dark:opacity-0" />
      <rect x="0" y="168" width="480" height="92" class="fill-civic-forest opacity-15 dark:fill-civic-ink-soft dark:opacity-40" />
    </template>
    <path d="M0 140 L0 94 Q32 72 68 96 Q112 68 158 98 Q206 72 252 102 L252 140 Z" class="fill-civic-sage-light dark:fill-civic-band" />
    <path d="M12 146 Q48 102 88 126 Q134 86 182 124 Q226 94 266 138 L12 146 Z" class="fill-civic-forest" />
    <g stroke-width="2.5" stroke-linecap="round" class="stroke-civic-ink-soft dark:stroke-civic-muted">
      <line x1="274" y1="74" x2="264" y2="152" />
      <line x1="304" y1="74" x2="314" y2="152" />
      <line x1="271" y1="98" x2="308" y2="122" stroke-width="1.5" />
      <line x1="307" y1="98" x2="268" y2="122" stroke-width="1.5" />
      <line x1="268" y1="122" x2="312" y2="146" stroke-width="1.5" />
    </g>
    <rect x="266" y="72" width="46" height="6" class="fill-civic-gold-accent" />
    <rect x="272" y="54" width="34" height="18" class="fill-civic-forest" />
    <polygon points="264,54 289,38 314,54" class="fill-civic-ink-soft dark:stroke-civic-muted/60" stroke-width="1" />
    <!-- Akar tunjang rapat khas Rhizophora (mucronata & apiculata) -->
    <g stroke-width="2" stroke-linecap="round" fill="none" class="stroke-civic-ink-soft dark:stroke-civic-muted">
      <path d="M28 140 C19 152, 13 162, 10 174" />
      <path d="M28 140 C27 154, 26 164, 24 174" />
      <path d="M28 140 C35 152, 40 162, 43 174" />
      <path d="M78 136 C68 150, 62 162, 58 176" />
      <path d="M78 136 C77 152, 76 164, 75 176" />
      <path d="M78 136 C86 150, 92 162, 95 176" />
      <path d="M130 136 C119 150, 113 162, 109 175" />
      <path d="M130 136 C130 151, 130 163, 130 175" />
      <path d="M130 136 C140 150, 146 162, 150 175" />
      <path d="M180 138 C170 151, 165 162, 162 174" />
      <path d="M180 138 C181 152, 182 163, 183 174" />
      <path d="M180 138 C189 151, 195 162, 198 174" />
      <path d="M224 138 C215 151, 210 162, 208 173" />
      <path d="M224 138 C231 151, 237 162, 240 173" />
    </g>
    <!-- Riak halus di pangkal akar & gazebo -->
    <g stroke-width="1.5" stroke-linecap="round" class="stroke-civic-forest opacity-25 dark:stroke-civic-sage-light dark:opacity-25">
      <line x1="6" y1="174" x2="48" y2="174" />
      <line x1="54" y1="176" x2="100" y2="176" />
      <line x1="104" y1="175" x2="155" y2="175" />
      <line x1="158" y1="174" x2="244" y2="174" />
      <line x1="354" y1="164" x2="402" y2="164" />
    </g>
    <!-- Gazebo istirahat panggung kayu -->
    <rect x="356" y="130" width="44" height="18" class="fill-civic-forest" />
    <polygon points="350,130 378,112 406,130" class="fill-civic-ink-soft dark:stroke-civic-muted/60" stroke-width="1" />
    <line x1="362" y1="148" x2="362" y2="164" stroke-width="2.5" class="stroke-civic-ink-soft dark:stroke-civic-muted" />
    <line x1="394" y1="148" x2="394" y2="164" stroke-width="2.5" class="stroke-civic-ink-soft dark:stroke-civic-muted" />
    <!-- Tiang penyangga jembatan kayu ulin + riak permukaan air -->
    <g stroke-width="2.2" stroke-linecap="round" class="stroke-civic-ink-soft dark:stroke-civic-muted">
      <line x1="60" y1="201" x2="60" y2="220" />
      <line x1="103" y1="216" x2="103" y2="235" />
      <line x1="153" y1="221" x2="153" y2="240" />
      <line x1="206" y1="218" x2="206" y2="237" />
      <line x1="255" y1="209" x2="255" y2="228" />
      <line x1="296" y1="194" x2="296" y2="213" />
      <line x1="331" y1="173" x2="331" y2="192" />
    </g>
    <g stroke-width="1.5" stroke-linecap="round" class="stroke-civic-forest opacity-30 dark:stroke-civic-sage-light dark:opacity-30">
      <line x1="52" y1="220" x2="68" y2="220" />
      <line x1="95" y1="235" x2="111" y2="235" />
      <line x1="145" y1="240" x2="161" y2="240" />
      <line x1="198" y1="237" x2="214" y2="237" />
      <line x1="247" y1="228" x2="263" y2="228" />
      <line x1="288" y1="213" x2="304" y2="213" />
      <line x1="323" y1="192" x2="339" y2="192" />
    </g>
    <!-- Tiang & pegangan (railing) jembatan tracking -->
    <g stroke-width="1.6" stroke-linecap="round" class="stroke-civic-ink-soft dark:stroke-civic-muted">
      <line x1="60" y1="191" x2="60" y2="201" />
      <line x1="103" y1="206" x2="103" y2="216" />
      <line x1="153" y1="211" x2="153" y2="221" />
      <line x1="206" y1="208" x2="206" y2="218" />
      <line x1="255" y1="199" x2="255" y2="209" />
      <line x1="296" y1="184" x2="296" y2="194" />
      <line x1="331" y1="163" x2="331" y2="173" />
    </g>
    <path d="M28 164 C62 208, 134 216, 206 208 C276 200, 326 174, 358 138" fill="none" stroke-width="1.8" stroke-linecap="round" class="stroke-civic-ink-soft dark:stroke-civic-muted" />
    <!-- Dek titian kayu ulin -->
    <path d="M28 174 C62 218, 134 226, 206 218 C276 210, 326 184, 358 148" fill="none" stroke-width="9" stroke-linecap="round" class="stroke-civic-gold-accent" />
    <path d="M28 174 C62 218, 134 226, 206 218 C276 210, 326 184, 358 148" fill="none" stroke-width="6" stroke-dasharray="1.5 6.5" class="stroke-civic-ink-soft opacity-35" />
    <path d="M28 174 C62 218, 134 226, 206 218 C276 210, 326 184, 358 148" fill="none" stroke-width="1.5" stroke-linecap="round" class="stroke-civic-ink-soft" />
  </svg>
  <svg
    v-else-if="name === 'karampuang'"
    :viewBox="cropped ? '0 32 480 174' : '0 0 480 260'"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <rect v-if="!cropped" width="480" height="260" class="fill-civic-surface" />
    <path d="M0 206 L0 120 Q76 76 164 116 Q254 68 346 114 Q414 82 480 118 L480 206 Z" :class="cropped ? 'fill-civic-variant' : 'fill-civic-line opacity-45'" />
    <!-- Rumah Gella (kedua): timpa' laja' 2 susun, tiang diproporsikan (+26px) -->
    <g class="opacity-60">
      <polygon points="318,150 378,112 438,150" class="fill-civic-forest" />
      <polygon points="352,144 378,126 404,144" class="fill-civic-gold-accent" />
      <rect x="361" y="139" width="34" height="3.5" class="fill-civic-surface" />
      <rect x="370" y="133" width="16" height="3.5" class="fill-civic-surface" />
      <rect x="330" y="150" width="96" height="28" class="fill-civic-forest" />
      <line x1="340" y1="178" x2="340" y2="206" stroke-width="3.5" class="stroke-civic-ink-soft dark:stroke-civic-muted" />
      <line x1="378" y1="178" x2="378" y2="206" stroke-width="3.5" class="stroke-civic-ink-soft dark:stroke-civic-muted" />
      <line x1="416" y1="178" x2="416" y2="206" stroke-width="3.5" class="stroke-civic-ink-soft dark:stroke-civic-muted" />
    </g>
    <g class="fill-civic-ink-soft dark:fill-civic-outline">
      <rect x="78" y="200" width="14" height="6" rx="1" />
      <rect x="128" y="200" width="14" height="6" rx="1" />
      <rect x="178" y="200" width="14" height="6" rx="1" />
      <rect x="228" y="200" width="14" height="6" rx="1" />
      <rect x="278" y="200" width="14" height="6" rx="1" />
    </g>
    <!-- 5 tiang utama tampak depan (dipendekkan dari 46 → 26 unit) -->
    <g stroke-width="5" stroke-linecap="round" class="stroke-civic-ink-soft dark:stroke-civic-muted">
      <line x1="85" y1="174" x2="85" y2="200" />
      <line x1="135" y1="174" x2="135" y2="200" />
      <line x1="185" y1="174" x2="185" y2="200" />
      <line x1="235" y1="174" x2="235" y2="200" />
      <line x1="285" y1="174" x2="285" y2="200" />
    </g>
    <!-- Dinding kayu & 2 jendela berjeruji tradisional (bukan kaca lebar) -->
    <rect x="72" y="128" width="226" height="46" class="fill-civic-forest" />
    <rect x="89" y="138" width="38" height="24" class="fill-civic-surface opacity-90" />
    <rect x="243" y="138" width="38" height="24" class="fill-civic-surface opacity-90" />
    <g stroke-width="1.5" class="stroke-civic-ink-soft dark:stroke-civic-muted">
      <line x1="99" y1="138" x2="99" y2="162" />
      <line x1="108" y1="138" x2="108" y2="162" />
      <line x1="117" y1="138" x2="117" y2="162" />
      <line x1="253" y1="138" x2="253" y2="162" />
      <line x1="262" y1="138" x2="262" y2="162" />
      <line x1="271" y1="138" x2="271" y2="162" />
    </g>
    <rect x="154" y="130" width="62" height="44" class="fill-civic-ink-soft" />
    <polygon points="64,124 78,124 78,140 64,136" class="fill-civic-gold-accent" />
    <polygon points="292,124 306,124 306,136 292,140" class="fill-civic-gold-accent" />
    <!-- Atap ijuk prisma & bubungan rendah tradisional -->
    <polygon points="54,128 185,46 316,128" class="fill-civic-ink-soft dark:stroke-civic-muted/60" stroke-width="1" />
    <g stroke-width="2.5" stroke-linecap="round" class="stroke-civic-gold-accent">
      <line x1="176" y1="42" x2="191" y2="50" />
      <line x1="194" y1="42" x2="179" y2="50" />
    </g>
    <polygon points="134,114 185,66 236,114" class="fill-civic-gold-accent" />
    <rect x="148" y="106" width="74" height="6" class="fill-civic-surface" />
    <rect x="160" y="93" width="50" height="6" class="fill-civic-surface" />
    <rect x="171" y="80" width="28" height="6" class="fill-civic-surface" />
    <line x1="172" y1="174" x2="160" y2="206" stroke-width="4.5" stroke-linecap="round" class="stroke-civic-gold-accent" />
    <line x1="198" y1="174" x2="186" y2="206" stroke-width="4.5" stroke-linecap="round" class="stroke-civic-gold-accent" />
    <g stroke-width="2" class="stroke-civic-ink-soft">
      <line x1="168" y1="183" x2="194" y2="183" />
      <line x1="165" y1="191" x2="191" y2="191" />
      <line x1="162" y1="199" x2="188" y2="199" />
    </g>
    <rect v-if="!cropped" x="0" y="206" width="480" height="54" class="fill-civic-forest" />
  </svg>
  <svg
    v-else
    :viewBox="cropped ? '0 26 480 136' : '0 0 480 260'"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <rect
      v-if="!cropped"
      width="480"
      height="260"
      :class="theme === 'dark' ? 'fill-civic-forest' : 'fill-civic-surface'"
    />
    <circle cx="88" cy="48" r="18" class="fill-civic-gold-accent" />
    <!-- 9 pulau terlihat jelas sepanjang garis laut y=162 -->
    <path d="M14 162 Q30 132 46 162 Z" :class="theme === 'dark' ? 'fill-civic-sage-light opacity-80' : 'fill-civic-forest opacity-65'" />
    <path d="M52 162 Q68 140 84 162 Z" :class="theme === 'dark' ? 'fill-civic-variant opacity-85' : 'fill-civic-emerald opacity-55'" />
    <!-- Pulau jauh tengah (tampak di balik jembatan) & timur -->
    <path d="M158 162 Q178 118 198 162 Z" :class="theme === 'dark' ? 'fill-civic-sage-light opacity-75' : 'fill-civic-forest opacity-45'" />
    <path d="M342 162 Q366 116 390 162 Z" :class="theme === 'dark' ? 'fill-civic-variant opacity-80' : 'fill-civic-forest opacity-50'" />
    <!-- Kanalo 1 & Kanalo 2 + jembatan penghubung -->
    <path d="M90 162 Q128 118 166 162 Z" :class="theme === 'dark' ? 'fill-civic-surface' : 'fill-civic-forest'" />
    <path d="M192 162 Q226 122 260 162 Z" :class="theme === 'dark' ? 'fill-civic-surface' : 'fill-civic-forest'" />
    <path d="M154 156 Q179 144 204 156" fill="none" stroke-width="3.5" class="stroke-civic-gold-accent" />
    <line x1="169" y1="151" x2="169" y2="162" stroke-width="2" class="stroke-civic-gold-accent" />
    <line x1="189" y1="151" x2="189" y2="162" stroke-width="2" class="stroke-civic-gold-accent" />
    <!-- Pulau kecil ke-6 & pulau pasir Larea-rea (ke-7) -->
    <path d="M265 162 Q278 138 291 162 Z" :class="theme === 'dark' ? 'fill-civic-sage-light opacity-80' : 'fill-civic-forest opacity-65'" />
    <path d="M296 162 Q324 148 352 162 Z" class="fill-civic-gold-accent" />
    <!-- Tanjung tinggi kanan (Burungloe / Kambuno, ke-9) + 4 rumah panggung pesisir -->
    <path d="M378 162 Q428 96 480 118 L480 162 Z" class="fill-civic-ink-soft dark:fill-civic-emerald-dark" />
    <g>
      <g stroke-width="1.5" :class="theme === 'dark' ? 'stroke-civic-surface' : 'stroke-civic-ink-soft dark:stroke-civic-muted'">
        <line x1="368" y1="157" x2="368" y2="164" />
        <line x1="376" y1="157" x2="376" y2="164" />
        <line x1="392" y1="157" x2="392" y2="164" />
        <line x1="402" y1="157" x2="402" y2="164" />
        <line x1="416" y1="157" x2="416" y2="164" />
        <line x1="426" y1="157" x2="426" y2="164" />
        <line x1="440" y1="157" x2="440" y2="164" />
        <line x1="448" y1="157" x2="448" y2="164" />
      </g>
      <rect
        x="364"
        y="147"
        width="16"
        height="10"
        :stroke-width="theme === 'light' ? '0.9' : '0'"
        :class="theme === 'light' ? 'fill-civic-paper dark:fill-civic-outline stroke-civic-ink-soft' : 'fill-civic-surface'"
      />
      <polygon points="362,147 372,139 382,147" class="fill-civic-gold-accent" />
      <rect
        x="388"
        y="145"
        width="18"
        height="12"
        :stroke-width="theme === 'light' ? '0.9' : '0'"
        :class="theme === 'light' ? 'fill-civic-paper dark:fill-civic-outline stroke-civic-ink-soft' : 'fill-civic-surface'"
      />
      <polygon points="386,145 397,137 408,145" class="fill-civic-gold-accent" />
      <rect
        x="412"
        y="145"
        width="18"
        height="12"
        :stroke-width="theme === 'light' ? '0.9' : '0'"
        :class="theme === 'light' ? 'fill-civic-paper dark:fill-civic-outline stroke-civic-ink-soft' : 'fill-civic-surface'"
      />
      <polygon points="410,145 421,137 432,145" class="fill-civic-gold-accent" />
      <rect
        x="436"
        y="147"
        width="16"
        height="10"
        :stroke-width="theme === 'light' ? '0.9' : '0'"
        :class="theme === 'light' ? 'fill-civic-paper dark:fill-civic-outline stroke-civic-ink-soft' : 'fill-civic-surface'"
      />
      <polygon points="434,147 444,139 454,147" class="fill-civic-gold-accent" />
    </g>
    <template v-if="!cropped">
      <rect
        x="0"
        y="162"
        width="480"
        height="98"
        :class="theme === 'dark' ? 'fill-civic-ink-soft' : 'fill-civic-variant dark:fill-civic-surface-low'"
      />
      <rect
        v-if="theme === 'light'"
        x="0"
        y="196"
        width="480"
        height="64"
        class="fill-civic-forest opacity-15 dark:fill-civic-ink-soft dark:opacity-40"
      />
      <path
        d="M96 204 Q158 210 226 202 L246 190 L224 197 L114 199 L88 192 Z"
        :class="theme === 'dark' ? 'fill-civic-surface' : 'fill-civic-ink-soft dark:fill-civic-outline'"
      />
      <path d="M134 197 L186 197 L180 188 L140 188 Z" class="fill-civic-gold-accent" />
      <path
        d="M262 226 Q312 230 364 224 L378 215 L360 220 L276 222 L254 217 Z"
        :class="theme === 'dark' ? 'fill-civic-sage-light' : 'fill-civic-forest opacity-80'"
      />
      <!-- Dermaga kayu Larea-rea menjorok lurus dari pantai tengah ke laut -->
      <polygon points="320,159 328,159 334,175 314,175" class="fill-civic-gold-accent" />
      <g stroke-width="1.2" :class="theme === 'dark' ? 'stroke-civic-ink-soft/60' : 'stroke-civic-ink-soft/45'">
        <line x1="319" y1="163" x2="329" y2="163" />
        <line x1="317" y1="167" x2="331" y2="167" />
        <line x1="316" y1="171" x2="332" y2="171" />
      </g>
      <rect x="314" y="175" width="20" height="2.5" :class="theme === 'dark' ? 'fill-civic-surface' : 'fill-civic-ink-soft dark:fill-civic-outline'" />
      <g stroke-width="1.5" stroke-linecap="round" :class="theme === 'dark' ? 'stroke-civic-surface' : 'stroke-civic-ink-soft dark:stroke-civic-outline'">
        <line x1="316" y1="177" x2="316" y2="182" />
        <line x1="332" y1="177" x2="332" y2="182" />
      </g>
      <!-- Riak halus di bawah lambung perahu & dermaga -->
      <g
        stroke-width="1.5"
        stroke-linecap="round"
        :class="theme === 'dark' ? 'stroke-civic-sage-light opacity-35' : 'stroke-civic-forest opacity-25 dark:stroke-civic-sage-light dark:opacity-30'"
      >
        <line x1="92" y1="208" x2="232" y2="208" />
        <line x1="118" y1="213" x2="196" y2="213" />
        <line x1="258" y1="230" x2="368" y2="230" />
        <line x1="308" y1="182" x2="340" y2="182" />
      </g>
    </template>
  </svg>
</template>
