export interface HomeGprItem {
  title: string;
  link: string;
  pubDate: string;
  isHoaxCheck: boolean;
}

const GPR_XML_URL = "https://widget.komdigi.go.id/data/covid-19/gpr.xml";
const ALLOWED_EXACT_HOST = "komdigi.go.id";
const ALLOWED_HOST_SUFFIX = ".komdigi.go.id";

const decodeXmlEntities = (value: string): string =>
  value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const extractTag = (block: string, tagName: string): string => {
  const match = block.match(new RegExp(`<${tagName}>([\\s\\S]*?)</${tagName}>`, "i"));
  return match?.[1] ? match[1].trim() : "";
};

const cleanText = (raw: string): string => {
  if (!raw) return "";
  return decodeXmlEntities(raw)
    .replace(/<[^>]*>/g, " ")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .trim();
};

const safeKomdigiUrl = (raw: string): string => {
  const candidate = cleanText(raw);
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

const parseRfcDate = (raw: string): string => {
  const value = cleanText(raw);
  if (!value) return "";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString();
};

const fetchHomeGpr = defineCachedFunction(
  async () => {
    const xml = await $fetch<string>(GPR_XML_URL, {
      timeout: 6000,
      responseType: "text",
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml, */*",
      },
    });

    if (typeof xml !== "string" || !xml.includes("<item>")) {
      throw new Error("Respons XML GPR Kemkomdigi tidak valid");
    }

    const items: HomeGprItem[] = [];
    const blocks = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];

    for (const block of blocks) {
      if (items.length >= 4) break;
      const title = cleanText(extractTag(block, "title"));
      const link = safeKomdigiUrl(extractTag(block, "link"));
      if (!title || !link) continue;

      const isHoaxCheck = /^\[HOAKS\]/i.test(title);
      items.push({
        title: isHoaxCheck ? title.replace(/^\[HOAKS\]\s*/i, "") : title,
        link,
        pubDate: parseRfcDate(extractTag(block, "dateOrigin")),
        isHoaxCheck,
      });
    }

    if (items.length === 0) {
      throw new Error("Tidak ada item GPR Kemkomdigi yang valid");
    }

    return { items };
  },
  {
    maxAge: 900,
    staleMaxAge: 3600,
    name: "home-gpr",
    getKey: () => "xml-v1",
  }
);

export default defineEventHandler(async (event) => {
  try {
    return await fetchHomeGpr();
  } catch {
    setResponseHeader(event, "Cache-Control", "no-store");
    return { items: [] as HomeGprItem[] };
  }
});
