/**
 * Skapar platshållarbilder till sajten.
 *
 * Kör med:  npm run bilder
 *
 * Bilderna är inte foton. De är art directade ytor i salongens färger –
 * varmt ljus, mjuka djup och en tunn guldlinje – gjorda för att stå kvar
 * tills salongens egna foton finns på plats. Måtten nedan är de mått
 * sajten är byggd för; behåll dem när du byter bild, så behöver ingenting
 * annat ändras.
 *
 * Varje bild ritas ur ett fast frö, så samma kommando ger samma bild varje
 * gång. Byt frö om du vill ha en annan variant av samma motiv.
 */
import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const rot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/* Salongens färger. Samma värden som i src/config/site.config.ts. */
const FÄRG = {
  ink: "#141210",
  guld: "#B8901F",
  guldLjus: "#E0BC6B",
  ljus: "#F7F4EF",
};

/* Enkel talföljd så att varje bild blir unik men resultatet detsamma
   varje gång skriptet körs. */
function slump(frö) {
  let v = frö * 9301 + 49297;
  return () => {
    v = (v * 9301 + 49297) % 233280;
    return v / 233280;
  };
}

/* ---------------------------------------------------------------------------
 *  Bilderna byggs i tre skärpeplan, precis som ett foto med öppen bländare:
 *
 *    bakgrund  – kraftigt suddad, bär färgen och rummets djup
 *    mellanplan – lätt suddad, här läses föremålen som föremål
 *    guldlinje – helt skarp, den enda detalj ögat kan fästa vid
 *
 *  Det är skillnaden mellan planen som gör att ytan läses som ett rum och
 *  inte som en förlöpning i ett ritprogram.
 * ------------------------------------------------------------------------- */

function bakgrundSvg({ bredd, höjd, scen, nästa }) {
  const { toner, lutning } = scen;

  const stopp = toner
    .map((ton, i) => `<stop offset="${(i / (toner.length - 1)).toFixed(3)}" stop-color="${ton}"/>`)
    .join("");

  /* Stora ytor långt bakom motivet. De ger färgen liv utan att bli former. */
  const ytor = Array.from({ length: 5 }, () => {
    const cx = nästa() * bredd;
    const cy = höjd * (0.1 + nästa() * 0.85);
    const rx = bredd * (0.2 + nästa() * 0.42);
    const ry = rx * (0.55 + nästa() * 0.95);
    const ton = toner[Math.floor(nästa() * toner.length)];
    const o = (0.16 + nästa() * 0.3).toFixed(3);
    return `<ellipse cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="${ton}" opacity="${o}"/>`;
  }).join("");

  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${bredd}" height="${höjd}" viewBox="0 0 ${bredd} ${höjd}">
    <defs>
      <linearGradient id="grund" x1="${lutning[0]}" y1="${lutning[1]}" x2="${lutning[2]}" y2="${lutning[3]}">${stopp}</linearGradient>
    </defs>
    <rect width="${bredd}" height="${höjd}" fill="url(#grund)"/>
    ${ytor}
  </svg>`);
}

/* Mellanplanet: fönsterpost, spegelram, stolsrygg, bänkkant. Suddas bara
   lite, så att kanterna blir mjuka men formerna går att uppfatta. */
function mellanSvg({ bredd, höjd, scen }) {
  const former = scen.former
    .map((f) => {
      if (f.typ === "stapel") {
        return `<rect x="${(bredd * f.x).toFixed(1)}" y="${(höjd * f.y).toFixed(1)}" width="${(bredd * f.b).toFixed(1)}" height="${(höjd * f.h).toFixed(1)}" rx="${(bredd * (f.rx ?? 0.012)).toFixed(1)}" fill="${f.ton}" opacity="${f.o}"/>`;
      }
      return `<circle cx="${(bredd * f.x).toFixed(1)}" cy="${(höjd * f.y).toFixed(1)}" r="${(bredd * f.r).toFixed(1)}" fill="${f.ton}" opacity="${f.o}"/>`;
    })
    .join("");

  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${bredd}" height="${höjd}" viewBox="0 0 ${bredd} ${höjd}">${former}</svg>`);
}

/* Ljusinsläppet. Läggs sist av de mjuka lagren och blandas som ljus, inte
   som färg, så att det bleker upp det som ligger under. */
function ljusSvg({ bredd, höjd, ljus }) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${bredd}" height="${höjd}" viewBox="0 0 ${bredd} ${höjd}">
    <defs>
      <radialGradient id="l">
        <stop offset="0" stop-color="${ljus.ton}" stop-opacity="${ljus.styrka}"/>
        <stop offset="0.5" stop-color="${ljus.ton}" stop-opacity="${(ljus.styrka * 0.38).toFixed(3)}"/>
        <stop offset="1" stop-color="${ljus.ton}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${bredd}" height="${höjd}" fill="#000000"/>
    <ellipse cx="${bredd * ljus.x}" cy="${höjd * ljus.y}"
             rx="${bredd * ljus.r}" ry="${höjd * ljus.r * ljus.form}" fill="url(#l)"/>
  </svg>`);
}

/* Den enda skarpa detaljen: en hårfin guldlinje som binder ihop bilderna
   med logotypen. Aldrig mer än två streck – den ska anas, inte ses. */
function guldSvg({ bredd, höjd, scen }) {
  const linjer = scen.guld
    .map(
      (g) =>
        `<path d="${g.d(bredd, höjd)}" fill="none" stroke="${g.ljus ? FÄRG.guldLjus : FÄRG.guld}" stroke-width="${g.tjocklek ?? 1.6}" opacity="${g.o}" stroke-linecap="round"/>`,
    )
    .join("");

  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${bredd}" height="${höjd}" viewBox="0 0 ${bredd} ${höjd}">${linjer}</svg>`);
}

/* Vinjett. Mörkar ned kanterna en aning så att mitten bär bilden. */
function vinjettSvg({ bredd, höjd, styrka }) {
  const k = (f) => Math.max(0, Math.round(255 - styrka * f));
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${bredd}" height="${höjd}" viewBox="0 0 ${bredd} ${höjd}">
    <defs>
      <radialGradient id="v" cx="0.5" cy="0.46" r="0.8">
        <stop offset="0.3" stop-color="#ffffff"/>
        <stop offset="1" stop-color="rgb(${k(255)},${k(262)},${k(272)})"/>
      </radialGradient>
    </defs>
    <rect width="${bredd}" height="${höjd}" fill="url(#v)"/>
  </svg>`);
}

/* ------------------------------------------------------------------ bygget */

async function ritaBild({ fil, bredd, höjd, frö, scen }) {
  const nästa = slump(frö + 1);
  const mått = Math.max(bredd, höjd);

  /* Bakgrunden suddas kraftigt – det är suddet som gör att ytorna läses
     som djup i stället för som former. */
  const bakgrund = await sharp(bakgrundSvg({ bredd, höjd, scen, nästa }))
    .blur(mått / (scen.bakgrundssudd ?? 20))
    .toBuffer();

  /* Mellanplanet suddas betydligt mindre. */
  const mellan = await sharp(mellanSvg({ bredd, höjd, scen }))
    .blur(mått / (scen.mellansudd ?? 55))
    .png()
    .toBuffer();

  const ljus = await sharp(ljusSvg({ bredd, höjd, ljus: scen.ljus }))
    .blur(mått / 22)
    .png()
    .toBuffer();

  /* Filmkorn. Ett jämnt brus som tar bort den digitala renheten – utan det
     ser ytan ut som en förlöpning och inte som ett fotografi. */
  const korn = await sharp({
    create: {
      width: bredd,
      height: höjd,
      channels: 3,
      background: "#808080",
      noise: { type: "gaussian", mean: 128, sigma: scen.korn ?? 10 },
    },
  })
    .png()
    .toBuffer();

  await sharp(bakgrund)
    .composite([
      { input: mellan },
      { input: ljus, blend: "screen" },
      { input: guldSvg({ bredd, höjd, scen }) },
      { input: korn, blend: "overlay" },
      { input: vinjettSvg({ bredd, höjd, styrka: scen.vinjett ?? 0.14 }), blend: "multiply" },
    ])
    .modulate({ brightness: scen.ljushet ?? 1, saturation: scen.mättnad ?? 1.04 })
    .linear(scen.kontrast ?? 1.06, -(128 * ((scen.kontrast ?? 1.06) - 1)))
    .jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toFile(resolve(rot, fil));

  return fil;
}

/* ------------------------------------------------------------------ motiven */

/* Färgtoner som återkommer. Alla ligger mellan salongens svarta och ljusa. */
const T = {
  svart: "#12100D",
  kol: "#221C15",
  mörk: "#3A2E20",
  brun: "#5E4830",
  varm: "#8C6F4A",
  ljusbrun: "#B99A70",
  sand: "#DDCDB2",
  ljus: "#F2EADC",
  vit: "#FDFAF4",
};

const motiv = [
  {
    /* Frisörstolen vid fönstret. Ljuset kommer från vänster genom en
       fönsterpost, rummet mörknar mot höger, och stolsryggen står mörk
       mot ljuset i nedre högra hörnet. */
    fil: "src/assets/images/hero.jpg",
    bredd: 1400,
    höjd: 1750,
    frö: 11,
    scen: {
      lutning: [0, 0, 0.85, 1],
      toner: [T.vit, T.sand, T.brun, T.kol],
      ljus: { x: 0.18, y: 0.24, r: 0.6, form: 1.1, ton: "#FFEFD0", styrka: 0.85 },
      former: [
        { typ: "stapel", x: -0.02, y: -0.05, b: 0.33, h: 0.66, ton: T.vit, o: 0.55, rx: 0.005 },
        { typ: "stapel", x: 0.305, y: -0.05, b: 0.028, h: 0.7, ton: T.kol, o: 0.6, rx: 0.002 },
        { typ: "cirkel", x: 0.74, y: 0.78, r: 0.33, ton: T.svart, o: 0.62 },
        { typ: "stapel", x: -0.05, y: 0.87, b: 1.1, h: 0.2, ton: T.mörk, o: 0.5, rx: 0.003 },
      ],
      guld: [
        { d: (b, h) => `M${b * 0.319} ${h * 0.02} V${h * 0.63}`, o: 0.42, tjocklek: 1.6 },
        {
          d: (b, h) => `M${b * 0.42} ${h * 0.945} q ${b * 0.28} ${-h * 0.055} ${b * 0.56} ${-h * 0.005}`,
          o: 0.26,
          ljus: true,
        },
      ],
      mellansudd: 42,
      kontrast: 1.1,
      vinjett: 0.17,
    },
  },
  {
    /* Lokalen. Ljusare än de andra, tre speglar på rad längs väggen och en
       bänkkant som skär bilden vågrätt. */
    fil: "src/assets/images/salong.jpg",
    bredd: 1400,
    höjd: 1050,
    frö: 23,
    scen: {
      lutning: [0, 0, 0.25, 1],
      toner: [T.vit, T.ljus, T.sand, T.varm],
      ljus: { x: 0.5, y: 0.16, r: 0.7, form: 0.85, ton: "#FFF8EA", styrka: 0.7 },
      former: [
        { typ: "stapel", x: 0.07, y: 0.13, b: 0.2, h: 0.46, ton: T.brun, o: 0.34, rx: 0.008 },
        { typ: "stapel", x: 0.4, y: 0.1, b: 0.2, h: 0.5, ton: T.brun, o: 0.38, rx: 0.008 },
        { typ: "stapel", x: 0.73, y: 0.14, b: 0.2, h: 0.45, ton: T.brun, o: 0.34, rx: 0.008 },
        { typ: "stapel", x: -0.05, y: 0.7, b: 1.1, h: 0.35, ton: T.mörk, o: 0.42, rx: 0.002 },
      ],
      guld: [{ d: (b, h) => `M0 ${h * 0.695} H${b}`, o: 0.4, tjocklek: 1.5 }],
      mellansudd: 60,
      kontrast: 1.08,
      vinjett: 0.11,
    },
  },
  {
    /* Ljuset faller in över stolen en förmiddag. Bredbild, mycket luft
       upptill och stolen mörk mot golvet. */
    fil: "src/assets/images/galleri-01.jpg",
    bredd: 1400,
    höjd: 1050,
    frö: 31,
    scen: {
      lutning: [0.1, 0, 1, 0.85],
      toner: [T.vit, T.sand, T.varm, T.kol],
      ljus: { x: 0.24, y: 0.2, r: 0.55, form: 1.0, ton: "#FFEDCB", styrka: 0.9 },
      former: [
        { typ: "cirkel", x: 0.68, y: 0.74, r: 0.26, ton: T.svart, o: 0.55 },
        { typ: "stapel", x: -0.05, y: 0.85, b: 1.1, h: 0.22, ton: T.mörk, o: 0.44, rx: 0.002 },
      ],
      guld: [{ d: (b, h) => `M${b * 0.08} ${h * 0.1} L${b * 0.44} ${h * 1.0}`, o: 0.24, ljus: true }],
      mellansudd: 46,
      kontrast: 1.11,
      vinjett: 0.15,
    },
  },
  {
    /* Sax och kam på arbetsbänken. Mörkast av närbilderna, ljuset uppifrån
       och en enda guldlinje längs bänkkanten. */
    fil: "src/assets/images/galleri-02.jpg",
    bredd: 1200,
    höjd: 1500,
    frö: 43,
    scen: {
      lutning: [0, 0, 0.15, 1],
      toner: [T.varm, T.mörk, T.kol, T.svart],
      ljus: { x: 0.5, y: 0.14, r: 0.5, form: 0.8, ton: "#FFE2B4", styrka: 0.72 },
      former: [
        { typ: "stapel", x: -0.05, y: 0.6, b: 1.1, h: 0.45, ton: T.svart, o: 0.55, rx: 0.002 },
        { typ: "stapel", x: 0.18, y: 0.5, b: 0.64, h: 0.055, ton: T.ljusbrun, o: 0.3, rx: 0.03 },
      ],
      guld: [{ d: (b, h) => `M0 ${h * 0.6} H${b}`, o: 0.4, ljus: true, tjocklek: 1.7 }],
      mellansudd: 40,
      korn: 12,
      kontrast: 1.12,
      vinjett: 0.21,
    },
  },
  {
    /* Närbild på en klippning som finjusteras. Nästan ingen struktur alls –
       bara ett ansiktsljus och en mjuk skugga. Kortast skärpedjup. */
    fil: "src/assets/images/galleri-03.jpg",
    bredd: 1200,
    höjd: 1500,
    frö: 57,
    scen: {
      lutning: [0.25, 0, 1, 1],
      toner: [T.ljus, T.sand, T.brun, T.svart],
      ljus: { x: 0.34, y: 0.3, r: 0.46, form: 1.15, ton: "#FFEDD2", styrka: 0.88 },
      former: [{ typ: "cirkel", x: 0.56, y: 0.62, r: 0.42, ton: T.kol, o: 0.5 }],
      guld: [
        {
          d: (b, h) => `M${b * 0.72} ${h * 0.2} q ${-b * 0.34} ${h * 0.2} ${-b * 0.16} ${h * 0.54}`,
          o: 0.26,
          ljus: true,
        },
      ],
      bakgrundssudd: 15,
      mellansudd: 26,
      kontrast: 1.1,
      vinjett: 0.18,
    },
  },
  {
    /* Spegel och lampa. En rektangulär spegel med guldram och en tänd lampa
       strax utanför den. Mörk vägg. */
    fil: "src/assets/images/galleri-04.jpg",
    bredd: 1200,
    höjd: 1500,
    frö: 69,
    scen: {
      lutning: [0, 0, 0.55, 1],
      toner: [T.ljus, T.varm, T.mörk, T.svart],
      ljus: { x: 0.73, y: 0.2, r: 0.34, form: 1.0, ton: "#FFEBC2", styrka: 1 },
      former: [
        { typ: "stapel", x: 0.1, y: 0.15, b: 0.44, h: 0.58, ton: T.sand, o: 0.38, rx: 0.01 },
        { typ: "cirkel", x: 0.74, y: 0.2, r: 0.07, ton: T.vit, o: 0.7 },
      ],
      guld: [
        {
          d: (b, h) => `M${b * 0.1} ${h * 0.74} V${h * 0.15} H${b * 0.54}`,
          o: 0.3,
          tjocklek: 1.6,
          ljus: true,
        },
      ],
      mellansudd: 55,
      kontrast: 1.1,
      vinjett: 0.19,
    },
  },
  {
    /* Ljusa slingor som sköljs ur. Ljusast av alla bilder – nästan bara vitt
       och sand, med en enda varm skugga nedtill. */
    fil: "src/assets/images/galleri-05.jpg",
    bredd: 1200,
    höjd: 1500,
    frö: 83,
    scen: {
      lutning: [0, 0, 0.7, 1],
      toner: [T.vit, T.ljus, T.sand, T.ljusbrun],
      ljus: { x: 0.42, y: 0.3, r: 0.62, form: 1.0, ton: "#FFFDF8", styrka: 0.8 },
      former: [
        { typ: "cirkel", x: 0.52, y: 0.66, r: 0.34, ton: T.varm, o: 0.3 },
        { typ: "stapel", x: -0.05, y: 0.9, b: 1.1, h: 0.16, ton: T.brun, o: 0.3, rx: 0.002 },
      ],
      guld: [
        { d: (b, h) => `M${b * 0.16} ${h * 0.26} q ${b * 0.32} ${h * 0.22} ${b * 0.66} ${h * 0.04}`, o: 0.3 },
      ],
      mellansudd: 44,
      kontrast: 1.06,
      vinjett: 0.1,
    },
  },
  {
    /* Skäggkanter formas med rakkniv. Mörkast av alla, hårt sidoljus från
       höger och en skarp guldlinje där kniven fångar ljuset. */
    fil: "src/assets/images/galleri-06.jpg",
    bredd: 1400,
    höjd: 1050,
    frö: 97,
    scen: {
      lutning: [0, 0, 1, 0.35],
      toner: [T.svart, T.kol, T.brun, T.ljusbrun],
      ljus: { x: 0.8, y: 0.42, r: 0.42, form: 1.0, ton: "#FFDFAE", styrka: 0.8 },
      former: [{ typ: "cirkel", x: 0.32, y: 0.62, r: 0.34, ton: T.svart, o: 0.6 }],
      guld: [{ d: (b, h) => `M${b * 0.5} ${h * 0.9} L${b * 0.93} ${h * 0.16}`, o: 0.5, ljus: true, tjocklek: 2 }],
      mellansudd: 40,
      korn: 13,
      kontrast: 1.14,
      vinjett: 0.23,
    },
  },
  {
    /* Kammar och saxar upphängda vid stationen. Fyra lodräta föremål mot
       ljus vägg, med en guldskena över dem. */
    fil: "src/assets/images/galleri-07.jpg",
    bredd: 1200,
    höjd: 1500,
    frö: 113,
    scen: {
      lutning: [0, 0, 0.25, 1],
      toner: [T.ljus, T.sand, T.brun, T.kol],
      ljus: { x: 0.5, y: 0.26, r: 0.55, form: 1.0, ton: "#FFF2DC", styrka: 0.7 },
      former: [
        { typ: "stapel", x: 0.17, y: 0.2, b: 0.045, h: 0.4, ton: T.svart, o: 0.5, rx: 0.02 },
        { typ: "stapel", x: 0.32, y: 0.2, b: 0.045, h: 0.48, ton: T.svart, o: 0.55, rx: 0.02 },
        { typ: "stapel", x: 0.47, y: 0.2, b: 0.045, h: 0.37, ton: T.svart, o: 0.46, rx: 0.02 },
        { typ: "stapel", x: 0.62, y: 0.2, b: 0.045, h: 0.44, ton: T.svart, o: 0.5, rx: 0.02 },
        { typ: "stapel", x: -0.05, y: 0.72, b: 1.1, h: 0.34, ton: T.mörk, o: 0.46, rx: 0.002 },
      ],
      guld: [{ d: (b, h) => `M0 ${h * 0.198} H${b}`, o: 0.44, tjocklek: 1.6 }],
      mellansudd: 34,
      kontrast: 1.1,
      vinjett: 0.16,
    },
  },
  {
    /* Salongen sedd från entrén. Ett ljust dörrparti mitt i bilden med mörka
       karmar på båda sidor – den enda bilden med en tydlig mittaxel. */
    fil: "src/assets/images/galleri-08.jpg",
    bredd: 1200,
    höjd: 1500,
    frö: 129,
    scen: {
      lutning: [0, 0, 1, 0.75],
      toner: [T.kol, T.brun, T.sand, T.vit],
      ljus: { x: 0.54, y: 0.42, r: 0.3, form: 1.35, ton: "#FFFBF0", styrka: 1 },
      former: [
        { typ: "stapel", x: 0.38, y: 0.08, b: 0.34, h: 0.78, ton: T.vit, o: 0.42, rx: 0.006 },
        { typ: "stapel", x: -0.05, y: -0.05, b: 0.28, h: 1.1, ton: T.svart, o: 0.55, rx: 0.002 },
        { typ: "stapel", x: 0.82, y: -0.05, b: 0.25, h: 1.1, ton: T.svart, o: 0.5, rx: 0.002 },
      ],
      guld: [{ d: (b, h) => `M${b * 0.372} ${h * 0.06} V${h * 0.87}`, o: 0.36, ljus: true }],
      mellansudd: 70,
      kontrast: 1.12,
      vinjett: 0.17,
    },
  },
];

/* --------------------------------------------------------------- delningsbild */

/* Bilden som visas när någon delar en länk till sajten i sociala medier.
   Svart botten, guldmärket och namnet – samma miljö som logotypen. */
async function delningsbild() {
  const bredd = 1200;
  const höjd = 630;

  const bakgrund = await sharp(
    bakgrundSvg({
      bredd,
      höjd,
      nästa: slump(200),
      scen: {
        lutning: [0, 0, 1, 1],
        toner: ["#2A2116", T.kol, "#0C0A08"],
      },
    }),
  )
    .blur(46)
    .composite([
      {
        input: await sharp(
          ljusSvg({
            bredd,
            höjd,
            ljus: { x: 0.22, y: 0.42, r: 0.5, form: 1.1, ton: "#8A6A32", styrka: 0.8 },
          }),
        )
          .blur(50)
          .png()
          .toBuffer(),
        blend: "screen",
      },
    ])
    .toBuffer();

  const märke = `<svg xmlns="http://www.w3.org/2000/svg" width="${bredd}" height="${höjd}" viewBox="0 0 ${bredd} ${höjd}">
    <g transform="translate(96 226) scale(2.05)">
      <circle cx="24" cy="24" r="22.2" fill="none" stroke="${FÄRG.guldLjus}" stroke-opacity="0.4" stroke-width="1"/>
      <g fill="none" stroke="${FÄRG.guldLjus}" stroke-width="2.1" stroke-linecap="round">
        <path d="M16.6 13.6V34.4"/><path d="m16.6 24.4 15.6-11.2"/><path d="m16.6 24.4 11.1 7.9"/>
      </g>
      <circle cx="30.5" cy="34.4" r="2.4" fill="none" stroke="${FÄRG.guldLjus}" stroke-width="1.7"/>
    </g>
    <text x="240" y="292" font-family="'Liberation Serif', Georgia, serif" font-size="80" fill="${FÄRG.ljus}" letter-spacing="-1">Gnesta Klippet</text>
    <text x="243" y="348" font-family="'Liberation Sans', Helvetica, sans-serif" font-size="24" font-weight="bold" fill="${FÄRG.guldLjus}" letter-spacing="4">FRISÖR I GNESTA</text>
    <path d="M96 430 H1104" stroke="${FÄRG.guldLjus}" stroke-opacity="0.3" stroke-width="1.4"/>
    <text x="96" y="490" font-family="'Liberation Sans', Helvetica, sans-serif" font-size="26" fill="#C2B8A8">Östra Storgatan 2, Gnesta  ·  0158-122 70</text>
  </svg>`;

  await sharp(bakgrund)
    .composite([
      { input: Buffer.from(märke) },
      {
        input: await sharp({
          create: {
            width: bredd,
            height: höjd,
            channels: 3,
            background: "#808080",
            noise: { type: "gaussian", mean: 128, sigma: 8 },
          },
        })
          .png()
          .toBuffer(),
        blend: "overlay",
      },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(resolve(rot, "public/images/og-gnesta-klippet.jpg"));

  return "public/images/og-gnesta-klippet.jpg";
}

/* ------------------------------------------------------------------ körning */

await mkdir(resolve(rot, "src/assets/images"), { recursive: true });
await mkdir(resolve(rot, "public/images"), { recursive: true });

for (const m of motiv) {
  console.log("skrev", await ritaBild(m));
}
console.log("skrev", await delningsbild());
