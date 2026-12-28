export interface HomeInvestmentItem {
  id: string;
  title: string;
  sector: string;
  location: string;
  description: string;
  url: string;
}

export interface HomeInvestmentSummary {
  totalDocuments: number;
  totalCategories: number;
  items: HomeInvestmentItem[];
}

interface InvestasiStatistikResponse {
  status?: boolean;
  data?: {
    total_dokumen?: number;
    total_kategori?: number;
  };
}

interface InvestasiDokumen {
  id?: string;
  judul_dokumen?: string;
  slug?: string;
  kategori?: { slug?: string; nama?: string };
  sektor?: string;
  lokasi_potensi?: string;
  deskripsi?: string;
  url_detail?: string;
}

interface InvestasiDokumenResponse {
  status?: boolean;
  data?: {
    items?: InvestasiDokumen[];
  };
}

const INVESTASI_API_BASE = "https://potensi-investasi.sinjaikab.go.id/api/v1";
const ALLOWED_HOST = "potensi-investasi.sinjaikab.go.id";

// Urutan proyek unggulan yang sejajar dengan 4 kartu beranda sebelumnya
const PREFERRED_SLUGS = [
  "ipro-pusat-industri-pengalengan-ikan",
  "ipro-budidaya-pengolahan-rumput-laut-2025",
  "potensi-investasi-hilirisasi-komoditas-pala-sinjai",
  "pasimarannu-multipurpose-port-terminal",
];

const cleanText = (raw?: string | null): string => {
  if (!raw) return "";
  return String(raw).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
};

const safeInvestUrl = (raw?: string | null): string => {
  const candidate = String(raw || "").trim();
  if (!candidate) return "";
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:") return "";
    if (parsed.hostname.toLowerCase() !== ALLOWED_HOST) return "";
    return parsed.toString();
  } catch {
    return "";
  }
};

const fetchHomeInvestment = defineCachedFunction(
  async (): Promise<HomeInvestmentSummary> => {
    const headers = { Accept: "application/json" };
    const [statsRes, docsRes] = await Promise.all([
      $fetch<InvestasiStatistikResponse>(`${INVESTASI_API_BASE}/statistik`, {
        timeout: 6000,
        headers,
      }),
      $fetch<InvestasiDokumenResponse>(`${INVESTASI_API_BASE}/dokumen`, {
        query: { per_page: 20 },
        timeout: 6000,
        headers,
      }),
    ]);

    if (!docsRes?.status || !Array.isArray(docsRes.data?.items)) {
      throw new Error("Respons API Potensi Investasi tidak valid");
    }

    const validDocs = docsRes.data.items.filter((doc) => {
      const title = cleanText(doc.judul_dokumen);
      const url = safeInvestUrl(doc.url_detail);
      return Boolean(title && url);
    });

    // Prioritaskan 4 proyek sektor unggulan, lalu lengkapi dengan dokumen sektor lain bila slug berubah
    const bySlug = new Map(validDocs.map((doc) => [String(doc.slug || ""), doc]));
    const picked: InvestasiDokumen[] = [];
    const seenIds = new Set<string>();

    for (const slug of PREFERRED_SLUGS) {
      const found = bySlug.get(slug);
      if (found && found.id && !seenIds.has(found.id)) {
        picked.push(found);
        seenIds.add(found.id);
      }
    }

    for (const doc of validDocs) {
      if (picked.length >= 4) break;
      if (!doc.id || seenIds.has(doc.id)) continue;
      if (doc.kategori?.slug === "peta-executive-summary") continue;
      picked.push(doc);
      seenIds.add(doc.id);
    }

    const items: HomeInvestmentItem[] = picked.slice(0, 4).map((doc) => ({
      id: String(doc.id),
      title: cleanText(doc.judul_dokumen),
      sector: cleanText(doc.sektor || doc.kategori?.nama),
      location: cleanText(doc.lokasi_potensi),
      description: cleanText(doc.deskripsi),
      url: safeInvestUrl(doc.url_detail),
    }));

    if (items.length === 0) {
      throw new Error("Tidak ada dokumen investasi valid");
    }

    return {
      totalDocuments: Number(statsRes?.data?.total_dokumen) || validDocs.length,
      totalCategories: Number(statsRes?.data?.total_kategori) || 0,
      items,
    };
  },
  {
    maxAge: 900,
    staleMaxAge: 86400,
    name: "home-investment",
    getKey: () => "summary-v1",
  }
);

export default defineEventHandler(async (event): Promise<HomeInvestmentSummary> => {
  try {
    return await fetchHomeInvestment();
  } catch {
    setResponseHeader(event, "Cache-Control", "no-store");
    return { totalDocuments: 0, totalCategories: 0, items: [] };
  }
});
