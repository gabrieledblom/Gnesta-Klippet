# Gnesta Klippet

Sajten för Gnesta Klippet, Östra Storgatan 2 i Gnesta.

Den här filen är skriven för dig som driver salongen, inte för en utvecklare.
Du behöver inte kunna programmera för att ändra priser, öppettider eller
texter. Läs vidare så visar jag var allt ligger.

---

## Det korta svaret

**Nästan allt du vill ändra ligger i en enda fil:**

```
src/config/site.config.ts
```

Priser, tjänster, öppettider, telefonnummer, texter, färger – allt. Filen är
uppdelad i femton numrerade avsnitt med förklaringar på svenska ovanför varje
rad. Du ändrar det som står mellan citattecknen och sparar.

**Det finns bara en regel du måste hålla:** ändra bara det som står mellan
`"citattecken"` eller efter ett kolon. Rör inte kommatecknen, klamrarna eller
ordet till vänster om kolonet. Gör du det ändå går det inte att spara sajten,
men ingenting går sönder – det går alltid att ångra.

---

## Så gör du en ändring

Du behöver inget program installerat. Allt sker i webbläsaren.

1. Gå till projektet på GitHub.
2. Klicka dig fram till `src` → `config` → `site.config.ts`.
3. Klicka på pennan uppe till höger.
4. Ändra det du vill ändra.
5. Skriv en kort rad om vad du gjorde, till exempel "Höjde priset på
   herrklippning", och klicka på den gröna knappen.

Sajten bygger om sig själv och ändringen syns på riktigt efter ungefär en
minut.

---

## Ändra ett pris

Leta upp avsnitt 8, **TJÄNSTER OCH PRISER** (rad 229). Varje tjänst ser ut så
här:

```ts
{
  category: "Klippning",
  name: "Klippning herr",
  price: 450,
  duration: 45,
  description: "Klippning med sax, tvätt och avslutande finjustering. …",
  featured: true,
},
```

- `price` är priset i kronor. Skriv bara siffror – `450`, inte `450 kr` och
  inte `450:-`. Tusentalsavgränsaren sätter sajten dit själv, så `1200` blir
  `1 200 kr` på sidan.
- `duration` är hur lång tid ni bokar in, i minuter. `45` blir `45 min`,
  `90` blir `1 tim 30 min`.
- `description` är den korta texten under namnet.
- `featured: true` betyder att tjänsten visas bland de fyra korten på
  startsidan. **Ha exakt fyra stycken med `featured: true`** – annars blir
  raden ojämn.

> **Viktigt:** priserna som ligger inne nu är gissade, inte era riktiga. Se
> `PLATSHALLARE.md`. De behöver rättas innan sajten går ut till kunder.

### Lägga till en tjänst

Kopiera ett helt block – från `{` till `},` – klistra in det under, och ändra
innehållet. Tjänsten hamnar automatiskt i prislistan, i bokningen och i
Google-informationen.

### Ta bort en tjänst

Radera hela blocket, inklusive `{` och `},`.

### En ny kategori

Skriv bara ett nytt ord i `category`, till exempel `"Behandlingar"`. Sajten
skapar rubriken själv. Ordningen på sidan följer ordningen i filen.

---

## Ändra öppettider

Avsnitt 6, **ÖPPETTIDER** (rad 187):

```ts
mandag: { open: "09:30", close: "18:00" },
...
sondag: { open: null, close: null },
```

Tiderna skrivs alltid med fyra siffror och kolon: `"09:30"`, inte `"9.30"`.

För en stängd dag skriver du `null` på båda ställena, utan citattecken – så
som söndag ser ut ovan.

Ändrar du här ändras allt samtidigt: öppettiderna i sidfoten, på
kontaktsidan, markeringen "Öppet nu", vilka tider som går att boka, och den
information Google visar i sökresultatet. Du behöver inte ändra på fem
ställen.

Raden under, `openingHoursNote`, är fritexten om röda dagar. Sätt den till
`null` om du inte vill ha någon.

---

## Ändra en text på sajten

Avsnitt 14, **TEXTER PÅ SIDORNA** (rad 416). Alla texter ligger under den
sida de hör till. Vill du ändra rubriken på startsidan letar du efter
`tagline` i avsnitt 1 (rad 100). Vill du ändra texten under den letar du efter
`hero` och `lead`.

Ändra inte orden till vänster om kolonet – `title`, `text`, `intro` och så
vidare. De talar om för sajten var texten ska hamna.

---

## Byta en bild

Bilderna ligger i mappen `src/assets/images/`. Byt en bild genom att lägga en
ny fil där **med exakt samma namn** som den gamla. Då behöver du inte ändra
något i koden.

| Fil | Var den syns | Mått |
| --- | --- | --- |
| `hero.jpg` | Stora bilden på startsidan | 1400 × 1750 |
| `salong.jpg` | Om oss | 1400 × 1050 |
| `galleri-01` till `galleri-08.jpg` | Galleriet | se `PLATSHALLARE.md` |

Måtten behöver inte stämma på pixeln, men **formatet ska stämma** – en stående
bild där det ska vara stående. Annars beskärs den på tvären.

Skriv också om alt-texten. Den står bredvid varje bild i avsnitt 9 och
beskriver vad bilden visar, för den som inte kan se den. Beskriv frisyren
eller rummet – skriv inte "bild på".

---

## Telefonnummer och adress

Avsnitt 5, **KONTAKTUPPGIFTER** (rad 153).

Telefonnumret står på två rader och **båda måste ändras**:

```ts
phone: "0158-122 70",        // så här visas det för besökaren
phoneHref: "+4615812270",    // så här ringer telefonen upp
```

Den andra raden skrivs internationellt: `+46` i stället för den inledande
nollan, och utan mellanslag och bindestreck.

E-postadress och organisationsnummer står som `null` eftersom vi inte har
dem. Så länge de gör det döljs de överallt på sajten – inga tomma rader syns.
Skriv in dem inom citattecken när ni har dem, så dyker de upp av sig själva.

---

## Bokningen

Kunden väljer tjänst, dag och tid, och skriver namn och telefonnummer. Sedan
får hen en bekräftelse på skärmen med tid, pris, adress och ett referensnummer.

**Så här fungerar det under ytan – läs det här, det är viktigt:**

Sajten har ingen kalender och ingen databas. Tiderna som visas är helt enkelt
de tider ni har öppet, där behandlingen hinner bli klar före stängning. Sajten
vet inte vad ni redan har bokat.

Det betyder att **två kunder kan boka samma tid**. Bokningen når er som ett
SMS, och ni för in den i er egen bok som vanligt.

Vill ni ha ett system som håller reda på tiderna åt er – se `IDEER.md`,
punkt 1. Det är fullt möjligt, men det är ett eget bygge.

Två inställningar i avsnitt 7 (rad 205) styr bokningen:

- `minLeadTimeHours: 2` – hur nära inpå det går att boka. Med `2` går det
  inte att boka en tid som börjar inom två timmar.
- `slotIntervalMinutes: 30` – hur tätt tiderna föreslås. `30` ger 09:30,
  10:00, 10:30. Sätt `15` om ni vill ha tätare.

### SMS när någon bokar

Bokningen skickas som SMS till salongens telefon via tjänsten 46elks. Det
kräver ett konto hos dem och fyra uppgifter inlagda i Vercel:

| Namn | Vad det är |
| --- | --- |
| `ELKS_API_ANVANDARE` | Användarnamnet från 46elks |
| `ELKS_API_LOSENORD` | Lösenordet från 46elks |
| `ELKS_AVSANDARE` | Namnet som syns som avsändare, högst 11 tecken, bara bokstäver och siffror – till exempel `GnestaKlip` |
| `ELKS_TILL` | Numret SMS:et går till, skrivet som `+46701234567` |

De läggs in på vercel.com under projektet → **Settings** → **Environment
Variables**. Efter att du lagt in dem behöver sajten byggas om en gång:
**Deployments** → de tre prickarna på översta raden → **Redeploy**.

**Är de inte inlagda fungerar bokningen ändå.** Kunden får sin bekräftelse på
skärmen som vanligt – ni får bara inget SMS. Ingenting går sönder.

---

## Färger och typsnitt

Avsnitt 3 (rad 106) och 4 (rad 137).

Sajten använder tre färger: den nästan svarta, guldet från logotypen, och den
varma ljusa bakgrunden. Guldet finns i tre nyanser eftersom samma guld inte
går att läsa både mot ljust och mot mörkt.

**Byt dem helst inte.** Kombinationerna är kontrollerade så att texten går att
läsa även för den som ser dåligt. Byter du ändå – kontrollera resultatet på
<https://webaim.org/resources/contrastchecker/>. Alla textfärger ska klara
4,5:1 mot sin bakgrund.

Typsnitten heter Fraunces för rubriker och Manrope för brödtext. De ligger
som filer i `public/fonts/` och hämtas inte från Google, vilket gör sidan
snabbare och innebär att inga uppgifter om era besökare lämnar sajten.

---

## Vad som finns var

| Sida | Adress | Fil |
| --- | --- | --- |
| Startsida | `/` | `src/pages/index.astro` |
| Tjänster och priser | `/tjanster/` | `src/pages/tjanster.astro` |
| Om oss | `/om-oss/` | `src/pages/om-oss.astro` |
| Galleri | `/galleri/` | `src/pages/galleri.astro` |
| Kontakt | `/kontakt/` | `src/pages/kontakt.astro` |
| Boka tid | `/boka/` | `src/pages/boka.astro` |

Övriga filer du kan behöva känna till:

- `PLATSHALLARE.md` – allt på sajten som ännu inte är bekräftat med er. **Läs
  den först.**
- `IDEER.md` – saker som medvetet inte byggdes, och vad de skulle ge.

---

## Om ni vill att sajten ska synas på Google

Sajten är byggd för det. Sidtitlar, beskrivningar och den information Google
läser om företaget uppdateras automatiskt när ni ändrar i
konfigurationsfilen. Men tre saker måste göras av er:

1. **Registrera domänen** och byt `url` i avsnitt 1. Så länge den står som
   demoadressen pekar allt fel.
2. **Fyll i webbplatsen i er Google Företagsprofil.** Ni har redan en
   listning – fältet för hemsida står bara tomt. Det tar fem minuter och är
   förmodligen den mest lönsamma kvarten i hela det här projektet.
3. **Anmäl sajten i Google Search Console** och lämna in sidkartan, som
   ligger på `/sitemap-index.xml`. Gratis.

---

## För den som är utvecklare

Astro 7, Tailwind 4, driftsatt på Vercel.

```bash
npm install
npm run dev        # utvecklingsserver på localhost:4321
npm run build      # typkontroll och bygge
npm run bilder     # ritar om platshållarbilderna
```

Sidorna är statiska. Enda undantaget är `src/pages/api/boka.ts`, som stänger
av förhandsgenereringen själv.

Uträkningen bakom bokningen ligger samlad i `src/lib/boka.ts`. Funktionerna
där tar emot allt de behöver som argument – tidpunkten "nu" inräknad – och
läser ingen konfiguration själva. Därför kan samma kod köras både i
webbläsaren, där tiderna ritas ut, och på servern, där de kontrolleras en
gång till innan SMS:et skickas.
