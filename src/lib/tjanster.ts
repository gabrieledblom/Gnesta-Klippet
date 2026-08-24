import { siteConfig, type Service } from "../config/site.config";
import { slugify } from "./format";

/**
 * Tjänsternas id används i länkarna till bokningen, till exempel
 * /boka/?tjanst=klippning-herr. Det byggs ur namnet, så en tjänst som byter
 * namn får ett nytt id – gamla länkar slutar då fungera, vilket är rimligt
 * eftersom tjänsten inte längre finns.
 */
export function tjanstId(service: Service): string {
  return slugify(service.name);
}

/** Alla tjänster med sitt id, i den ordning de står i konfigurationen. */
export function allaTjanster() {
  return siteConfig.services.map((service) => ({ ...service, id: tjanstId(service) }));
}

/** Tjänsterna grupperade per kategori, i konfigurationens ordning. */
export function tjansterPerKategori() {
  const kategorier: { namn: string; tjanster: ReturnType<typeof allaTjanster> }[] = [];

  for (const tjanst of allaTjanster()) {
    const grupp = kategorier.find((k) => k.namn === tjanst.category);
    if (grupp) grupp.tjanster.push(tjanst);
    else kategorier.push({ namn: tjanst.category, tjanster: [tjanst] });
  }

  return kategorier;
}
