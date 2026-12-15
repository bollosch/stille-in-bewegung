import type {
  Content,
  EmptyLinkField,
  FilledImageFieldImage,
  FilledLinkToWebField,
  RTParagraphNode,
  RichTextField,
} from "@prismicio/client";

/*
  PLATZHALTER-INHALTE
  Werden NUR genutzt, wenn USE_FALLBACK_CONTENT=true gesetzt ist
  (nur in .env.local, nie auf Vercel) und Prismic keinen Inhalt liefert.
  Die Daten haben genau die Form, die Prismic liefert.
  Kontaktdaten und Personen sind erfunden.
*/

// ---------- kleine Helfer, damit die Daten unten lesbar bleiben ----------

/*
  TODO: Platzhalterfoto von Unsplash (kostenlose Lizenz), später durch
  eigene Fotos aus Prismic ersetzen. Jede URL wurde vorab geprüft (Status 200).
*/
function unsplash(
  photoId: string,
  width: number,
  height: number,
  alt: string,
): FilledImageFieldImage {
  return {
    id: `unsplash-${photoId}`,
    url: `https://images.unsplash.com/photo-${photoId}`,
    dimensions: { width, height },
    edit: { x: 0, y: 0, zoom: 1, background: "transparent" },
    alt,
    copyright: "Unsplash",
  };
}

function paragraph(text: string): RTParagraphNode {
  return { type: "paragraph", text, spans: [] };
}

function richText(first: string, ...rest: string[]): RichTextField {
  return [paragraph(first), ...rest.map(paragraph)];
}

function link(url: string, newTab = false): FilledLinkToWebField<never> {
  return newTab ? { link_type: "Web", url, target: "_blank" } : { link_type: "Web", url };
}

const noLink: EmptyLinkField<"Any", never> = { link_type: "Any" };

// TODO: Platzhalter, später echte Calendly-Adresse aus Prismic.
const bookingLink = link("https://calendly.com", true);

// ---------- Bilder ----------

const images = {
  forest: unsplash(
    "1448375240586-882707db888b",
    6000,
    4000,
    "Sonnenstrahlen fallen durch einen hohen Wald",
  ),
  portrait: unsplash(
    "1545389336-cf090694435e",
    3667,
    4584,
    "Eine Frau steht auf einem Felsen und blickt über den Wald",
  ),
  massage: unsplash(
    "1519823551278-64ac92734fb1",
    2624,
    3936,
    "Ruhige Massage mit sanftem Druck auf dem Rücken",
  ),
  room: unsplash(
    "1515377905703-c4788e51af15",
    5175,
    3450,
    "Hände halten eine braune Glasflasche mit Massageöl",
  ),
  yoga: unsplash(
    "1506126613408-eca07ce68773",
    2202,
    2560,
    "Eine Frau sitzt in Meditationshaltung auf einem Holzboden",
  ),
  groupByWater: unsplash(
    "1775505662410-2ccf0b09a4ad",
    3711,
    2087,
    "Vier Menschen üben Yoga auf Felsen am Wasser",
  ),
  sunrise: unsplash(
    "1524863479829-916d8e77f114",
    6000,
    4000,
    "Eine Frau streckt sich bei Sonnenaufgang auf einem Berggipfel",
  ),
  massageCourse: unsplash(
    "1741522509438-a120c0bb5e88",
    3277,
    4916,
    "Hände massieren achtsam den Rücken eines Menschen",
  ),
  pines: unsplash("1440581572325-0bea30075d9d", 3264, 2448, "Grüne Kiefern im Wald"),
  yogaOutside: unsplash(
    "1447452001602-7090c7ab2db3",
    5184,
    3456,
    "Ein Mensch übt Yoga im Freien",
  ),
  mist: unsplash(
    "1512923927402-a9867a68180e",
    6000,
    4001,
    "Bewaldeter Berg im Nebel",
  ),
  meadow: unsplash(
    "1610344264630-e77bc4bf5983",
    3766,
    5272,
    "Ein Mensch steht auf einer Wiese am Wasser",
  ),
  hands: unsplash(
    "1757689314932-bec6e9c39e51",
    6336,
    9504,
    "Hände massieren mit sanftem Druck einen Unterarm",
  ),
  dusk: unsplash(
    "1502580969434-4550a9e56735",
    4912,
    7360,
    "Grüner Wald in der Abenddämmerung",
  ),
};

// ---------- Startseite ----------

export const fallbackHomepage: Content.HomepageDocument["data"] = {
  meta_title: "Stille in Bewegung · Thai Yoga Massage und Yoga mit Lea",
  meta_description:
    "Thai Yoga Massage, Hatha- und Yin-Yoga sowie Workshops und Retreats mit Lea in Südtirol. Ein ruhiger Raum zum Ankommen.",
  meta_image: {},
  slices: [
    {
      id: "hero-1",
      slice_type: "hero",
      slice_label: null,
      variation: "default",
      version: "initial",
      items: [],
      primary: {
        image: images.forest,
        title: "Stille in Bewegung",
        subtitle: "Verbundenheit leben. Tiefe spüren.",
      },
    },
    {
      id: "about-1",
      slice_type: "about_teaser",
      slice_label: null,
      variation: "default",
      version: "initial",
      items: [],
      primary: {
        image: images.portrait,
        eyebrow: null,
        heading: "Hi, ich bin Lea.",
        text: richText(
          "Ich unterrichte Hatha- und Yin-Yoga und gebe Thai-Yoga-Massagen. Meine Arbeit verkörpert und trägt mein Wissen, meine Stimme und meinen Weg.",
        ),
        link_label: "Mehr erfahren",
        link: link("/ueber-mich"),
      },
    },
    {
      id: "offer-massage",
      slice_type: "offer",
      slice_label: null,
      variation: "default",
      version: "initial",
      items: [],
      primary: {
        eyebrow: "Thai Yoga Massage",
        heading: "Thai Yoga Massage in Südtirol",
        text: richText(
          "Auf der Matte, in bequemer Kleidung, mit ruhigen Dehnungen und gleichmäßigem Druck. Eine Sitzung schenkt dir Zeit, in der du nichts leisten musst.",
          "Der Atem wird langsamer, der Körper darf weit werden. Viele beschreiben danach ein Gefühl von Leichtigkeit und Ruhe.",
        ),
        image: images.massage,
        image_position: "left",
        link_label: "Mehr erfahren",
        link: link("/thai-yoga-massage"),
        booking_label: "Termin anfragen",
        booking_link: bookingLink,
        note_image: images.room,
        note_caption: "Der Heilraum",
      },
    },
    {
      id: "offer-yoga",
      slice_type: "offer",
      slice_label: null,
      variation: "default",
      version: "initial",
      items: [],
      primary: {
        eyebrow: "Hatha & Yin Yoga",
        heading: "Hatha- und Yin-Yoga in Südtirol",
        text: richText(
          "Jede Woche üben wir gemeinsam: kraftvoll und fließend im Hatha Yoga, still und nachgiebig im Yin Yoga. Für Einsteigende und Erfahrene.",
        ),
        image: images.yoga,
        image_position: "right",
        link_label: "Mehr erfahren",
        link: link("/yoga"),
        booking_label: null,
        booking_link: noLink,
        note_image: {},
        note_caption: null,
      },
    },
    {
      id: "events-1",
      slice_type: "events_overview",
      slice_label: null,
      variation: "default",
      version: "initial",
      items: [],
      primary: {
        heading: "Workshops & Retreats",
        intro:
          "Zeit in der Gruppe, um tiefer einzutauchen. Termine und Anmeldung folgen.",
        items: [
          {
            image: images.groupByWater,
            label: "Einmal im Monat",
            title: "Monatlicher Workshop",
            text: "Drei Stunden für ein Thema: Atem, Bewegung und Stille.",
            link_label: null,
            link: noLink,
          },
          {
            image: images.sunrise,
            label: "Einmal im Jahr, mit Elke",
            title: "Körper im Fluss",
            text: "Ein Retreat in der Natur, mit Yoga, Stille und gemeinsamer Zeit.",
            link_label: null,
            link: noLink,
          },
          {
            image: images.massageCourse,
            label: "Kurse mit Bob",
            title: "Thai-Yoga-Massage-Kurse",
            text: "Die Thai Yoga Massage selbst erlernen, Schritt für Schritt.",
            link_label: "Zu Bob Thai",
            link: link("https://www.bobthai.com", true),
          },
        ],
      },
    },
    {
      id: "photos-1",
      slice_type: "photo_grid",
      slice_label: null,
      variation: "default",
      version: "initial",
      items: [],
      primary: {
        heading: "Bewegung, Atem und Stille, drinnen wie draußen.",
        items: [
          { image: images.pines },
          { image: images.yogaOutside },
          { image: images.mist },
          { image: images.meadow },
          { image: images.hands },
          { image: images.dusk },
        ],
      },
    },
    {
      id: "testimonials-1",
      slice_type: "testimonials",
      slice_label: null,
      variation: "default",
      version: "initial",
      items: [],
      primary: {
        heading: "Stimmen",
        // TODO: Platzhalter, später echte Stimmen aus Prismic.
        items: [
          {
            quote: "Ich bin ganz bei mir angekommen. Die Ruhe hat noch lange nachgeklungen.",
            name: "Platzhalter-Stimme",
            place: "Musterdorf",
          },
          {
            quote: "Die Yogastunden sind für mich ein fester, stiller Anker in der Woche.",
            name: "Platzhalter-Stimme",
            place: "Musterdorf",
          },
          {
            quote: "Achtsam, warm und klar. Ich habe mich die ganze Zeit gut aufgehoben gefühlt.",
            name: "Platzhalter-Stimme",
            place: "Musterdorf",
          },
        ],
      },
    },
  ],
};

// ---------- Unterseiten (Schlüssel = UID in Prismic) ----------

export const fallbackPages: Record<string, Content.PageDocument["data"]> = {
  "ueber-mich": {
    title: "Über mich",
    meta_title: "Über mich · Lea Schmidt",
    meta_description:
      "Lea Schmidt unterrichtet Hatha- und Yin-Yoga und gibt Thai Yoga Massagen in Südtirol. Ihr Weg und was ihr wichtig ist.",
    meta_image: {},
    slices: [
      {
        id: "about-offer",
        slice_type: "offer",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          eyebrow: "Lea Schmidt",
          heading: "Mein Weg",
          text: richText(
            "Platzhalter: Hier erzählt Lea, wie sie zum Yoga und zur Thai Yoga Massage gefunden hat, welche Ausbildungen sie begleitet haben und was sie bis heute daran berührt.",
            "Der ausführliche Text folgt.",
          ),
          image: images.portrait,
          image_position: "left",
          link_label: null,
          link: noLink,
          booking_label: null,
          booking_link: noLink,
          note_image: {},
          note_caption: null,
        },
      },
      {
        id: "about-values",
        slice_type: "rich_text",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          heading: "Was mir wichtig ist",
          text: richText(
            "Platzhalter: Ein ruhiger, achtsamer Raum, in dem du so sein darfst, wie du gerade bist. Zeit statt Eile, Zuhören statt Leistung.",
            "Der ausführliche Text folgt.",
          ),
        },
      },
      {
        id: "about-cta",
        slice_type: "cta_band",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          heading: "Lerne mich kennen",
          text: "Bei einer Massage oder in einer Yogastunde.",
          button_label: "Termin anfragen",
          button_link: bookingLink,
        },
      },
    ],
  },

  "thai-yoga-massage": {
    title: "Thai Yoga Massage in Südtirol",
    meta_title: "Thai Yoga Massage in Südtirol · Stille in Bewegung",
    meta_description:
      "Thai Yoga Massage mit Lea: ruhige Dehnungen und achtsamer Druck auf der Matte. Ablauf, Dauer und Antworten auf häufige Fragen.",
    meta_image: {},
    slices: [
      {
        id: "massage-offer",
        slice_type: "offer",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          eyebrow: "Thai Yoga Massage",
          heading: "Achtsame Berührung auf der Matte",
          text: richText(
            "Die Thai Yoga Massage verbindet sanfte Dehnungen, rhythmischen Druck und bewusstes Atmen. Du liegst bekleidet auf einer weichen Matte und darfst einfach empfangen.",
            "Platzhalter: Der ausführliche Text folgt.",
          ),
          image: images.massage,
          image_position: "left",
          link_label: null,
          link: noLink,
          booking_label: "Termin anfragen",
          booking_link: bookingLink,
          note_image: images.room,
          note_caption: "Der Heilraum",
        },
      },
      {
        id: "massage-flow",
        slice_type: "rich_text",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          heading: "Ablauf einer Sitzung",
          text: richText(
            "Wir beginnen mit einem kurzen Gespräch: Wie geht es dir heute, was brauchst du? Danach folgt die Massage in Ruhe und ohne Eile.",
            "Zum Abschluss bleibt Zeit zum Nachspüren, mit einer Tasse Tee.",
          ),
        },
      },
      {
        id: "massage-facts",
        slice_type: "fact_list",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          heading: "Auf einen Blick",
          // TODO: Platzhalter-Angaben, echte Werte folgen aus Prismic.
          items: [
            { label: "Dauer", value: "90 Minuten (Platzhalter)" },
            { label: "Ausgleich", value: "folgt" },
            { label: "Ort", value: "Heilraum in Musterdorf" },
            { label: "Kleidung", value: "bequem, lange Hose und Oberteil" },
          ],
        },
      },
      {
        id: "massage-faq",
        slice_type: "faq",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          heading: "Häufige Fragen",
          items: [
            {
              question: "Was ziehe ich an?",
              answer: richText(
                "Bequeme Kleidung, in der du dich gut bewegen kannst, zum Beispiel eine lange Hose und ein Shirt. Öl wird nicht verwendet.",
              ),
            },
            {
              question: "Brauche ich Vorerfahrung?",
              answer: richText(
                "Nein. Du musst nichts können oder vorbereiten. Ich begleite dich durch die ganze Sitzung.",
              ),
            },
            {
              question: "Wie frage ich einen Termin an?",
              answer: richText(
                "Über den Knopf „Termin anfragen“ wählst du einen freien Termin aus.",
              ),
            },
          ],
        },
      },
      {
        id: "massage-cta",
        slice_type: "cta_band",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          heading: "Zeit für dich",
          text: "Wähle einen Termin, der zu dir passt.",
          button_label: "Termin anfragen",
          button_link: bookingLink,
        },
      },
    ],
  },

  yoga: {
    title: "Hatha- und Yin-Yoga in Südtirol",
    meta_title: "Hatha- und Yin-Yoga in Südtirol · Stille in Bewegung",
    meta_description:
      "Wöchentliche Hatha- und Yin-Yoga-Stunden mit Lea in Südtirol. Für Einsteigende und Erfahrene. Zeiten, Ort und häufige Fragen.",
    meta_image: {},
    slices: [
      {
        id: "yoga-offer",
        slice_type: "offer",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          eyebrow: "Hatha & Yin Yoga",
          heading: "Kraft und Stille im Wechsel",
          text: richText(
            "Im Hatha Yoga verbinden wir Atem und Bewegung zu einem ruhigen, kraftvollen Fluss. Im Yin Yoga bleiben wir länger in sanften Haltungen und lassen los.",
            "Platzhalter: Der ausführliche Text folgt.",
          ),
          image: images.yoga,
          image_position: "right",
          link_label: null,
          link: noLink,
          booking_label: null,
          booking_link: noLink,
          note_image: {},
          note_caption: null,
        },
      },
      {
        id: "yoga-facts",
        slice_type: "fact_list",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          heading: "Wöchentliche Stunden",
          // TODO: Platzhalter-Zeiten, echte Werte folgen aus Prismic.
          items: [
            { label: "Hatha Yoga", value: "Dienstag, 18:30 Uhr (Platzhalter)" },
            { label: "Yin Yoga", value: "Donnerstag, 19:00 Uhr (Platzhalter)" },
            { label: "Ort", value: "Musterstraße 1, 12345 Musterdorf" },
            { label: "Mitbringen", value: "bequeme Kleidung, gern eine Decke" },
          ],
        },
      },
      {
        id: "yoga-faq",
        slice_type: "faq",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          heading: "Häufige Fragen",
          items: [
            {
              question: "Kann ich ohne Vorerfahrung mitmachen?",
              answer: richText(
                "Ja. Die Stunden sind für alle offen. Ich zeige Varianten, sodass jede und jeder im eigenen Tempo üben kann.",
              ),
            },
            {
              question: "Was ist der Unterschied zwischen Hatha und Yin?",
              answer: richText(
                "Hatha Yoga ist aktiver und fließender. Yin Yoga ist ruhig: Die Haltungen werden mehrere Minuten gehalten.",
              ),
            },
            {
              question: "Gibt es Matten vor Ort?",
              answer: richText("Ja, Matten und Kissen sind vorhanden."),
            },
          ],
        },
      },
      {
        id: "yoga-cta",
        slice_type: "cta_band",
        slice_label: null,
        variation: "default",
        version: "initial",
        items: [],
        primary: {
          heading: "Komm zu einer Stunde",
          text: "Frag einfach einen Platz an.",
          button_label: "Platz anfragen",
          button_link: bookingLink,
        },
      },
    ],
  },
};
