<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


---

# Projekt-Briefing: Stille in Bewegung

Dieses Briefing gilt für jede Aufgabe. Der von Next.js generierte Text
oberhalb bleibt gültig.

## 1. Projekt
Portfolio-Website von Lea Schmidt. Angebote:
1. Thai Yoga Massage (Hauptangebot, wichtigste Einnahmequelle, daher an
   erster Stelle und mit klarem Termin-Button)
2. Hatha- und Yin-Yoga (wöchentliches Angebot)
3. Workshops und Retreats (monatlicher 3-Stunden-Workshop, "Körper im
   Fluss"-Retreat mit Elke einmal im Jahr, Thai-Yoga-Massage-Kurse mit Bob)
Titel der Seite: "Stille in Bewegung". Untertitel: "mit Lea · Raum für Yoga
und Thai Yoga Massage". Sprache: Deutsch.
Ziel: Besucher:innen fühlen sich willkommen, verstehen die Angebote
schnell und fragen einen Termin an.

## 2. Arbeitsweise
Die Nutzerin hat kaum Programmiererfahrung und will lernen.
- Erkläre kurz und in einfachem Deutsch, was du tust und warum.
- Arbeite in kleinen, überprüfbaren Schritten.
- Nenne vor jeder Änderung, welche Dateien du anlegst oder änderst.
- Lösche oder überschreibe nichts Bestehendes ohne Rückfrage.
- Die Nutzerin hat keine Designerfahrung: Triff Gestaltungsentscheidungen
  selbst, begründe sie in einem Satz.
- Committe nicht selbst. Schlage nach jedem sinnvollen Schritt eine
  Commit-Nachricht vor.
- Führe vor jeder Fertigmeldung npm run lint und npm run build aus
  und berichte das Ergebnis. Stelle sicher, dass es nach jeder Änderung keine Lint-Fehlermeldungen gibt.
- Nutze für Prismic die aktuelle Prismic-CLI (npx prismic ...), nicht
  das veraltete Slice Machine (@slicemachine/init). Bei Zweifeln gilt
  die Doku auf prismic.io/docs, nicht dein Gedächtnis.
- Beachte die Next.js-16-Besonderheiten (z. B. params ist ein Promise).

## 3. Stimmung und Gestaltungsprinzipien
Stimmung: naturverbunden, ruhig, geerdet, sanft, verbunden, kraftvoll,
zentriert.
- Referenz für Aufbau und Atmosphäre: melissa-ari.com. Eng daran
  orientieren, aber keine Texte, Bilder oder Logos übernehmen.
- Viel Weiß und Cremeweiß, großzügiger Weißraum, wenig Dekoration,
  wenige große Fotos, feine Haarlinien statt Kästen und Schatten.
- Schwarz-Weiß-Basis, Sekundärfarben nur Grün und Blau.
- KEIN Rot, Rosa, Violett oder Orange, auch nicht für Fehlermeldungen
  oder Hover-Effekte, falls nicht anders gewünscht.
- Nicht nach Baukasten aussehen: einheitliche Bildformen (Bilder mit
  oben abgerundetem Bogen, Foto-Raster als Quadrate), ruhige
  Typografie, durchgängiger Rhythmus der Abstände.
- Konsistenz vor Effekten: Gleiche Dinge sehen überall gleich aus.

## 4. Farben (CSS-Variablen in app/globals.css, Tailwind-Namen
## daraus ableiten)
Nie Hex-Werte in Komponenten schreiben, nur diese Tokens verwenden.
Diese Werte sind Startwerte und werden später im Browser feinjustiert.

Gemeinsam für alle Themes:
- paper:      #FAF7F1  (Seitenhintergrund, warm cremig; 13.12.2026
  von #F8F5EE aufgehellt)
- surface:    #FFFFFF  (Karten, helle Flächen)
- ink:        #1E2321  (Text, Überschriften, fast schwarz)
- ink-soft:   #4F5A54  (Fließtext sekundär)
- line:       #E5DFD4  (Haarlinien)

Pro Theme (gesetzt über data-theme am <html>-Element):
- Theme "salbei" (Standard): accent #8FA896, accent-soft #E4EBE2,
  accent-deep #4F6B58, deep #152330 (schieferblau),
  on-deep-soft #C3CBD0, on-deep-accent #B9CDBE
- Theme "wasser":            accent #8AA9B8, accent-soft #E1EAEE,
  accent-deep #3E6475, deep #111E33 (nachtblau),
  on-deep-soft #C0C9D4, on-deep-accent #B4CAD6
- Theme "waldsee":           accent #5E8A8C, accent-soft #DCE8E6,
  accent-deep #2F5558, deep #0E222B (petrolblau),
  on-deep-soft #BDCCCE, on-deep-accent #A9C9C6
- on-deep: #FAF7F1 (Überschriften auf deep, für alle Themes gleich)

Dunkle Kontrastflächen: deep als Hintergrund mit heller Schrift, für den
Footer und evtl. das Foto-Raster. Im Code genügt die Klasse
surface-deep am Abschnitt; sie färbt Text, Labels, Knöpfe (als Kontur)
und Fokusrahmen passend um.

Verwendung: accent-soft als Abschnittshintergrund im Wechsel mit paper,
accent-deep für Buttons und Links (weißer Text darauf muss Kontrast
mindestens 4.5:1 haben), accent für Details und Linien.
Ein temporärer ThemeSwitcher (3 Farbpunkte, unten rechts) erlaubt das
Umschalten und speichert die Wahl in localStorage. Er ist klar als
TEMPORÄR kommentiert und lässt sich mit einer Zeile in layout.tsx
entfernen.

Entscheidung: Die drei Themes (salbei, wasser, waldsee) sind zunächst bestätigt.
Standard ist "salbei". Der ThemeSwitcher bleibt, bis echte
Fotos eingebaut sind, dann wird ein Theme fest gewählt.

## 5. Typografie (über next/font/google)
- Überschriften (h1–h3): in Erprobung (seit 13.12.2026). Kleinbuchstaben,
  wo möglich: Fraunces und Gilda in normaler Schreibweise, nur Julius in
  GROSSBUCHSTABEN (hat keine echten Kleinbuchstaben). Drei Schriften, wählbar
  über den temporären Umschalter (data-font am <html>, localStorage
  "sib-font"). Cormorant Garamond und Tenor Sans sind entfernt.
- Fraunces (seit 13.12.2026, ersetzt Tenor Sans): kostenlose Alternative
  zu TAN Mon Chéri (SIL Open Font License, auch kommerziell). Variable
  Schrift in der weichen Einstellung: Strichstärke 300, SOFT 100 (weich),
  WONK 1 (verspielte Formen). Hat einen echten Kursivschnitt, der bei
  Bedarf zusätzlich geladen werden kann.
- Leitsatz/Untertitel (.text-lead): dieselbe Schrift wie die
  Überschriften, aber in normaler Schreibweise, nicht kursiv. Hinweis:
  Julius Sans One hat keine echten Kleinbuchstaben (zeigt Kapitälchen).
- Technik: CSS-Variable --font-heading samt --heading-scale,
  --heading-weight, --heading-variation, --heading-transform und
  Buchstabenabstand je Schrift in app/globals.css. Nach der Entscheidung
  die nicht gewählten Schriften aus app/layout.tsx und globals.css
  entfernen.

Legende des temporären Umschalters (unten rechts, Knöpfe von links
nach rechts):
| Reihe            | Knopf 1             | Knopf 2           | Knopf 3            |
|------------------|---------------------|-------------------|--------------------|
| oben: Schrift    | Julius Sans One     | Fraunces (soft)   | Gilda Display      |
|                  | (Standard, Caps)    | (weiche Serife)   | (Serifenschrift)   |
| unten: Farbe     | Salbei (Standard)   | Wasser            | Waldsee            |
|                  | grün, schieferblau  | blau, nachtblau   | türkis, petrolblau |
- Weitere Wunschschrift: Badger (nicht bei Google Fonts). Nur einbindbar
  über next/font/local mit eigenen Webfont-Dateien (.woff2) und einer
  Lizenz, die Web-Nutzung erlaubt. Dateien liefert die Nutzerin.
  Gleiches gilt für TAN Mon Chéri (kommerzielle Schrift; kostenlose
  Versionen erlauben meist nur private Nutzung, Lizenz vor dem
  Einbinden prüfen).
- Fließtext: Jost (Regular/Medium), mindestens 17px, Zeilenhöhe ~1.7.
- Labels, Navigation, Buttons: Jost, Versalien, kleine Größe, weiter
  Buchstabenabstand (~0.16em).
- Größen fließend über clamp(), keine festen Breakpoint-Sprünge.

## 6. Layout und Verhalten
- Mobile-first. Jede Komponente wird zuerst für 375px Breite gebaut.
- Inhaltsbreite max. 1200px, großzügiges Seitenpadding.
- Hero: Vollbild-Foto (100svh, min. 560px) mit dezentem Verlauf für
  Lesbarkeit, Titel in Weiß. Im Hero ist KEIN Menü, nur das weiße Logo
  oben mittig.
- Header (Menü): erscheint erst, wenn der Hero aus dem Bild gescrollt
  ist, und gleitet sanft von oben herein (IntersectionObserver auf dem
  Hero, kein Scroll-Listener). Höhe 64px, Hintergrund paper mit leichter
  Transparenz und Blur, Haarlinie unten. Links Logo und Wortmarke,
  rechts Menü, letzter Eintrag "Kontakt". Mobil: Hamburger öffnet ein
  Vollbild-Overlay.
- Anker-Navigation mit sanftem Scrollen (nur wenn der Nutzer keine
  reduzierte Bewegung wünscht) und scroll-margin-top wegen des Headers.
- Angebots-Abschnitte: Desktop zweispaltig, Bild und Text leicht
  vertikal versetzt, Bild abwechselnd links und rechts. Mobil
  gestapelt, Bild und Text exakt gleich breit, ohne Überlappung.
- Animationen: sanft. Einblenden beim Scrollen (Opacity plus 16px
  Slide, 700ms, ease-out, nur einmal), Hero-Foto mit sehr langsamem
  Zoom und leichtem Parallax (Foto scrollt langsamer als der Titel, reines
  CSS). Menüleiste 600ms, mobiles Menü 300ms (16.12.2026). Alles abschaltbar über prefers-reduced-motion.
  Zunächst ohne Animations-Bibliothek, nur CSS und eine kleine
  Reveal-Komponente.
- Hover-Effekte nur in @media (hover: hover). Fokus-Zustände sichtbar
  (accent-deep Outline), nie rot.

## 7. Aufbau der Startseite (Reihenfolge, Anker in Klammern)
1. Hero: Foto mit Titel "Stille in Bewegung", darunter "Verbundenheit
   leben. Tiefe spüren." (13.12.2026)
2. Über mich: Foto, ohne Überzeile, große Überschrift "Hi, ich bin
   Lea.", kurzer Text, Link "Mehr erfahren" auf die eigene Seite
   /ueber-mich (auch im Menü)
3. Thai Yoga Massage: Bild, kurzer Text, Button
   "Termin anfragen" (verweist auf calendly.com), Link "Mehr erfahren"
   auf /thai-yoga-massage. Optional ein zweites Bild
   mit Bildunterschrift für den Behandlungsraum ("Heilraum")
4. Hatha & Yin Yoga: Bild, kurzer Text zum wöchentlichen
   Angebot, Link "Mehr erfahren" auf /yoga (geändert am 13.12.2026).
   Menü: Über mich, Massage und Yoga führen auf eigene Seiten,
   Workshops (#events) und Kontakt (#kontakt) auf Abschnitte der Startseite.
5. Workshops & Retreats (#events): drei Karten (Monatlicher Workshop,
   Körper im Fluss, Thai-Yoga-Massage-Retreats/Kurse) plus Link zur
   externen Veranstaltungsplattform (URL aus Prismic-Settings). Die Karte "Thai-Yoga-Massage-Kurse mit Bob" verlinkt auf www.bobthai.com (neuer Tab). Kursdetails folgen später, Karten ohne Link-Feld zeigen nur Text. Ist events_platform_link leer, wird der Plattform-Link ausgeblendet.
6. Foto-Raster: Satz plus 6 quadratische Fotos (mobil 2x3, Desktop 3x2)
7. Stimmen (#stimmen): Testimonials
8. Footer (#kontakt): Logo, Name, Kontaktdaten (Adresse, E-Mail,
   Telefon), Icons zu Instagram und SoundCloud, darunter Zeile mit
   Impressum | AGB | Datenschutz. Social-Icons als eigene inline SVGs,
   keine Icon-Bibliothek. Telefon und E-Mail über ProtectedContact, müssen bestmöglich vor Crawling geschützt werden (siehe Abschnitt 11 in diesem Dokument).
9. Neuen Slice faq ergänzen (heading, items mit question und answer).

## 8. Weitere Seiten (spätere Phase)
Alle als Prismic-Dokumente vom Typ page mit einer Slice-Zone, über
eine dynamische Route app/[uid]/page.tsx:
/ueber-mich, /thai-yoga-massage, /yoga, /workshops-retreats (ausführlich, mehr
Bilder, Preise und Termine), /impressum, /datenschutz, /agb.
Ein Link-Button in einem Slice wird nur angezeigt, wenn das Link-Feld
in Prismic ausgefüllt ist.

## 9. Prismic-Strategie
Setup: npx prismic init (macht die Nutzerin selbst, braucht Login).
Nutze danach exakt die erzeugte Struktur (prismicio.ts,
prismic.config.json, slice-simulator, Preview-Routen). Verschiebe
nichts. Importiere Slices über @/slices.

Dokumenttypen:
- settings (Single): site_title, tagline, email, phone, address
  (Text, mehrzeilig), instagram_url (Link), soundcloud_url (Link),
  events_platform_label, events_platform_link, nav (Gruppe: label, link),
  legal_links (Gruppe: label, link)
- homepage (Single): slices, meta_title, meta_description
- page (wiederholbar, UID): title, slices, meta_title,
  meta_description, meta_image
Slices (API-IDs in snake_case, Bilder immer mit Alt-Text-Feld):
- hero: image, title, subtitle
- about_teaser: image, eyebrow, heading, text (Rich Text),
  link_label, link
- offer: eyebrow, heading, text (Rich Text), image, image_position
  (Auswahl: left/right), link_label, link, booking_label, booking_link,
  note_image, note_caption (beide optional, für den Heilraum)
- events_overview: heading, intro, items (Gruppe: image, label,
  title, text, link_label, link)
- photo_grid: heading, items (Gruppe: image), vorgesehen sind 6 Bilder
- testimonials: heading, items (Gruppe: quote, name, place)
- rich_text: heading, text
- fact_list: heading, items (Gruppe: label, value) für Preise/Termine
- cta_band: heading, text, button_label, button_link

Rendering: PrismicNextImage, PrismicNextLink, PrismicRichText,
SliceZone. Slice-Komponenten kennen nur Prismic-Daten.

Platzhalter-Strategie:
- Platzhalterinhalte liegen in content/fallback.ts in genau der Form,
  die Prismic liefert, keine as unknown as-Tricks.
- Sie werden NUR genutzt, wenn die Umgebungsvariable
  USE_FALLBACK_CONTENT=true gesetzt ist (nur in .env.local, nie auf
  Vercel). Ohne die Variable und ohne Prismic-Inhalt: klare Fehlermeldung
  bzw. notFound().
- Platzhalterfotos: kostenlose Stockfotos (Unsplash), Stimmung
  naturverbunden, ruhig, Yoga, Massage, Natur, Licht. Prüfe jede URL
  vorab im Terminal (HTTP-Status 200), erfinde keine Bild-IDs. Wenn
  keine verifizierte URL verfügbar ist: lokales neutrales Platzhalterbild
  in /public/placeholders. Jedes Platzhalterbild bekommt einen
  TODO-Kommentar. next.config erlaubt images.prismic.io und
  images.unsplash.com.
- Platzhalter-Person: Lea Schmidt. Kontaktdaten sind offensichtlich
  fiktiv (hallo@beispiel.de, +49 123 4567890, Musterstraße 1,
  12345 Musterdorf).

## 10. Mobile und Qualität
- Keine horizontale Scrollbar auf 320px bis Desktop.
- Tippflächen mindestens 44x44px. Telefon als tel:-Link, E-Mail als
  mailto:-Link.
- Bilder über next/image mit sinnvollem sizes, Hero mit preload (Next.js 16,
  ersetzt das veraltete priority).
- Server Components als Standard, "use client" nur wo nötig (Header,
  ThemeSwitcher, Reveal).
- Semantisches HTML, genau ein h1 pro Seite, saubere Überschriften-
  Hierarchie, Alt-Texte, sichtbarer Fokus, ausreichende Kontraste.
- Striktes TypeScript, kein any.
- Logo: kreisrund, evtl. Halbmond zeigen. davor stilisierter, auffliegender Kolibri, Schnabel zeigt nach rechts
  oben, wenige geschwungene Linien, einfarbig über currentColor, lesbar
  von 24px bis 120px. Als Komponente components/Logo.tsx.
  Entschieden (15.12.2026): Variante C. Voller Mond als gefüllte
  Kreisfläche, davor der Kolibri aus der Vorlage der Nutzerin (exakt
  nachgezeichnet, Schnabel dünner und länger). Im Mond ist der Vogel
  ausgespart, Flügel- und Schnabelspitzen ragen gefüllt heraus. Ein
  einziger SVG-Pfad mit fill-rule evenodd, ohne Masken/IDs.

## 11. Kontaktdaten vor Crawlern schützen
- E-Mail und Telefon liegen in Prismic (settings), stehen aber nie als
  Klartext oder mailto:/tel:-Link im ausgelieferten HTML von Startseite
  und Footer.
- Komponente `ProtectedContact`: Der Server kodiert den Wert (Base64),
  eine kleine Client-Komponente zeigt Buttons "E-Mail anzeigen" und
  "Telefon anzeigen". Beim Klick wird dekodiert und ein echter
  mailto:/tel:-Link eingeblendet. Tastaturbedienbar, mit aria-live.
  <noscript>: Hinweis auf den Termin-Link.
- Kommentar im Code: Das schützt vor einfachen Massen-Sammlern, nicht vor
  Bots, die JavaScript ausführen.
- Kontaktdaten nie in Meta-Tags, JSON-LD, Alt-Texten oder URLs.
- Ausnahme: Impressum und Datenschutz zeigen die Pflichtangaben im
  Klartext (aus Prismic-Rich-Text). Diese Texte liefert die Nutzerin.
- Hauptweg für Anfragen: Termin-Button mit Calendly-Link (Platzhalter
  https://calendly.com, später echte URL aus Prismic). Nur als Link in
  neuem Tab (rel="noopener noreferrer"), KEIN eingebettetes Widget.

## 12. SEO und Auffindbarkeit
- Jede Seite: eigener <title> (ca. 60 Zeichen) und meta description
  (ca. 150) aus den Prismic-Feldern, mit Fallback. Open-Graph-Bild,
  canonical, lang="de". Basis-URL aus NEXT_PUBLIC_SITE_URL.
- app/robots.ts: Erlaubt reguläre Suchmaschinen und KI-Suchbots
  (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot
  dürfen NICHT gesperrt werden). Sperrt für alle Bots /styleguide,
  /slice-simulator und /api. Sperrt KI-Training-Crawler komplett
  (z. B. GPTBot, ClaudeBot, CCBot, Google-Extended, Bytespider,
  Applebot-Extended, meta-externalagent). Prüfe die aktuellen
  User-Agent-Namen in der Doku von OpenAI, Anthropic und Google, statt
  sie aus dem Gedächtnis zu übernehmen. Kommentiere jede Gruppe auf
  Deutsch. Außerdem sitemap-URL eintragen.
- robots.txt ist nur eine Bitte. Schutz vor aggressiven Bots erfolgt
  später über die Vercel Firewall, dafür ist kein Code nötig.
- Inhalte immer als echter Text im HTML, nie in Bildern oder Skripten.
- Überschriften nennen Angebot und Ort ("Thai Yoga Massage in Südtirol",
  Ort als Platzhalter). Detailseiten bekommen einen Abschnitt
  "Häufige Fragen" (Slice `faq`).
- Keine llms.txt und kein spezielles KI-Markup. Optional und niedrige
  Priorität: LocalBusiness-JSON-LD ohne E-Mail und Telefon.
- Performance: next/image, next/font, keine unnötigen Skripte, kein
  Tracking und kein Cookie-Banner ohne Rücksprache.
- Platzhaltertexte ohne Heilversprechen ("heilt", "behandelt
  Krankheiten"), stattdessen Sprache des Wohlbefindens.

## 13. Aktueller Stand
Nach jedem abgeschlossenen Schritt aktualisieren. Ein neuer Chat setzt
hier an.

Erledigt:
- Schritt 1: Next.js-Grundgerüst, Prismic-Repository verbunden.
- Schritt 2: Prismic-Modelle lokal angelegt (customtypes: settings,
  homepage, page; 10 Slices in slices/). Im Git committet.
- Next.js auf 16.5.1 aktualisiert (Sicherheitslücken behoben).
- Modelle mit `npx prismic push` zu Prismic hochgeladen (12.12.2026:
  3 Typen, 10 Slices). Nach Modelländerungen: erst committen, dann
  erneut pushen (nur nach Zustimmung der Nutzerin).
- Farben und Schriften (13.12.2026): hellerer Cremeton, tiefe Blautöne
  je Theme mit Klasse surface-deep, Überschriften-Schrift umschaltbar
  (Julius, Fraunces, Gilda). Entscheidung über Schrift und Theme offen.
- Code-Prüfung (13.12.2026): 404 für unbekannte Unterseiten,
  PrismicPreview im body, ungenutzte Vorlagen-Bilder entfernt.
- Schritt 3: alle 10 Slice-Komponenten gebaut (gemeinsamer Rahmen
  components/SliceSection.tsx, Knöpfe über components/LinkButton.tsx).
- Schritt 4: Platzhalter in content/fallback.ts (Startseite und
  Unterseiten ueber-mich, thai-yoga-massage, yoga; Unsplash-Fotos
  geprüft), Laden mit Platzhalter-Regel in content/getContent.ts,
  .env.local mit USE_FALLBACK_CONTENT=true (nur lokal).
- Startseite und Unterseiten lesen aus Prismic, Menü zeigt auf die
  Unterseiten.
- Feinschliff (16.12.2026): Footer dunkel (surface-deep), Parallax im
  Hero, Menüleiste blendet weich ein und aus.

Offen:
- Schritt 5: Settings aus Prismic (Menü, Plattform-Link, Kontaktdaten),
  Footer verbinden, mit ProtectedContact  ← als Nächstes
- Schritt 6: Lint, Build und npm run dev

Hinweise:
- Prismic-Repository gehört zum normalen Konto der Nutzerin (geklärt am
  12.12.2026). Eine Gast-Konto-Warnung der CLI betrifft nur temporäre
  Gast-Sessions und ist dann kein Problem.
- Gearbeitet wird auf zwei Rechnern: zu Beginn `git pull`, am Ende
  committen und pushen.
- .env.local ist nicht im Git. Auf jedem Rechner einmal anlegen mit
  der Zeile USE_FALLBACK_CONTENT=true, sonst zeigt die Startseite 404,
  solange Prismic leer ist.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
