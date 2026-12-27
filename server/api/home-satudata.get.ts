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

export default defineCachedEventHandler(
  async (): Promise<HomeSatuDataSummary> => {
    try {
      const catalog = await $fetch<DcatCatalog>(
        "https://satudata.sinjaikab.go.id/api/dataset",
        {
          timeout: 8000,
          headers: { Accept: "application/json" },
        }
      );

      const rows = Array.isArray(catalog?.dataset) ? catalog.dataset : [];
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
    } catch {
      return { datasetCount: 0, themeCount: 0, themes: [] };
    }
  },
  {
    maxAge: 3600,
    staleMaxAge: 86400,
    name: "home-satudata",
  }
);
