/* =============================================================================
 *  GNESTA KLIPPET – all information om salongen på ett ställe
 * =============================================================================
 *
 *  Det här är den enda filen du behöver ändra i för att uppdatera sajten.
 *  Priser, tjänster, öppettider, texter och kontaktuppgifter bor här.
 *  Ingen annan fil innehåller information om salongen.
 *
 *  Se README.md för en beskrivning i vanlig svenska av hur du ändrar saker.
 *
 *  Rader markerade med
 *      <!-- PLATSHÅLLARE: bekräfta med kund -->
 *  innehåller uppgifter som ännu inte är bekräftade. De är samlade i
 *  PLATSHALLARE.md i projektets rot.
 * ========================================================================== */

/* ---------- Typer (rör dem normalt inte) ---------------------------------- */

/** Veckodagar i den ordning de visas på sajten. */
export type Weekday =
  | "mandag"
  | "tisdag"
  | "onsdag"
  | "torsdag"
  | "fredag"
  | "lordag"
  | "sondag";

export interface OpeningHours {
  /** Öppningstid i formatet "HH:MM". Sätts till null när salongen är stängd. */
  open: string | null;
  /** Stängningstid i formatet "HH:MM". Sätts till null när salongen är stängd. */
  close: string | null;
}

export interface Service {
  /** Kategorin tjänsten hamnar under i prislistan, t.ex. "Klippning". */
  category: string;
  name: string;
  /** Pris i kronor som heltal. Skrivs ut med tusentalsavgränsare automatiskt. */
  price: number;
  /** Tidsåtgång i minuter. Skrivs ut som "1 tim 30 min" automatiskt. */
  duration: number;
  description: string;
  /** true visar tjänsten bland de fyra korten på startsidan. */
  featured?: boolean;
}

export interface GalleryImage {
  /** Sökväg till bild i src/assets/images/. */
  src: string;
  /** Alt-text på svenska – beskriv frisyren, inte "bild på". Krävs. */
  alt: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  source: string;
}

export interface PageSeo {
  title: string;
  description: string;
}

/* ========================================================================== */

export const siteConfig = {
  /* ======================================================================
   *  1. SALONGEN
   * ==================================================================== */

  salonName: "Gnesta Klippet",

  /** Rubriken som står störst på startsidan. Håll den under ca 45 tecken. */
  tagline: "Klippning med sax och gott om tid",

  /** Används av sökmotorer och i strukturerad data. Sikta på 140–160 tecken. */
  description:
    "Gnesta Klippet är en frisörsalong på Östra Storgatan i Gnesta. Klippning, färg, slingor och skägg för dam, herr och barn – med tid att göra det ordentligt.",

  /* PLATSHÅLLARE: bekräfta med kund – domänen gnestaklippet.se är inte
     bekräftad som ledig. Byt adressen här när domänen är registrerad. */
  url: "https://gnesta-klippet-demo.vercel.app",

  locale: "sv-SE",

  /* ======================================================================
   *  2. LOGOTYP OCH FAVIKON
   * ==================================================================== */

  logo: {
    /** Logotyp för ljus bakgrund. */
    onLight: "/images/logotyp-mork.svg",
    /** Logotyp för mörk bakgrund – sidhuvud, sidfot och avslutande sektion. */
    onDark: "/images/logotyp-guld.svg",
    alt: "Gnesta Klippet",
    /** Logotypens visade bredd i sidhuvudet, i pixlar. */
    width: 44,
  },

  favicon: "/favicon.svg",

  /* ======================================================================
   *  3. FÄRGER
   *
   *  Sajten använder tre färger: djup nästan-svart, guld från logotypen och
   *  en varm ljus bakgrund. Guldet finns i tre nyanser eftersom samma guld
   *  inte går att läsa både på ljust och mörkt.
   *
   *  Alla kombinationer nedan är kontrollerade mot WCAG AA (4.5:1).
   *  Byter du färg – kontrollera på webaim.org/resources/contrastchecker.
   * ==================================================================== */

  colors: {
    /** Ankarfärgen. Sidhuvud, sidfot, avslutande sektion och all text. */
    primary: "#141210",
    /** Guldet från logotypen. Endast dekor: avdelare, citattecken, ramar. */
    accent: "#B8901F",
    /** Bakgrundsfärg för hela sajten. Varm och ljus. */
    neutral: "#F7F4EF",

    /** Mörkare guld. Används till all guldfärgad text på ljus bakgrund. */
    accentStrong: "#7A5E12",
    /** Ljusare guld. Används till text och ikoner på de mörka sektionerna. */
    accentOnDark: "#E0BC6B",
    /** Bakgrund för kort och paneler. */
    surface: "#FFFFFF",
    /** Dämpad textfärg för brödtext och bildtexter. */
    muted: "#5F574D",
    /** Färg på tunna linjer och ramar. */
    line: "#E5DFD5",
  },

  /* ======================================================================
   *  4. TYPSNITT
   *  Samma typsnitt som i frisörmallen. Hämtas från Google Fonts.
   * ==================================================================== */

  fonts: {
    heading: {
      family: "Fraunces",
      weights: ["300", "400", "500", "600"],
    },
    body: {
      family: "Manrope",
      weights: ["400", "500", "600", "700"],
    },
  },

  /* ======================================================================
   *  5. KONTAKTUPPGIFTER
   * ==================================================================== */

  contact: {
    street: "Östra Storgatan 2",
    postalCode: "646 31",
    city: "Gnesta",
    country: "SE",

    /** Visas för besökaren. */
    phone: "0158-122 70",
    /** Samma nummer i internationellt format – används i tel:-länkar. */
    phoneHref: "+4615812270",

    /* PLATSHÅLLARE: bekräfta med kund – ingen e-postadress är känd.
       Så länge värdet är null döljs e-post överallt på sajten. */
    email: null as string | null,

    /* PLATSHÅLLARE: bekräfta med kund – organisationsnummer saknas.
       Så länge värdet är null döljs raden i sidfoten. */
    orgnr: null as string | null,

    timezone: "Europe/Stockholm",

    /* PLATSHÅLLARE: bekräfta med kund – koordinaterna pekar på Gnesta
       centrum, inte på porten. Hämta exakta siffror genom att högerklicka
       på platsen i Google Maps och kopiera talen. */
    geo: {
      latitude: 59.0475,
      longitude: 17.3089,
    },
  },

  /* ======================================================================
   *  6. ÖPPETTIDER
   *  Bekräftade uppgifter. Sätt open och close till null för stängd dag.
   * ==================================================================== */

  openingHours: {
    mandag: { open: "09:30", close: "18:00" },
    tisdag: { open: "09:30", close: "18:00" },
    onsdag: { open: "09:30", close: "18:00" },
    torsdag: { open: "09:30", close: "18:00" },
    fredag: { open: "09:30", close: "18:00" },
    lordag: { open: "09:00", close: "14:00" },
    sondag: { open: null, close: null },
  } satisfies Record<Weekday, OpeningHours>,

  /** Fritextrad under öppettiderna. Sätt till null för att dölja den. */
  openingHoursNote: "Avvikande öppettider vid röda dagar meddelas på Facebook och Instagram.",

  /* ======================================================================
   *  7. BOKNING
   *
   *  Tiderna räknas fram ur öppettiderna ovan och tjänstens längd.
   *  Sajten har ingen databas – bokningen skickar ett SMS till salongen.
   * ==================================================================== */

  booking: {
    /** Texten på bokningsknappen. Används i sidhuvudet och på alla sidor. */
    ctaLabel: "Boka tid",

    /**
     * Kortaste framförhållning i timmar. Med värdet 2 går det inte att boka
     * en tid som börjar inom de närmaste två timmarna.
     */
    minLeadTimeHours: 2,

    /** Hur långt fram i tiden det går att boka, räknat i dagar. */
    bookingWindowDays: 60,

    /** Tidsrutnätet i minuter. Med 30 föreslås 09:30, 10:00, 10:30 och så vidare. */
    slotIntervalMinutes: 30,
  },

  /* ======================================================================
   *  8. TJÄNSTER OCH PRISER
   *
   *  PLATSHÅLLARE: bekräfta med kund – samtliga priser och tider nedan är
   *  gissningar. Kategorierna klippning, färg och skägg är bekräftade som
   *  områden salongen arbetar med, men inte de enskilda raderna.
   *
   *  Ordningen på kategorierna är den ordning de visas i.
   *  Priset anges i kronor som heltal, tiden i minuter.
   * ==================================================================== */

  services: [
    /* --- Klippning --- */
    {
      category: "Klippning",
      name: "Klippning herr",
      price: 450,
      duration: 45,
      description:
        "Klippning med sax, tvätt och avslutande finjustering. Vi går igenom formen innan vi börjar.",
      featured: true,
    },
    {
      category: "Klippning",
      name: "Klippning dam",
      price: 650,
      duration: 60,
      description:
        "Klippning med tvätt och fön. Vi anpassar längd och fall efter hur håret ligger av sig självt.",
      featured: true,
    },
    {
      category: "Klippning",
      name: "Klippning barn",
      price: 300,
      duration: 30,
      description:
        "För dig under tolv år. Vi tar det i den takt som fungerar, och klipper klart även om det tar längre tid.",
    },
    {
      category: "Klippning",
      name: "Putsning",
      price: 300,
      duration: 30,
      description:
        "Kortare besök för dig som vill hålla en befintlig form. Ingen större förändring.",
    },

    /* --- Färg --- */
    {
      category: "Färg",
      name: "Slingor",
      price: 1200,
      duration: 120,
      description:
        "Ljusare partier lagda för hand. Vi går igenom hur ljust det är rimligt att gå i ett pass.",
      featured: true,
    },
    {
      category: "Färg",
      name: "Färgning helt hår",
      price: 1100,
      duration: 120,
      description:
        "Färg i hela längden. Passar när du vill byta ton eller täcka grått jämnt.",
    },
    {
      category: "Färg",
      name: "Färgning ansättning",
      price: 850,
      duration: 90,
      description: "Färg i utväxten. Bokas när längderna redan har den ton du vill ha.",
    },
    {
      category: "Färg",
      name: "Toning",
      price: 700,
      duration: 60,
      description:
        "Mjukar upp eller justerar en befintlig färg. Bra mellan två färgningar.",
    },

    /* --- Skägg --- */
    {
      category: "Skägg",
      name: "Skäggtrimning",
      price: 300,
      duration: 30,
      description: "Formning och putsning av kanter. Rakkniv på halsen om du vill.",
      featured: true,
    },
    {
      category: "Skägg",
      name: "Klippning och skägg",
      price: 650,
      duration: 60,
      description: "Klippning och skäggtrimning i samma besök, med tid för båda delarna.",
    },
  ] satisfies Service[],

  /* ======================================================================
   *  9. GALLERI
   *
   *  PLATSHÅLLARE: bekräfta med kund – samtliga bilder är platshållare och
   *  ska bytas mot foton från salongen. Alt-texten är obligatorisk.
   * ==================================================================== */

  gallery: [
    { src: "src/assets/images/galleri-01.jpg", alt: "Ljuset faller in över frisörstolen en förmiddag" },
    { src: "src/assets/images/galleri-02.jpg", alt: "Sax och kam på arbetsbänken" },
    { src: "src/assets/images/galleri-03.jpg", alt: "Närbild på en klippning som finjusteras" },
    { src: "src/assets/images/galleri-04.jpg", alt: "Spegel och lampa i salongens lokal" },
    { src: "src/assets/images/galleri-05.jpg", alt: "Ljusa slingor som sköljs ur" },
    { src: "src/assets/images/galleri-06.jpg", alt: "Skäggkanter formas med rakkniv" },
    { src: "src/assets/images/galleri-07.jpg", alt: "Kammar och saxar upphängda vid stationen" },
    { src: "src/assets/images/galleri-08.jpg", alt: "Salongen sedd från entrén på Östra Storgatan" },
  ] satisfies GalleryImage[],

  /* PLATSHÅLLARE: bekräfta med kund – bilden på startsidan. */
  heroImage: {
    src: "src/assets/images/hero.jpg",
    alt: "Frisörstolen vid fönstret i Gnesta Klippets lokal",
  },

  /* PLATSHÅLLARE: bekräfta med kund – bilden på sidan Om oss. */
  aboutImage: {
    src: "src/assets/images/salong.jpg",
    alt: "Salongens lokal med spegel, stol och arbetsbänk",
  },

  /* ======================================================================
   *  10. OMDÖMEN
   *  Riktiga omdömen hämtade från salongens Google-listning.
   *  Lägg aldrig in påhittade omdömen – det är vilseledande marknadsföring.
   * ==================================================================== */

  testimonials: [
    {
      quote:
        "Isak är en trevlig herre av den gamla sortens ekiperare som klipper med sax och tar god tid för att finjustera och anpassa. Rekommenderas varmt.",
      author: "P-O F.",
      source: "Google",
    },
    {
      quote:
        "Jättebra bemötande. Supersnälla och trevlig personal. Gjorde slingor i håret och blev supernöjd med resultatet.",
      author: "Alexsandra R.",
      source: "Google",
    },
    {
      quote: "Alltid nöjd, trevlig personal. En go stund varje gång.",
      author: "Peter J.",
      source: "Google",
    },
  ] satisfies Testimonial[],

  /* ======================================================================
   *  11. SOCIALA MEDIER
   *
   *  PLATSHÅLLARE: bekräfta med kund – salongen finns på båda kanalerna,
   *  men de exakta adresserna är inte verifierade. Sätt till null för att
   *  dölja en kanal helt.
   * ==================================================================== */

  socials: {
    instagram: "https://www.instagram.com/gnestaklippet/" as string | null,
    facebook: "https://www.facebook.com/gnestaklippet" as string | null,
  },

  /* ======================================================================
   *  12. KARTA
   * ==================================================================== */

  googleMapsEmbedUrl:
    "https://www.google.com/maps?output=embed&q=%C3%96stra+Storgatan+2,+646+31+Gnesta",

  /** Länk som öppnar vägbeskrivning i Google Maps. */
  googleMapsLink:
    "https://www.google.com/maps/dir/?api=1&destination=%C3%96stra+Storgatan+2%2C+646+31+Gnesta",

  /* ======================================================================
   *  13. PRISNIVÅ
   *  Visas för Google som ett av fyra steg. Hämtad från Facebook-sidan.
   * ==================================================================== */

  priceRange: "$$",

  /* ======================================================================
   *  14. TEXTER PÅ SIDORNA
   *  All säljande text bor här. Komponenterna innehåller ingen text om
   *  salongen – ska något skrivas om är det här du gör det.
   * ==================================================================== */

  content: {
    /* --- Startsidans toppsektion --- */
    hero: {
      eyebrow: "Frisör i Gnesta",
      lead: "Dam, herr och barn. Klippning, färg, slingor och skägg – på Östra Storgatan, mitt i Gnesta.",
      secondaryCtaLabel: "Se priser",
    },

    /* --- Så går det till (startsidan) --- */
    process: {
      eyebrow: "Så går det till",
      title: "Tre steg, inga överraskningar",
      steps: [
        {
          title: "Välj en tid som passar",
          text: "Boka här på sajten när det passar dig – på kvällen, på söndagen, när du kommer på det. Du behöver inte ringa mitt i vår arbetsdag.",
        },
        {
          title: "Vi går igenom vad du vill ha",
          text: "Innan saxen går igång pratar vi om formen, hur håret ligger av sig självt och hur mycket du vill hålla på med det hemma.",
        },
        {
          title: "Vi tar den tid det tar",
          text: "Vi klipper klart. Finjusteringen på slutet är den del som avgör om frisyren sitter kvar om tre veckor.",
        },
      ],
    },

    /* --- Tjänsteavsnittet på startsidan --- */
    servicesPreview: {
      eyebrow: "Tjänster",
      title: "Det vi gör mest",
      intro:
        "Klippning, färg och skägg är vardagen här. Nedan är de vanligaste bokningarna – hela prislistan finns på tjänstesidan.",
      ctaLabel: "Se hela prislistan",
    },

    /* --- Sidan Tjänster och priser --- */
    services: {
      eyebrow: "Tjänster och priser",
      title: "Hela prislistan",
      intro:
        "Priserna nedan är utgångspriser inklusive moms, och tiden är den vi bokar in. Är du osäker på vad du behöver – ring oss, så reder vi ut det innan du bokar.",
      info: [
        {
          title: "Priserna är utgångspriser",
          text: "Långt eller tjockt hår tar längre tid och mer material. Vi säger till innan vi börjar om priset påverkas.",
        },
        {
          title: "Av- och ombokning",
          text: "Behöver du ändra din tid – ring oss under öppettid, så flyttar vi den.",
        },
        {
          title: "Osäker på vad du ska välja?",
          text: "Boka en klippning och skriv i kommentaren vad du funderar på, så tar vi det när du kommer.",
        },
      ],
    },

    /* --- Öppettidsavsnittet på startsidan --- */
    homeHours: {
      eyebrow: "Hitta hit",
      title: "Öppettider och adress",
      intro:
        "Vi ligger på Östra Storgatan 2, i centrala Gnesta. Titta gärna in – men boka helst i förväg, tiderna går åt.",
    },

    /* --- Omdömen --- */
    testimonials: {
      eyebrow: "Omdömen",
      title: "Vad kunderna säger",
    },

    /* --- Sidan Om oss --- */
    about: {
      eyebrow: "Om oss",
      title: "Sax, kam och tid",
      story: [
        "Gnesta Klippet ligger på Östra Storgatan mitt i Gnesta. Vi klipper dam, herr och barn, och arbetar med färg, slingor och skägg.",
        "Vi håller fast vid saxen. Den tar längre tid än maskinen, men den ger en form som går att bära ut, och som fortfarande ser ut som något efter några veckor. Finjusteringen på slutet är inte en detalj – den är hela poängen.",
        "Vi bokar inte in fler tider än vi hinner med. Det betyder att du får den tid som står i bokningen, och att vi kan klippa klart även när något tar längre tid än väntat.",
      ],
      valuesTitle: "Så arbetar vi",
      values: [
        {
          title: "Sax framför maskin",
          text: "Vi klipper med sax där det går. Det tar längre tid, men formen blir mjukare och växer ut jämnare.",
        },
        {
          title: "Ett samtal först",
          text: "Vi frågar vad du vill ha och säger till om något inte kommer att fungera, hellre än att göra det ändå.",
        },
        {
          title: "Ingen stress",
          text: "Ett besök här ska vara en lugn stund. Vi skyndar inte på slutet för att hinna med nästa.",
        },
      ],
    },

    /* --- Galleriet --- */
    gallery: {
      eyebrow: "Galleri",
      title: "Från salongen",
      intro:
        "Ett urval bilder från arbetet här. Ser du något du gillar – visa bilden när du kommer, det är den tydligaste utgångspunkten vi vet.",
    },

    /* --- Bokningssidan --- */
    booking: {
      eyebrow: "Boka tid",
      title: "Boka din tid",
      intro:
        "Välj tjänst, dag och tid. Det tar under en minut.",
      phoneTitle: "Hellre ringa?",
      phoneText:
        "Det går lika bra att ringa under öppettid. Ibland är det enklast att prata igenom vad man vill ha.",
    },

    /* --- Kontaktsidan --- */
    contact: {
      eyebrow: "Kontakt",
      title: "Hitta hit och hör av dig",
      intro:
        "Vi ligger på Östra Storgatan 2, mitt i Gnesta. Ring under öppettid, eller boka din tid direkt här på sajten.",
    },

    /* --- Uppmaningen som återkommer längst ned på sidorna --- */
    ctaBand: {
      title: "Boka en tid",
      text: "Välj en tid som passar dig, dygnet runt. Eller ring oss under öppettid.",
    },

    /* --- Rubriker som återanvänds --- */
    labels: {
      hoursTitle: "Öppettider",
      addressTitle: "Adress",
      findUsTitle: "Hitta hit",
      priceListTitle: "Prislista",
    },
  },

  /* ======================================================================
   *  15. SIDTITLAR OCH BESKRIVNINGAR FÖR SÖKMOTORER
   *
   *  Titel: cirka 55 tecken. Salongsnamnet läggs till automatiskt.
   *  Beskrivning: 140–160 tecken, skriven som en mening till en människa.
   *  Formulerade för sökningar som "frisör Gnesta".
   * ==================================================================== */

  seo: {
    /** Bild som visas när någon delar en länk till sajten. 1200x630 px. */
    ogImage: "/images/og-gnesta-klippet.jpg",

    pages: {
      hem: {
        title: "Frisör i Gnesta",
        description:
          "Frisör i Gnesta för dam, herr och barn. Klippning med sax, färg, slingor och skägg på Östra Storgatan 2. Boka tid online dygnet runt eller ring 0158-122 70.",
      },
      tjanster: {
        title: "Tjänster och priser",
        description:
          "Priser och tidsåtgång för klippning, färg, slingor och skägg hos Gnesta Klippet på Östra Storgatan 2 i Gnesta. Boka den tjänst du vill ha direkt.",
      },
      omOss: {
        title: "Om oss",
        description:
          "Gnesta Klippet är en frisörsalong på Östra Storgatan i Gnesta. Vi klipper med sax, tar ett samtal först och tar den tid som behövs.",
      },
      galleri: {
        title: "Galleri",
        description:
          "Bilder från Gnesta Klippet på Östra Storgatan i Gnesta – klippningar, färg och skägg. Se hur vi arbetar innan du bokar din tid.",
      },
      boka: {
        title: "Boka tid",
        description:
          "Boka tid hos Gnesta Klippet online, dygnet runt. Välj tjänst, dag och tid på under en minut. Du kan också ringa oss på 0158-122 70.",
      },
      kontakt: {
        title: "Kontakt och öppettider",
        description:
          "Öppettider, adress och telefonnummer till Gnesta Klippet, Östra Storgatan 2 i Gnesta. Öppet måndag till fredag 09:30–18:00 och lördag 09:00–14:00.",
      },
      ejHittad: {
        title: "Sidan hittades inte",
        description: "Sidan du sökte finns inte. Gå till startsidan eller boka tid direkt.",
      },
    } satisfies Record<string, PageSeo>,
  },
} as const;

export type SiteConfig = typeof siteConfig;
export default siteConfig;
