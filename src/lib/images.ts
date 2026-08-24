import type { ImageMetadata } from "astro";

/**
 * Kopplar ihop bildsökvägarna i konfigurationsfilen med de faktiska
 * bildfilerna, så att Astro kan optimera dem.
 *
 * Alla bilder i src/assets/images/ läses in automatiskt. Du behöver alltså
 * bara lägga filen i mappen och skriva sökvägen i site.config.ts.
 */
const images = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/images/**/*.{jpeg,jpg,png,webp,avif}",
  { eager: true },
);

export function resolveImage(path: string): ImageMetadata {
  const key = path.startsWith("/") ? path : `/${path}`;
  const found = images[key];

  if (!found) {
    const available = Object.keys(images)
      .map((p) => p.replace(/^\//, ""))
      .join("\n  ");
    throw new Error(
      `Bilden "${path}" som anges i src/config/site.config.ts finns inte.\n` +
        `Kontrollera stavningen, eller lägg filen i src/assets/images/.\n` +
        `Bilder som finns just nu:\n  ${available}`,
    );
  }

  return found.default;
}
