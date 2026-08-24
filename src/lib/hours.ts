import { siteConfig, type Weekday } from "../config/site.config";

/** Veckodagarna i visningsordning, med svenska namn och namn för sökmotorer. */
export const weekdays: ReadonlyArray<{
  key: Weekday;
  label: string;
  short: string;
  schema: string;
}> = [
  { key: "mandag", label: "Måndag", short: "Mån", schema: "Monday" },
  { key: "tisdag", label: "Tisdag", short: "Tis", schema: "Tuesday" },
  { key: "onsdag", label: "Onsdag", short: "Ons", schema: "Wednesday" },
  { key: "torsdag", label: "Torsdag", short: "Tors", schema: "Thursday" },
  { key: "fredag", label: "Fredag", short: "Fre", schema: "Friday" },
  { key: "lordag", label: "Lördag", short: "Lör", schema: "Saturday" },
  { key: "sondag", label: "Söndag", short: "Sön", schema: "Sunday" },
];

/** Returnerar "10:00–19:00" eller "Stängt". */
export function formatHours(day: Weekday): string {
  const hours = siteConfig.openingHours[day];
  if (!hours.open || !hours.close) return "Stängt";
  return `${hours.open}–${hours.close}`;
}

export function isClosed(day: Weekday): boolean {
  const hours = siteConfig.openingHours[day];
  return !hours.open || !hours.close;
}

/** Öppettiderna i det format schema.org förväntar sig. */
export function openingHoursSchema() {
  return weekdays
    .filter((day) => !isClosed(day.key))
    .map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${day.schema}`,
      opens: siteConfig.openingHours[day.key].open,
      closes: siteConfig.openingHours[day.key].close,
    }));
}
