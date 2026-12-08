<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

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
- paper:      #F8F5EE  (Seitenhintergrund, cremeweiß)
- surface:    #FFFFFF  (Karten, helle Flächen)
- ink:        #1E2321  (Text, Überschriften, fast schwarz)
- ink-soft:   #4F5A54  (Fließtext sekundär)
- line:       #E3DED2  (Haarlinien)

Pro Theme (gesetzt über data-theme am <html>-Element):
- Theme "salbei" (Standard): accent #8FA896, accent-soft #E4EBE2,
  accent-deep #4F6B58
- Theme "wasser":            accent #8AA9B8, accent-soft #E1EAEE,
  accent-deep #3E6475
- Theme "waldsee":           accent #5E8A8C, accent-soft #DCE8E6,
  accent-deep #2F5558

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
- Überschriften: Cormorant Garamond (Regular, Italic für emotionale
  Momente), nur ab größeren Größen verwenden.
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
  Zoom. Menü 300ms. Alles abschaltbar über prefers-reduced-motion.
  Zunächst ohne Animations-Bibliothek, nur CSS und eine kleine
  Reveal-Komponente.
- Hover-Effekte nur in @media (hover: hover). Fokus-Zustände sichtbar
  (accent-deep Outline), nie rot.

## 7. Aufbau der Startseite (Reihenfolge, Anker in Klammern)
1. Hero: Foto mit Titel
2. Über mich (#ueber-mich): Foto, kurzer Text, Link "Mehr erfahren"
3. Thai Yoga Massage (#massage): Bild, kurzer Text, Button
   "Termin anfragen" (verweist auf calendly.com), Link "Mehr erfahren". Optional ein zweites Bild
   mit Bildunterschrift für den Behandlungsraum ("Heileraum")
4. Hatha & Yin Yoga (#yoga): Bild, kurzer Text zum wöchentlichen
   Angebot. KEIN "Mehr erfahren".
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
/ueber-mich, /thai-yoga-massage, /workshops-retreats (ausführlich, mehr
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
- Bilder über next/image mit sinnvollem sizes, Hero mit priority.
- Server Components als Standard, "use client" nur wo nötig (Header,
  ThemeSwitcher, Reveal).
- Semantisches HTML, genau ein h1 pro Seite, saubere Überschriften-
  Hierarchie, Alt-Texte, sichtbarer Fokus, ausreichende Kontraste.
- Striktes TypeScript, kein any.
- Logo: kreisrund, evtl. Halbmond zeigen. davor stilisierter, auffliegender Kolibri, Schnabel zeigt nach rechts
  oben, wenige geschwungene Linien, einfarbig über currentColor, lesbar
  von 24px bis 120px. Als Komponente components/Logo.tsx. Die erste
  Version ist ein Platzhalter und wird später ersetzt.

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
