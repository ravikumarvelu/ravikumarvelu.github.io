import portfolio from "../data/portfolio.json";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderDocumentMetadata() {
  const { metadata } = portfolio;
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  const canonicalUrl = escapeHtml(metadata.canonicalUrl);

  return [
    '<link rel="preconnect" href="https://fonts.googleapis.com" />',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
    '<link rel="preconnect" href="https://images.unsplash.com" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1" />',
    `<meta name="theme-color" content="${escapeHtml(metadata.themeColor)}" />`,
    `<meta name="description" content="${description}" />`,
    `<title>${title}</title>`,
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:type" content="${escapeHtml(metadata.openGraph.type)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${escapeHtml(metadata.openGraph.description)}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta name="twitter:card" content="${escapeHtml(metadata.twitter.card)}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.twitter.description)}" />`,
  ].join("\n    ");
}
