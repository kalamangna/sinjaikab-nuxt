const ORG_ACRONYMS = new Set([
  'DPRD', 'BPBD', 'RSUD', 'DPMPTSP', 'BKPSDMA', 'PPID', 'OPD', 'UPT', 'UPTD',
  'BKD', 'BKAD', 'BPKAD', 'BAPPEDA', 'BAPENDA', 'SP', 'PLN', 'PSC', 'TRC', 'SKPD', 'ASN'
])

export function formatOrgName(raw?: string | null): string {
  const value = String(raw || '').trim()
  if (!value) return 'Pemerintah Kabupaten Sinjai'
  // Rapikan hanya bila teks dari API seluruhnya kapital agar penulisan campuran tetap utuh
  if (value !== value.toUpperCase()) return value
  return value
    .split(/(\s+|[-()/]+)/)
    .map((part) => {
      if (!part || /^(\s+|[-()/]+)$/.test(part)) return part
      const upper = part.toUpperCase()
      if (ORG_ACRONYMS.has(upper)) return upper
      if (/^(DAN|DI|KE|DARI|YANG|UNTUK)$/.test(upper)) return upper.toLowerCase()
      return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()
    })
    .join('')
}
