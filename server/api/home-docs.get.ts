import fallbackDocuments from "../data/fallback-documents.json";

export default defineEventHandler(() => {
  const docs = Array.isArray(fallbackDocuments) ? fallbackDocuments : [];

  return {
    count: docs.length,
    items: docs.slice(0, 4).map((item) => ({
      id: item.id,
      slug: item.slug,
      judul: item.judul,
      kategori: item.kategori || "",
      date: item.updated_at || "",
    })),
  };
});
