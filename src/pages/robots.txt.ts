import type { APIRoute } from "astro";
import { siteConfig } from "../config/site.config";

/**
 * robots.txt skapas vid bygget så att adressen till sitemap alltid stämmer
 * med url i konfigurationsfilen.
 */
export const GET: APIRoute = () => {
  const base = siteConfig.url.replace(/\/$/, "");

  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${base}/sitemap-index.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
