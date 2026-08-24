/** Formaterar 1495 till "1 495 kr". */
export function formatPrice(price: number): string {
  return `${new Intl.NumberFormat("sv-SE").format(price)} kr`;
}

/** Formaterar 90 till "1 tim 30 min" och 45 till "45 min". */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  return rest === 0 ? `${hours} tim` : `${hours} tim ${rest} min`;
}

/** Gör "Klippning dam" till "klippning-dam" för länkar och id-attribut. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[åä]/g, "a")
    .replace(/ö/g, "o")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
