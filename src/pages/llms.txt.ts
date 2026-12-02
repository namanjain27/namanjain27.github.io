// Serves /llms.txt (https://llmstxt.org): a short Markdown map of the site for
// AI tools. Built from src/data/site.ts at build time so it matches the page.
import type { APIRoute } from "astro";
import { profile, links, projects, experience, campus, employer, almaMater, faqs, lastUpdated, type Item } from "../data/site";

// Relative links (e.g. PDFs in /public) must be absolute for tools reading the file on its own.
const absolute = (href: string, site: URL) => new URL(href, site).href;

const itemLine = (item: Item, site: URL) => {
  const title = item.href ? `[${item.title}](${absolute(item.href, site)})` : item.title;
  return `- ${title} (${item.meta})${item.description ? `: ${item.description}` : ""}`;
};

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site!;
  const profiles = links
    .filter((l) => l.href.startsWith("http"))
    .map((l) => `- [${l.label}](${l.href})`);

  const body = [
    `# ${profile.name}`,
    "",
    `> ${profile.description}`,
    "",
    `${profile.name} works as a ${profile.jobTitle} at ${employer.name} (${employer.url}) in ${profile.location}. ` +
      `Graduated from ${almaMater.name} (${almaMater.alternateName}) in 2024; co-founded MatSoc and coordinated the GameDev Club there.`,
    "",
    "## Site",
    `- [Portfolio home](${siteUrl.href}): bio, projects, work experience and IIT Kanpur roles`,
    `- [FAQ](${new URL("/faq/", siteUrl).href}): quick answers about ${profile.name}`,
    "",
    "## Profiles",
    ...profiles,
    `- Email: ${profile.email}`,
    "",
    "## Projects",
    ...projects.map((p) => itemLine(p, siteUrl)),
    "",
    "## Work experience",
    ...experience.map((e) => itemLine(e, siteUrl)),
    "",
    "## At IIT Kanpur",
    ...campus.map((c) => itemLine(c, siteUrl)),
    "",
    "## FAQ",
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
    `Last updated: ${lastUpdated.toISOString().slice(0, 10)}`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
