/**
 * Sajtens huvudmeny. Sidorna är desamma för alla kunder, så den här listan
 * behöver normalt inte ändras. Bokningsknappen ligger separat i sidhuvudet
 * och styrs av booking.ctaLabel i konfigurationsfilen.
 */
export const navigation = [
  { href: "/", label: "Hem" },
  { href: "/tjanster/", label: "Tjänster och priser" },
  { href: "/om-oss/", label: "Om oss" },
  { href: "/galleri/", label: "Galleri" },
  { href: "/kontakt/", label: "Kontakt" },
] as const;

/** Avgör vilken menypost som ska markeras som aktiv. */
export function isActive(href: string, pathname: string): boolean {
  const clean = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return href === "/" ? clean === "/" : clean.startsWith(href);
}
