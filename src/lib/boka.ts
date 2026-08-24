/* =============================================================================
 *  Uträkningen bakom bokningen
 * =============================================================================
 *  Sajten har ingen databas. Lediga tider räknas fram ur salongens öppettider
 *  och tjänstens längd – inget annat. Det betyder att en tid som visas är en
 *  tid salongen har öppet, inte nödvändigtvis en tid som är obokad.
 *
 *  Funktionerna nedan tar emot allt de behöver som argument och läser inget
 *  själva. Därför fungerar de likadant när sidan byggs och när den körs i
 *  besökarens webbläsare.
 * ========================================================================== */

export type Veckodagsnyckel =
  | "mandag"
  | "tisdag"
  | "onsdag"
  | "torsdag"
  | "fredag"
  | "lordag"
  | "sondag";

export interface Dagsoppettid {
  open: string | null;
  close: string | null;
}

export type Veckoschema = Record<Veckodagsnyckel, Dagsoppettid>;

/* Söndag är dag 0 i webbläsaren, så listan börjar där. */
const VECKODAGAR: Veckodagsnyckel[] = [
  "sondag",
  "mandag",
  "tisdag",
  "onsdag",
  "torsdag",
  "fredag",
  "lordag",
];

const DAGSNAMN: Record<Veckodagsnyckel, string> = {
  mandag: "måndag",
  tisdag: "tisdag",
  onsdag: "onsdag",
  torsdag: "torsdag",
  fredag: "fredag",
  lordag: "lördag",
  sondag: "söndag",
};

/** Gör ett datum till "2026-08-24". Använder lokal tid, inte UTC. */
export function datumnyckel(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Gör "2026-08-24" till ett datum vid midnatt lokal tid. */
export function nyckelTillDatum(nyckel: string): Date {
  const [år, månad, dag] = nyckel.split("-").map(Number);
  return new Date(år, (månad ?? 1) - 1, dag ?? 1);
}

export function veckodagsnyckel(d: Date): Veckodagsnyckel {
  return VECKODAGAR[d.getDay()];
}

export function dagsnamn(nyckel: Veckodagsnyckel): string {
  return DAGSNAMN[nyckel];
}

/** Gör "09:30" till 570 minuter efter midnatt. */
export function minuter(tid: string): number {
  const [t, m] = tid.split(":").map(Number);
  return (t ?? 0) * 60 + (m ?? 0);
}

/** Gör 570 till "09:30". */
export function klockslag(min: number): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(Math.floor(min / 60))}:${p(min % 60)}`;
}

export function harOppet(datum: Date, schema: Veckoschema): boolean {
  const dag = schema[veckodagsnyckel(datum)];
  return Boolean(dag?.open && dag?.close);
}

interface TidsArgument {
  /** Dagen tiderna ska räknas fram för. */
  datum: Date;
  schema: Veckoschema;
  /** Tjänstens längd i minuter. */
  langd: number;
  /** Tidsrutnätet i minuter, till exempel 30. */
  intervall: number;
  /** Kortaste framförhållning i timmar. */
  minFramforhallning: number;
  /** Tidpunkten "nu". Skickas in så att funktionen går att testa. */
  nu: Date;
}

/**
 * Alla tider salongen kan ta emot bokningen på den angivna dagen.
 *
 * En tid kommer med när den ligger inom öppettiden, när behandlingen hinner
 * bli klar innan stängning, och när den ligger tillräckligt långt fram i
 * tiden. Stängda dagar ger en tom lista, så söndagar försvinner av sig
 * själva – utan att söndag nämns någonstans i koden.
 */
export function ledigaTider({
  datum,
  schema,
  langd,
  intervall,
  minFramforhallning,
  nu,
}: TidsArgument): string[] {
  const dag = schema[veckodagsnyckel(datum)];
  if (!dag?.open || !dag?.close) return [];

  const oppnar = minuter(dag.open);
  const stanger = minuter(dag.close);

  /* Tidigaste tillåtna tidpunkt. Dagar före den försvinner helt, dagar efter
     den är helt öppna, och på själva gränsdagen gallras timmarna som redan
     passerat bort. Datumnycklarna kan jämföras rakt av eftersom de är
     skrivna år–månad–dag. */
  const tidigast = new Date(nu.getTime() + minFramforhallning * 60 * 60 * 1000);
  const dagNyckel = datumnyckel(datum);
  const gransNyckel = datumnyckel(tidigast);

  let grans: number;
  if (dagNyckel < gransNyckel) grans = Infinity;
  else if (dagNyckel > gransNyckel) grans = -1;
  else grans = tidigast.getHours() * 60 + tidigast.getMinutes();

  const tider: string[] = [];
  for (let t = oppnar; t + langd <= stanger; t += intervall) {
    if (t < grans) continue;
    tider.push(klockslag(t));
  }

  return tider;
}

/**
 * De närmaste dagarna som går att boka, från och med "från".
 * Stängda dagar och dagar utan kvarvarande tider utelämnas.
 */
export function bokningsbaraDagar({
  fran,
  antal,
  schema,
  langd,
  intervall,
  minFramforhallning,
  nu,
}: Omit<TidsArgument, "datum"> & { fran: Date; antal: number }): string[] {
  const dagar: string[] = [];

  for (let i = 0; i < antal; i++) {
    const datum = new Date(fran);
    datum.setDate(fran.getDate() + i);
    if (ledigaTider({ datum, schema, langd, intervall, minFramforhallning, nu }).length > 0) {
      dagar.push(datumnyckel(datum));
    }
  }

  return dagar;
}

/** "torsdag 27 augusti" – används i sammanfattningen och i bekräftelsen. */
export function langtDatum(datum: Date): string {
  return datum.toLocaleDateString("sv-SE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

/**
 * Bokningsreferens av typen "GK-4F2A". Den är till för att kunden ska ha
 * något att hänvisa till i telefon, inte för att vara unik i en databas –
 * någon sådan finns inte.
 */
export function bokningsreferens(): string {
  const tecken = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ut = "";
  for (let i = 0; i < 4; i++) {
    ut += tecken[Math.floor(Math.random() * tecken.length)];
  }
  return `GK-${ut}`;
}
