# Platshållare – uppgifter som behöver bekräftas

Allt i den här listan är gissningar eller platshållare. Ingenting av det är
verifierat med salongen. Varje rad har en HTML-kommentar
`<!-- PLATSHÅLLARE: bekräfta med kund -->` på plats i koden, så att den går
att hitta genom att söka på ordet PLATSHÅLLARE i projektet.

Radnumren stämmer med koden som den ser ut vid leverans. Ändrar du i en fil
flyttar de sig – sök på PLATSHÅLLARE i stället.

---

## 1. Priser och behandlingstider

**Det här är den viktigaste punkten på listan.** Ingen prisuppgift på sajten
är bekräftad. Samtliga tio priser och tider är påhittade och ligger på nivåer
som verkar rimliga för en salong i Gnesta med prisnivån `$$`, som är den enda
prisuppgift som finns publikt (från Facebook-sidan).

| Vad | Var |
| --- | --- |
| Alla tio priser och tider | `src/config/site.config.ts`, rad 231 och rad 240–325 |
| Prislistan på tjänstesidan | `src/components/PriceList.astro`, rad 12 |
| De fyra korten på startsidan | `src/components/ServicesPreview.astro`, rad 29 |
| Tjänstevalet i bokningen | `src/pages/boka.astro`, rad 115 |

Att bekräfta: pris i kronor och tidsåtgång i minuter för varje rad.

Priserna som ligger inne nu:

| Tjänst | Pris | Tid |
| --- | --- | --- |
| Klippning herr | 450 kr | 45 min |
| Klippning dam | 650 kr | 60 min |
| Klippning barn | 300 kr | 30 min |
| Putsning | 300 kr | 30 min |
| Slingor | 1 200 kr | 2 tim |
| Färgning helt hår | 1 100 kr | 2 tim |
| Färgning ansättning | 850 kr | 1 tim 30 min |
| Toning | 700 kr | 1 tim |
| Skäggtrimning | 300 kr | 30 min |
| Klippning och skägg | 650 kr | 1 tim |

---

## 2. Vilka tjänster salongen faktiskt erbjuder

**Var:** `src/config/site.config.ts`, rad 231

Att salongen arbetar med klippning, färg, slingor och skägg är bekräftat.
Uppdelningen i tio enskilda tjänster är däremot vår egen.

Att bekräfta:

- Stämmer indelningen i kategorierna Klippning, Färg och Skägg?
- Finns det tjänster som saknas – permanent, hårvård, bröllopsuppsättning,
  barnklippning med annan åldersgräns, något annat?
- Finns det tjänster på listan som salongen inte utför?
- Finns det något de vill lyfta fram som de fyra utvalda på startsidan?
  Just nu är det Klippning herr, Klippning dam, Slingor och Skäggtrimning.

---

## 3. Personal

**Var:** ingenstans i koden – och det är avsiktligt.

Bara förnamnet **Isak** är bekräftat, och det kommer från en Google-recension.
Recensionerna nämner "personal" i plural, men vi vet inte hur många som
arbetar där eller vad de heter.

Sajten har därför **ingen personalsida och inga porträtt**. Sidan Om oss
handlar om hur salongen arbetar i stället för om vilka som arbetar där. Ett
riktigt Google-omdöme där Isak nämns står som citat på sidan.

Att bekräfta: antal anställda, namn, eventuella roller och om de vill ha
porträtt på sajten. Då kan en personalsektion läggas till på Om oss.

---

## 4. E-postadress

**Var:** `src/config/site.config.ts`, rad 167 · `src/pages/kontakt.astro`, rad 70

Ingen e-postadress är känd. Fältet står som `null`, vilket gör att e-post
döljs automatiskt i sidfoten och på kontaktsidan. Sajten ser alltså inte
trasig ut – raden finns bara inte.

Av samma skäl finns **inget kontaktformulär** på sajten. Ett formulär utan
inkorg att skicka till gör mer skada än nytta. Fyll i adressen så kan ett
formulär läggas till.

---

## 5. Organisationsnummer

**Var:** `src/config/site.config.ts`, rad 171

Står som `null` och döljs därför i sidfoten och på kontaktsidan.

---

## 6. Bokningssystem

**Var:** `src/pages/boka.astro` och `src/pages/api/boka.ts`

Vi utgår från att all bokning idag sker via telefon och att salongen inte
använder något externt bokningssystem.

Bokningen på sajten har **ingen databas**. Tiderna som visas är de tider
salongen har öppet och där behandlingen hinner bli klar före stängning –
inte tider som är kontrollerat lediga. Två personer kan alltså boka samma tid.

Att bekräfta:

- Använder de redan Bokadirekt, Boka.se eller liknande? Då bör sajten länka
  dit i stället.
- Om inte: ska bokningen kopplas till en riktig kalender? Se `IDEER.md`.

---

## 7. Domänen gnestaklippet.se

**Var:** `src/config/site.config.ts`, rad 83

**Jag har inte kunnat kontrollera om domänen är ledig.** Miljön den här
sajten byggdes i släpper bara igenom trafik till ett fåtal utvalda adresser,
och når varken Internetstiftelsens whois-tjänst eller någon DNS-uppslagning.
Det gick alltså varken att bekräfta eller avfärda.

Kontrollera manuellt på <https://internetstiftelsen.se/sok-doman/> och skriv
in `gnestaklippet.se`.

Så länge domänen inte är klar står `url` som demoadressen på Vercel. **Byt
den innan lansering** – annars pekar sidkartan, canonical-länkarna och
delningsbilderna fel, och det är precis de sakerna som avgör om Google
hittar rätt.

---

## 8. Kartans exakta position

**Var:** `src/config/site.config.ts`, rad 177

Koordinaterna `59.0475, 17.3089` pekar på Gnesta centrum, inte på porten.
Kartan på sajten söker på adressen och hamnar rätt ändå – men koordinaterna
går också till Google som strukturerad data, och där bör de stämma.

Hämta rätt siffror: högerklicka på platsen i Google Maps och kopiera talen.

---

## 9. Adresserna till Instagram och Facebook

**Var:** `src/config/site.config.ts`, rad 387 · `src/components/Footer.astro`, rad 43

Salongen finns på båda kanalerna – Facebook-sidan heter "Gnesta klippet" och
har 277 följare. De exakta adresserna är däremot gissade utifrån namnet:

- `https://www.instagram.com/gnestaklippet/`
- `https://www.facebook.com/gnestaklippet`

Att bekräfta: öppna båda länkarna och rätta dem. En trasig social länk i
sidfoten är en av få saker en besökare faktiskt märker.

---

## 10. Samtliga bilder

**Var:** `src/config/site.config.ts`, rad 331, 346 och 352 ·
`src/components/GalleryGrid.astro`, rad 8 · `src/pages/index.astro`, rad 87 ·
`src/pages/om-oss.astro`, rad 38

Ingen bild på sajten är ett foto. Alla elva är framställda för det här
projektet: varma, mjuka ytor i salongens färger, gjorda för att hålla tonen
tills riktiga bilder finns. De är avsiktligt suddiga – de ska läsas som
stämning, inte som motiv.

De byts ut genom att lägga nya filer i `src/assets/images/` med samma namn.
Se `README.md` för mått.

| Fil | Föreställer | Mått |
| --- | --- | --- |
| `hero.jpg` | Startsidans stora bild | 1400 × 1750 |
| `salong.jpg` | Lokalen, på Om oss | 1400 × 1050 |
| `galleri-01.jpg` | Ljuset över stolen | 1400 × 1050 |
| `galleri-02.jpg` | Sax och kam på bänken | 1200 × 1500 |
| `galleri-03.jpg` | Närbild på en klippning | 1200 × 1500 |
| `galleri-04.jpg` | Spegel och lampa | 1200 × 1500 |
| `galleri-05.jpg` | Slingor som sköljs ur | 1200 × 1500 |
| `galleri-06.jpg` | Skäggkanter | 1400 × 1050 |
| `galleri-07.jpg` | Kammar och saxar | 1200 × 1500 |
| `galleri-08.jpg` | Salongen från entrén | 1200 × 1500 |
| `public/images/og-gnesta-klippet.jpg` | Bilden vid delning i sociala medier | 1200 × 630 |

Glöm inte alt-texten. Den står bredvid varje bild i konfigurationsfilen och
ska beskriva vad bilden visar.

---

## 11. Logotypen

**Var:** `public/images/logotyp-guld.svg`, `public/images/logotyp-mork.svg`
och `public/favicon.svg`

Salongens logotyp är guldfärgad skrift på svart botten. Jag har inte haft
tillgång till filen, så märket på sajten är ritat för det här projektet: ett
K där den övre diagonalen går ut i en saxklinga och den nedre slutar i saxens
öga. Namnet bredvid är satt i sajtens rubriktypsnitt.

Att göra: be om logotypen som SVG eller PNG med genomskinlig bakgrund, i två
versioner – en för mörk bakgrund och en för ljus. Byt sedan ut filerna ovan.

---

## 12. Texterna

**Var:** `src/config/site.config.ts`, avsnitt 14

All löpande text på sajten är skriven av mig. Den bygger på det som går att
belägga – att de klipper med sax, tar god tid på sig och har ett lugnt
bemötande, vilket alla tre står i Google-recensionerna – men det är inte
salongens egna ord.

Inget påstående om grundningsår, antal år i branschen, utbildningar eller
certifikat finns någonstans på sajten, eftersom ingenting av det är känt.

Att bekräfta: läs igenom och ändra det som inte stämmer. Särskilt:

- Rad 545: "Vi bokar inte in fler tider än vi hinner med."
- Rad 500: "Behöver du ändra din tid – ring oss under öppettid."
- Rad 214: raden om avvikande öppettider vid röda dagar.

---

## Det som **är** bekräftat

För tydlighetens skull – det här är hämtat från salongens Google-listning och
Facebook-sida, och stämmer:

- Namnet Gnesta Klippet
- Adressen Östra Storgatan 2, 646 31 Gnesta
- Telefonnumret 0158-122 70
- Öppettiderna: måndag–fredag 09:30–18:00, lördag 09:00–14:00, söndag stängt
- Prisnivån `$$`
- De tre omdömena, ordagrant från Google, med namn och källa
- Att de arbetar med klippning, färg, slingor och skägg
