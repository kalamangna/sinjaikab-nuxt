export interface HomeNewsItem {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  image: string;
}

const ALLOWED_HOST_SUFFIX = ".sinjaikab.go.id";
const ALLOWED_EXACT_HOST = "humas.sinjaikab.go.id";

const decodeEntities = (input: string): string => {
  const named: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    ndash: "–",
    mdash: "—",
    nbsp: " ",
    hellip: "…",
    lsquo: "‘",
    rsquo: "’",
    ldquo: "“",
    rdquo: "”",
  };
  let out = input;
  // Dua putaran karena feed Humas kadang melakukan double-encoding (contoh: &amp;ndash;)
  for (let i = 0; i < 2; i++) {
    out = out
      .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
        const code = Number.parseInt(hex, 16);
        return Number.isFinite(code) ? String.fromCodePoint(code) : "";
      })
      .replace(/&#(\d+);/g, (_, dec) => {
        const code = Number.parseInt(dec, 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : "";
      })
      .replace(/&([a-zA-Z]+);/g, (full, name) => named[name.toLowerCase()] ?? full);
  }
  return out;
};

const cleanText = (raw: string): string => {
  const withoutCdata = raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
  const decoded = decodeEntities(withoutCdata);
  return decoded.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
};

const safeSinjaiUrl = (raw: string): string => {
  const candidate = decodeEntities(raw.trim());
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

const extractTag = (block: string, tag: string): string => {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i");
  const match = block.match(re);
  return match?.[1] ?? "";
};

const extractImage = (block: string): string => {
  const enclosure = block.match(/<enclosure[^>]+url=["']([^"']+)["']/i);
  if (enclosure?.[1]) return safeSinjaiUrl(enclosure[1]);

  const mediaThumb = block.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i);
  if (mediaThumb?.[1]) return safeSinjaiUrl(mediaThumb[1]);

  const mediaContent = block.match(/<media:content[^>]+url=["']([^"']+)["']/i);
  if (mediaContent?.[1]) return safeSinjaiUrl(mediaContent[1]);

  return "";
};

const parseHumasRss = (xml: string, limit = 4): HomeNewsItem[] => {
  const items: HomeNewsItem[] = [];
  const itemMatches = xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi);
  for (const match of itemMatches) {
    if (items.length >= limit) break;
    const block = match[1] ?? "";
    const title = cleanText(extractTag(block, "title"));
    const link = safeSinjaiUrl(extractTag(block, "link"));
    if (!title || !link) continue;

    const rawDate = cleanText(extractTag(block, "pubDate"));
    const parsedDate = rawDate ? new Date(rawDate) : null;
    const pubDate = parsedDate && !Number.isNaN(parsedDate.getTime())
      ? parsedDate.toISOString()
      : "";

    items.push({
      title,
      link,
      description: cleanText(extractTag(block, "description")),
      pubDate,
      image: extractImage(block),
    });
  }
  return items;
};

const fetchHomeNews = defineCachedFunction(
  async () => {
    const xml = await $fetch<string>("https://humas.sinjaikab.go.id/v1/rss", {
      timeout: 6000,
      responseType: "text",
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml",
      },
    });
    if (typeof xml !== "string" || !xml.includes("<item")) {
      throw new Error("Feed RSS Humas kosong");
    }
    const items = parseHumasRss(xml, 4);
    if (items.length === 0) {
      throw new Error("Tidak ada item berita valid");
    }
    return { items };
  },
  {
    maxAge: 900,
    staleMaxAge: 3600,
    name: "home-news",
    getKey: () => "rss",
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
