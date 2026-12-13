import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Styleguide",
  description: "Interne Übersicht für Farben, Schriften und Knöpfe.",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "paper", className: "bg-paper", note: "Seitengrund" },
  { name: "surface", className: "bg-surface", note: "Helle Flächen" },
  { name: "ink", className: "bg-ink", note: "Text" },
  { name: "ink-soft", className: "bg-ink-soft", note: "Text sekundär" },
  { name: "line", className: "bg-line", note: "Haarlinien" },
  { name: "accent", className: "bg-accent", note: "Details" },
  { name: "accent-soft", className: "bg-accent-soft", note: "Abschnitte" },
  { name: "accent-deep", className: "bg-accent-deep", note: "Knöpfe und Links" },
  { name: "deep", className: "bg-deep", note: "Dunkle Flächen" },
  { name: "on-deep-soft", className: "bg-on-deep-soft", note: "Text auf deep" },
  { name: "on-deep-accent", className: "bg-on-deep-accent", note: "Labels auf deep" },
];

export default function StyleguidePage() {
  return (
    <main className="bg-paper pt-24">
      <div className="page-wrap section-space flex flex-col gap-16">
        <header>
          <p className="label text-accent-deep">Intern</p>
          <h1 className="mt-4">Styleguide</h1>
          <p className="mt-4 max-w-prose text-ink-soft">
            Die drei Farbpunkte unten rechts schalten Salbei, Wasser und
            Waldsee um. Dieselbe Seite zeigt danach die neue Farbwelt.
          </p>
        </header>

        <section>
          <h2>Farben</h2>
          <ul className="mt-8 grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {swatches.map((swatch) => (
              <li key={swatch.name} className="bg-paper p-4">
                <div
                  className={`h-16 border border-line ${swatch.className}`}
                />
                <p className="label mt-3 text-ink">{swatch.name}</p>
                <p className="text-ink-soft">{swatch.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Schriften</h2>
          <div className="mt-8 flex flex-col gap-8">
            <p className="text-h1">Hauptüberschrift</p>
            <p className="text-h2">Abschnittsüberschrift</p>
            <p className="text-h3">Kleinere Überschrift</p>
            <p className="text-lead text-ink">
              Ein leiser Satz für einen ruhigen Moment.
            </p>
            <p>
              Fließtext in Jost. Mindestens 17 Pixel, mit viel Luft zwischen
              den Zeilen. So bleibt auch ein längerer Absatz gut lesbar.
            </p>
            <p className="label text-accent-deep">Label, Navigation, Knopf</p>
          </div>
        </section>

        <section id="knoepfe">
          <h2>Knöpfe</h2>
          <div className="mt-8 flex flex-col items-start gap-6">
            <Button href="#knoepfe">Termin anfragen</Button>
            <Button href="#knoepfe" variant="secondary">
              Mehr erfahren
            </Button>
          </div>
        </section>

        <section id="dunkel" className="surface-deep -mx-[clamp(1.25rem,4vw,2.5rem)] px-[clamp(1.25rem,4vw,2.5rem)] py-16">
          <p className="label">Kontakt</p>
          <h2 className="mt-4">
            Dunkle Kontrastfläche
          </h2>
          <p className="mt-4 max-w-prose">
            So wirken Footer und andere dunkle Abschnitte. Eine Klasse
            surface-deep am Abschnitt passt Text, Labels und Knöpfe an.
          </p>
          <div className="mt-8 flex flex-col items-start gap-6">
            <Button href="#dunkel">E-Mail anzeigen</Button>
            <Button href="#dunkel" variant="secondary">
              Mehr erfahren
            </Button>
          </div>
        </section>

        <section>
          <h2>Logo</h2>
          <div className="mt-8 flex flex-wrap items-end gap-8 text-ink">
            <Logo className="size-6" />
            <Logo className="size-12" />
            <Logo className="size-20" />
            <Logo className="size-[120px]" />
          </div>
        </section>
      </div>
    </main>
  );
}
