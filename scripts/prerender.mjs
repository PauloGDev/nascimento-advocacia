// Pré-renderiza a Landing Page em dist/index.html e gera os metadados de SEO,
// o JSON-LD, robots.txt e sitemap.xml a partir de landing.data.json e VITE_SITE_URL.
import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
const ssrDir = resolve(root, "dist-ssr");
const data = JSON.parse(await readFile(resolve(root, "landing.data.json"), "utf8"));
const env = loadEnv("production", root, "");

const rawUrl = (process.env.SITE_URL || env.VITE_SITE_URL || "").trim().replace(/\/+$/, "");
const invalidUrl = rawUrl && (!/^https:\/\/[^/]+\.[a-z]{2,}/i.test(rawUrl) || /localhost|127\.0\.0\.1/i.test(rawUrl));
if (invalidUrl) throw new Error(`VITE_SITE_URL inválida: ${rawUrl}. Use o domínio público com https://`);
const siteUrl = rawUrl || null;
const pageUrl = siteUrl ? `${siteUrl}/` : null;
const abs = (path) => (siteUrl ? `${siteUrl}${path}` : null);

const esc = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const meta = (attr, key, content) => (content ? `<meta ${attr}="${key}" content="${esc(content)}" />` : "");

const { seo, professional, faq, services, contact } = data;
const whatsapp = String(contact.whatsapp || "").replace(/\D/g, "");
const ogImage = abs(seo.ogImage);
const id = (fragment) => `${pageUrl || ""}#${fragment}`;

const lawyers = professional.lawyers.map((lawyer, index) => ({
  "@type": "Person",
  "@id": id(`advogado-${index + 1}`),
  name: lawyer.name,
  jobTitle: lawyer.role,
  ...(lawyer.oab ? { identifier: { "@type": "PropertyValue", propertyID: "OAB", value: lawyer.oab } } : {}),
  knowsAbout: ["Direito de Família", "Divórcio"],
  worksFor: { "@id": id("escritorio") },
}));

const graph = [
  { "@type": "WebSite", "@id": id("website"), ...(pageUrl ? { url: pageUrl } : {}), name: data.project.displayName, inLanguage: "pt-BR", publisher: { "@id": id("escritorio") } },
  { "@type": "WebPage", "@id": id("webpage"), ...(pageUrl ? { url: pageUrl } : {}), name: seo.title, description: seo.description, inLanguage: "pt-BR", isPartOf: { "@id": id("website") }, about: { "@id": id("escritorio") }, ...(ogImage ? { primaryImageOfPage: ogImage } : {}) },
  {
    "@type": "LegalService",
    "@id": id("escritorio"),
    name: professional.officeName,
    alternateName: data.project.displayName,
    description: seo.description,
    ...(pageUrl ? { url: pageUrl, logo: abs("/icon-512.png"), image: ogImage } : {}),
    ...(whatsapp ? { telephone: `+${whatsapp}` } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    foundingDate: professional.since,
    knowsAbout: ["Direito de Família", ...services.items.map((item) => item.title)],
    employee: lawyers.map((lawyer) => ({ "@id": lawyer["@id"] })),
  },
  ...lawyers,
  {
    "@type": "FAQPage",
    "@id": id("duvidas"),
    mainEntity: faq.items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
  },
];
const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");

const head = [
  `<title>${esc(seo.title)}</title>`,
  meta("name", "description", seo.description),
  siteUrl
    ? meta("name", "robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1") + meta("name", "googlebot", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1")
    : meta("name", "robots", "noindex, nofollow"),
  pageUrl ? `<link rel="canonical" href="${pageUrl}" />` : "",
  meta("property", "og:type", "website"),
  meta("property", "og:locale", "pt_BR"),
  meta("property", "og:site_name", data.project.displayName),
  meta("property", "og:title", seo.title),
  meta("property", "og:description", seo.description),
  meta("property", "og:url", pageUrl),
  meta("property", "og:image", ogImage),
  ogImage ? meta("property", "og:image:type", "image/jpeg") + meta("property", "og:image:width", "1200") + meta("property", "og:image:height", "630") + meta("property", "og:image:alt", seo.ogImageAlt) : "",
  meta("name", "twitter:card", "summary_large_image"),
  meta("name", "twitter:title", seo.title),
  meta("name", "twitter:description", seo.description),
  meta("name", "twitter:image", ogImage),
  ogImage ? meta("name", "twitter:image:alt", seo.ogImageAlt) : "",
  `<script type="application/ld+json">${jsonLd}</script>`,
].filter(Boolean).join("\n    ");

const template = await readFile(resolve(dist, "index.html"), "utf8");
const { render } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);
const appHtml = render();

if (!template.includes("<!--app-html-->") || !/<!--seo:start-->[\s\S]*<!--seo:end-->/.test(template)) {
  throw new Error("Marcadores <!--app-html--> ou <!--seo:start/end--> ausentes em index.html");
}
const html = template
  .replace(/<!--seo:start-->[\s\S]*<!--seo:end-->/, head)
  .replace("<!--app-html-->", appHtml);
await writeFile(resolve(dist, "index.html"), html);

const robots = siteUrl
  ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
  : "# Domínio oficial ainda não configurado (VITE_SITE_URL). Indexação bloqueada até a publicação definitiva.\nUser-agent: *\nDisallow: /\n";
await writeFile(resolve(dist, "robots.txt"), robots);

if (pageUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${pageUrl}</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n</urlset>\n`;
  await writeFile(resolve(dist, "sitemap.xml"), sitemap);
} else {
  await rm(resolve(dist, "sitemap.xml"), { force: true });
}

await rm(ssrDir, { recursive: true, force: true });

console.log(siteUrl
  ? `Pré-renderização concluída para ${pageUrl}`
  : "Pré-renderização concluída SEM domínio: noindex aplicado, sem canonical e sem sitemap. Defina VITE_SITE_URL antes de publicar.");
