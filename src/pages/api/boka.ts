import type { APIRoute } from "astro";
import { siteConfig } from "../../config/site.config";
import { allaTjanster } from "../../lib/tjanster";
import {
  bokningsreferens,
  langtDatum,
  ledigaTider,
  nyckelTillDatum,
} from "../../lib/boka";

/* Rutten körs på servern vid varje anrop. Resten av sajten är statisk. */
export const prerender = false;

/* ---------------------------------------------------------------------------
 *  Miljövariabler
 *
 *  Sätts under Settings → Environment Variables i Vercel. Saknas de hoppas
 *  SMS:et över – bokningen fungerar ändå, kunden får sin bekräftelse på
 *  skärmen, och salongen ser den inte förrän någon tittar. Se README.
 * ------------------------------------------------------------------------- */
function miljo(namn: string): string {
  return (process.env[namn] ?? import.meta.env[namn] ?? "").toString().trim();
}

const svar = (kropp: unknown, status = 200) =>
  new Response(JSON.stringify(kropp), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });

/* Enkel spärr mot upprepade anrop från samma avsändare. Serverlösa
   instanser lever kort, så den fångar inte allt – men den räcker för att
   ingen ska kunna hålla knappen nere. */
const senaste = new Map<string, number[]>();
const FONSTER_MS = 10 * 60 * 1000;
const MAX_PER_FONSTER = 5;

function forSnabbt(nyckel: string): boolean {
  const nu = Date.now();
  const tider = (senaste.get(nyckel) ?? []).filter((t) => nu - t < FONSTER_MS);
  tider.push(nu);
  senaste.set(nyckel, tider);
  return tider.length > MAX_PER_FONSTER;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let kropp: Record<string, unknown>;
  try {
    kropp = await request.json();
  } catch {
    return svar({ fel: "Kunde inte läsa bokningen." }, 400);
  }

  /* Det dolda fältet fylls bara i av robotar. Vi svarar som vanligt, men
     skickar inget SMS. */
  if (typeof kropp.webbplats === "string" && kropp.webbplats.length > 0) {
    return svar({ referens: bokningsreferens(), sms: "hoppades över" });
  }

  const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const namn = text(kropp.namn).slice(0, 80);
  const telefon = text(kropp.telefon).slice(0, 40);
  const meddelande = text(kropp.meddelande).slice(0, 400);
  const datum = text(kropp.datum);
  const tid = text(kropp.tid);
  const tjanstId = text(kropp.tjanst);

  if (namn.length < 2) return svar({ fel: "Fyll i ditt namn." }, 400);
  if ((telefon.match(/\d/g) ?? []).length < 6) {
    return svar({ fel: "Fyll i ett telefonnummer vi kan nå dig på." }, 400);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datum) || !/^\d{2}:\d{2}$/.test(tid)) {
    return svar({ fel: "Välj en dag och en tid." }, 400);
  }

  const tjanst = allaTjanster().find((t) => t.id === tjanstId);
  if (!tjanst) return svar({ fel: "Välj en tjänst." }, 400);

  /* Tiden kontrolleras en gång till på servern. Utan det skulle ett anrop
     utanför öppettid gå igenom, eftersom kontrollen annars bara finns i
     besökarens webbläsare. */
  const giltiga = ledigaTider({
    datum: nyckelTillDatum(datum),
    schema: siteConfig.openingHours,
    langd: tjanst.duration,
    intervall: siteConfig.booking.slotIntervalMinutes,
    minFramforhallning: siteConfig.booking.minLeadTimeHours,
    nu: new Date(),
  });

  if (!giltiga.includes(tid)) {
    return svar({ fel: "Den tiden går inte att boka. Välj en annan tid." }, 409);
  }

  if (forSnabbt(clientAddress ?? "okand")) {
    return svar({ fel: "För många bokningar just nu. Ring oss i stället." }, 429);
  }

  const referens = bokningsreferens();

  /* --------------------------------------------------------------- SMS */

  const anvandare = miljo("ELKS_API_ANVANDARE");
  const losenord = miljo("ELKS_API_LOSENORD");
  const avsandare = miljo("ELKS_AVSANDARE");
  const till = miljo("ELKS_TILL");

  if (!anvandare || !losenord || !avsandare || !till) {
    return svar({ referens, sms: "hoppades över" });
  }

  const rader = [
    `Ny bokning ${referens}`,
    `${tjanst.name} – ${langtDatum(nyckelTillDatum(datum))} kl. ${tid}`,
    `${namn}, ${telefon}`,
    meddelande ? `"${meddelande}"` : "",
  ].filter(Boolean);

  try {
    const elks = await fetch("https://api.46elks.com/a1/sms", {
      method: "POST",
      headers: {
        authorization: `Basic ${Buffer.from(`${anvandare}:${losenord}`).toString("base64")}`,
        "content-type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        from: avsandare,
        to: till,
        message: rader.join("\n"),
      }),
    });

    if (!elks.ok) {
      /* Bokningen är gjord även om SMS:et fastnade. Felet loggas i Vercel,
         men besökaren ska inte mötas av det. */
      console.error("46elks svarade", elks.status, await elks.text());
      return svar({ referens, sms: "misslyckades" });
    }

    return svar({ referens, sms: "skickat" });
  } catch (orsak) {
    console.error("46elks gick inte att nå", orsak);
    return svar({ referens, sms: "misslyckades" });
  }
};
