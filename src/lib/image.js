// Redimensiona imagens do CDN do Sanity (ex.: imageUrl(url, 800)). Caminhos locais passam direto.
export function imageUrl(url, width) {
  if (!url || !url.includes("cdn.sanity.io") || !width) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}w=${width}&auto=format&fit=max`;
}
