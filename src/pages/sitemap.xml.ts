// Serves /sitemap.xml so crawlers find every page, not only ones linked from
// the homepage. Listed in /robots.txt.
import type { APIRoute } from "astro";
import { lastUpdated } from "../data/site";

// Pages worth indexing. Add new routes here when the site grows.
const paths = ["/", "/faq/", "/egg-jump/", "/llms.txt"];

export const GET: APIRoute = ({ site }) => {
  const lastmod = lastUpdated.toISOString().slice(0, 10);
  const urls = paths
    .map((p) => `  <url>\n    <loc>${new URL(p, site).href}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
