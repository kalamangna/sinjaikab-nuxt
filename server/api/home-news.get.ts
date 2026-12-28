export interface HomeNewsItem {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  image: string;
}

interface HumasPost {
  title?: string;
  url?: string;
  excerpt?: string;
  thumbnail?: string | null;
  published_at?: string | null;
}

interface HumasPostsResponse {
  status?: string;
  data?: HumasPost[];
}

const ALLOWED_HOST_SUFFIX = ".sinjaikab.go.id";
const ALLOWED_EXACT_HOST = "humas.sinjaikab.go.id";
const HUMAS_POSTS_URL = "https://humas.sinjaikab.go.id/v1/api/v1/posts";

const cleanText = (raw?: string | null): string => {
  if (!raw) return "";
  return String(raw).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
};

const safeSinjaiUrl = (raw?: string | null): string => {
  const candidate = String(raw || "").trim();
  if (!candidate) return "";
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:") return "";
    const host = parsed.hostname.toLowerCase();
    if (host === ALLOWED_EXACT_HOST || host.endsWith(ALLOWED_HOST_SUFFIX)) {
      return parsed.toString();
    }
    return "";
  } catch {
    return "";
  }
};

// API Humas mengirim published_at tanpa offset zona waktu ("YYYY-MM-DD HH:mm:ss" dalam WITA)
const parseWitaDate = (raw?: string | null): string => {
  const value = String(raw || "").trim();
  if (!value) return "";
  const normalized = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(value)
    ? `${value.replace(" ", "T")}+08:00`
    : value;
  const parsed = new Date(normalized);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString();
};

const fetchHomeNews = defineCachedFunction(
  async () => {
    const response = await $fetch<HumasPostsResponse>(HUMAS_POSTS_URL, {
      query: { per_page: 4 },
      timeout: 6000,
      headers: {
        Accept: "application/json",
      },
    });
    if (response?.status !== "success" || !Array.isArray(response.data)) {
      throw new Error("Respons API Humas tidak valid");
    }

    const items: HomeNewsItem[] = [];
    for (const post of response.data) {
      if (items.length >= 4) break;
      const title = cleanText(post.title);
      const link = safeSinjaiUrl(post.url);
      if (!title || !link) continue;

      items.push({
        title,
        link,
        description: cleanText(post.excerpt),
        pubDate: parseWitaDate(post.published_at),
        image: safeSinjaiUrl(post.thumbnail),
      });
    }

    if (items.length === 0) {
      throw new Error("Tidak ada item berita valid");
    }
    return { items };
  },
  {
    maxAge: 900,
    staleMaxAge: 3600,
    name: "home-news",
    getKey: () => "json-v1",
  }
);

export default defineEventHandler(async (event) => {
  try {
    return await fetchHomeNews();
  } catch {
    setResponseHeader(event, "Cache-Control", "no-store");
    return { items: [] as HomeNewsItem[] };
  }
});
