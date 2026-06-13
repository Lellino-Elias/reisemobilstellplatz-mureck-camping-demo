import type { CampsiteConfig } from "../types";

/**
 * Reisemobilstellplatz Mureck — honest, source-grounded config (caged build).
 * Quelle: reisemobilstellplatz-mureck.at (raw/digest). Bildlage: ALLE eigenen Platz-Fotos
 * sind < 800px (tooSmall) → nicht verwendbar; einziges großes, echtes Foto ist die
 * Platz-Ansicht aus dem Reservierungs-Widget → Hero. Bild-arme Sektionen bleiben bewusst
 * leer (Template blendet sie sauber aus). Empfehlung: Tier 1b Foto-Enrichment.
 */
const IMG = "/campsites/reisemobilstellplatz-mureck";

const reisemobilstellplatzMureck: CampsiteConfig = {
  name: "Reisemobilstellplatz Mureck",
  shortName: "Mureck",
  slug: "reisemobilstellplatz-mureck",
  ort: "Mureck",
  region: "Südoststeiermark",
  brandKind: "Reisemobilstellplatz",
  regionLong: "Mur-Auen-Land · Südoststeiermark · Österreich",

  heroVariant: "center",

  claim: "Dein Stellplatz mitten im Mur-Auen-Land",
  claimEmphasis: "im Mur-Auen-Land",
  emailDetail: "der freie Eintritt ins Erlebnisbad direkt nebenan",
  intro:
    "Eben, beschattet und nur einen Schritt vom Erlebnisbad: Hier stellst du dein Reisemobil am Rand der Murauen ab — gratis ins Bad nebenan, rund um die Uhr offen und keine zehn Kilometer von der Autobahn.",

  statement: {
    text: "Von der Autobahn ist es kaum ein Sprung — und doch stehst du am Rand einer der größten Auenlandschaften Österreichs.",
    emphasis: "am Rand",
  },

  // Keine ehrlich belegbaren 3 Foto-Pillars (nur ein großes echtes Foto vorhanden) → leer,
  // BrandStatement blendet sich aus.
  pillars: [],

  usps: [
    "Ganzjährig & 24 h offen",
    "Gratis ins Erlebnisbad",
    "Hundegarten mit Hundedusche",
    "Brötchenservice & Café",
    "Fahrrad- & E-Bike-Verleih",
    "Kostenloses WLAN",
  ],

  trust: {
    heading: "Warum du in Mureck länger bleibst",
    headingEmphasis: "länger bleibst",
    intro:
      "Vom promobil-Magazin zum Stellplatz des Monats gekürt: 82 ebene Plätze am Rand der Murauen, gepflegtes Sanitärgebäude, Hundegarten und Brötchenservice — Schiffsmühle, Murturm und der Murradweg liegen direkt vor dem Vorzelt.",
  },

  awards: [{ label: "promobil · Stellplatz des Monats Juli 2020" }],

  hero: {
    aerial: { src: `${IMG}/hero-stellplatz.webp`, alt: "Reisemobilstellplatz Mureck — ebene Plätze unter Bäumen" },
  },

  // Bild-arm: keine ehrlich bebilderbaren Feature-Karten übrig → Sektion blendet sich aus.
  camping: {
    heading: "Alles da am Platz",
    intro:
      "82 ebene Stellplätze auf Schotter und Rasen, teils schattig und beleuchtet — mit Ver- & Entsorgung, gepflegtem Sanitärgebäude und Hundegarten.",
    features: [],
  },

  anreise: {
    heading: "Eine Abfahrt, einmal abbiegen",
    modes: [
      {
        title: "Mit dem Wohnmobil",
        text: "Über die A9 bis Abfahrt Gersdorf, dann rund 9,5 km auf der B69 nach Mureck — an der ersten Ampel rechts, nach 300 m bist du da.",
      },
      {
        title: "Mit dem Rad",
        text: "Der Murradweg R2 führt direkt am Platz vorbei — vom Ursprung der Mur bis ins Dreiländereck Österreich–Slowenien–Ungarn.",
      },
    ],
  },

  // Kein Bestand an 4 verwendbaren, ungenutzten Fotos → Galerie bleibt leer (blendet sich aus).
  galerie: {
    heading: "Eindrücke aus Mureck",
    headingEmphasis: "Mureck",
    intro: "Ein paar Eindrücke vom Platz und dem Mur-Auen-Land rundherum.",
    tag: "Mur-Auen-Land",
    images: [],
  },

  booking: {
    heading: "Sichere dir deinen Platz in Mureck",
    headingEmphasis: "deinen Platz",
    intro:
      "Wähle Stellplatz-Größe, Zeitraum und Personen — eine Anzahlung brauchst du nicht, dein Wort genügt. Wir bestätigen dir deinen Platz persönlich.",
    pricesArePlaceholder: false,
    priceNote:
      "Stellplatz pro Nacht · zzgl. Nächtigungsabgabe € 2 pro Person/Tag (Kinder bis 15 frei) · inkl. Ver-/Entsorgung, Sanitär & freiem Eintritt ins Erlebnisbad · ab 7 Tagen günstiger.",
    highlight: {
      title: "Erlebnisbad gratis",
      text: "Als unser Gast hast du freien Eintritt ins Erlebnisbad Mureck gleich nebenan.",
    },
    categories: [
      { id: "standard", label: "Stellplatz bis 10 m", perNight: 25, perExtraGuest: 2 },
      { id: "strom", label: "Stellplatz mit Strom", perNight: 30, perExtraGuest: 2 },
      { id: "komfort", label: "Komfortplatz 10 × 10 m", perNight: 40, perExtraGuest: 2 },
      { id: "gross", label: "Großmobil über 10 m", perNight: 45, perExtraGuest: 2 },
    ],
  },

  kontakt: {
    tel: "+43 676 911 4011",
    telHref: "tel:+436769114011",
    mail: "office@reisemobilstellplatz-mureck.at",
    adresse: "Austraße 9 · 8480 Mureck · Österreich",
    coords: { lat: 46.704396, lng: 15.773031 },
  },

  languages: ["DE"],

  nav: [
    { label: "Der Platz", href: "#top" },
    { label: "Anfahrt", href: "#anreise" },
    { label: "Preise & Anfrage", href: "#booking" },
  ],
};

export default reisemobilstellplatzMureck;
