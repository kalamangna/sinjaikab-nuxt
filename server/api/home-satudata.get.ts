export interface HomeSatuDataSummary {
  datasetCount: number;
  themeCount: number;
  themes: Array<{ name: string; count: number }>;
}

interface DcatDataset {
  theme?: unknown;
}

interface DcatCatalog {
  dataset?: DcatDataset[];
}

const fetchSatuDataSummary = defineCachedFunction(
  async (): Promise<HomeSatuDataSummary> => {
    const catalog = await $fetch<DcatCatalog>(
      "https://satudata.sinjaikab.go.id/api/dataset",
      {
        timeout: 8000,
        headers: {
          Accept: "application/json, text/plain, */*",
          Referer: "https://sinjaikab.go.id/",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36 SinjaikabPortal/1.0",
        },
      }
    );

    const rows = Array.isArray(catalog?.dataset) ? catalog.dataset : [];
    if (rows.length === 0) {
      throw new Error("Katalog Satu Data kosong");
    }

    const themeCounts = new Map<string, number>();

    for (const row of rows) {
      if (!Array.isArray(row?.theme)) continue;
      for (const rawTheme of row.theme) {
        if (typeof rawTheme !== "string") continue;
        const name = rawTheme.trim();
        if (!name) continue;
        themeCounts.set(name, (themeCounts.get(name) ?? 0) + 1);
      }
    }

    const themes = Array.from(themeCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, count]) => ({ name, count }));

    return {
      datasetCount: rows.length,
      themeCount: themeCounts.size,
      themes,
    };
  },
  {
    maxAge: 3600,
    staleMaxAge: 86400,
    name: "home-satudata",
    getKey: () => "summary",
  }
);

export default defineEventHandler(async (event): Promise<HomeSatuDataSummary> => {
  try {
    return await fetchSatuDataSummary();
  } catch {
    setResponseHeader(event, "Cache-Control", "no-store");
    return { datasetCount: 0, themeCount: 0, themes: [] };
  }
});
