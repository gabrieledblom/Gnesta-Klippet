# Idéer som inte byggdes

Saker som dök upp under bygget och som inte hör hemma i den här versionen.
Ingenting nedan är byggt. Listan finns för att inget ska falla bort, och för
att det ska gå att prata pris på nästa steg utan att börja om från början.

Ordnat efter vad som ger mest tillbaka först.

---

## Bokningen

### 1. Riktig kalender bakom bokningen

**Problemet:** Bokningen på sajten har ingen databas. Tiderna som visas är de
tider salongen har öppet – inte tider som faktiskt är lediga. Två personer
kan boka samma tid, och salongen ser bokningen som ett SMS, inte som en post
i en kalender.

För en demo är det rätt avvägning. I drift är det den första sak som behöver
lösas.

**Två vägar:**

- **Egen databas.** En Postgres hos Neon (finns direkt i Vercel) som håller
  bokningarna. Tiderna räknas då fram mot vad som redan är bokat. Det ger
  också avbokningslänk, bekräftelsemejl och en enkel adminvy där salongen ser
  dagen framför sig.
- **Koppla mot Bokadirekt eller Boka.se.** Om salongen redan använder något
  sådant, eller vill använda det, är det bättre att länka dit än att bygga
  ett andra system som måste hållas i synk.

Fråga salongen vilket innan något byggs.

### 2. Lägg till i kalendern

En knapp på bekräftelsen som laddar ned en `.ics`-fil, så att tiden hamnar i
kundens egen telefonkalender. Liten sak att bygga, och den minskar antalet
kunder som glömmer bort sin tid.

### 3. SMS-påminnelse dagen innan

46elks är redan inkopplat för bekräftelsen. Samma koppling kan skicka en
påminnelse ett dygn innan. Det är den enskilt effektivaste åtgärden mot
uteblivna kunder – men den kräver att bokningarna sparas någonstans, alltså
punkt 1 först.

### 4. SMS även till kunden

Just nu går bokningen som SMS till salongen. Kunden får sin bekräftelse på
skärmen. Ett SMS till kunden också gör att de har tiden i telefonen.
Kostar ett SMS per bokning.

### 5. Spärra semester och röda dagar

Salongen behöver kunna stänga enskilda dagar utan att någon rör i koden. Idag
går bara de fasta veckotiderna att styra.

---

## Innehåll

### 6. Kontaktformulär

Byggdes inte, eftersom det inte finns någon e-postadress att skicka till. Ett
formulär som inte når fram är sämre än inget formulär. När adressen finns tar
det en kvart att lägga till.

### 7. Personalsidan

Bara Isak är känd till namn. När vi vet vilka som arbetar där kan Om oss få
en riktig personalsektion med porträtt. Det är en av de saker som gör mest
för förtroendet på en salongssajt – man vill veta vem som ska hålla i saxen.

### 8. Vanliga frågor

Fem eller sex frågor som salongen får i telefon ändå: kan man betala med
Swish, tar ni kort, hur långt i förväg bör man boka, klipper ni barn, går det
att komma utan tid. Var och en av dem är ett samtal som inte behöver ringas,
och Google visar gärna sådant direkt i sökresultatet.

### 9. Hämta Google-omdömen automatiskt

De tre omdömena på sajten är inskrivna för hand. De blir aldrig fler av sig
själva. Google Places API kan hämta nya, men kostar pengar och kräver ett
konto – rimligt först när sajten varit igång ett tag.

---

## Efter lansering

### 10. Registrera domänen och koppla den

Se `PLATSHALLARE.md` punkt 7. Ingenting nedan är värt särskilt mycket förrän
sajten ligger på sin egen adress.

### 11. Lägg in sajten i Google Företagsprofil

Salongen har redan en Google-listning – det är så de syns idag. Fältet för
webbplats står tomt. Att fylla i det är fem minuters arbete och är förmodligen
den enskilt mest lönsamma åtgärden i hela det här dokumentet.

### 12. Search Console

Anmäl sajten och lämna in sidkartan, så att Google hittar alla sidor direkt i
stället för att leta rätt på dem själv. Gratis.

### 13. Besöksstatistik

Vercel Analytics eller Plausible. Behövs för att kunna svara på om sajten
faktiskt ger bokningar, eller bara ser bra ut. Utan siffror är nästa steg en
gissning.

### 14. Enhetstester för tidsuträkningen

`src/lib/boka.ts` räknar fram vilka tider som går att boka. Den är skriven så
att den går att testa – alla funktioner tar emot allt de behöver som
argument, tidpunkten "nu" inräknad. Testerna finns inte ännu. De blir
angelägna den dag öppettider och undantag börjar bli komplicerade.

### 15. Tidszon

Bokningen räknar i besökarens egen tidszon. För en salong i Gnesta med kunder
i Gnesta gör det ingen skillnad. Bokar någon från utlandet kan tiderna bli
fel. Åtgärdas genom att räkna i `Europe/Stockholm` rakt igenom – samma sätt
som öppettidsmarkeringen redan gör.
