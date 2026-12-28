// Arsip WordPress lama /v4 telah dihapus; balas 410 agar Google menghapus URL lebih cepat dan widget tidak termuat
export default defineEventHandler((event) => {
  const path = event.path.split("?")[0].toLowerCase();
  if (path === "/v4" || path.startsWith("/v4/")) {
    setResponseStatus(event, 410, "Gone");
    setResponseHeader(event, "X-Robots-Tag", "noindex, nofollow");
    setResponseHeader(event, "Content-Type", "text/plain; charset=utf-8");
    setResponseHeader(event, "Cache-Control", "public, max-age=86400");
    return "410 Gone";
  }
});
