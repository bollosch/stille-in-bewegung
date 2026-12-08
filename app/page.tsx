import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <main>
      <section id="hero" className="hero">
        <div className="hero-zoom" aria-hidden="true" />
        <div className="absolute top-8 left-1/2 -translate-x-1/2 text-white">
          <Logo className="size-20" />
        </div>
        <div className="relative px-6 text-center text-white">
          <h1>Stille in Bewegung</h1>
          <p className="text-lead mt-5 text-white">
            mit Lea · Raum für Yoga und Thai Yoga Massage
          </p>
        </div>
      </section>

      <section id="ueber-mich" className="anchor-section bg-paper">
        <Reveal>
          <div className="page-wrap section-space">
            <p className="label text-accent-deep">Über mich</p>
            <h2 className="mt-4 max-w-3xl">Ein ruhiger Raum zum Ankommen</h2>
            <p className="mt-6 max-w-prose text-ink-soft">
              Lea begleitet dich in Thai Yoga Massage, Hatha- und Yin-Yoga.
              Hier darf der Atem langsamer werden und der Körper wieder
              mehr Raum spüren. Der ausführliche Text folgt.
            </p>
            <div className="mt-8">
              <Button href="/#ueber-mich" variant="secondary">
                Mehr erfahren
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="massage" className="anchor-section bg-accent-soft">
        <Reveal>
          <div className="page-wrap section-space">
            <p className="label text-accent-deep">Thai Yoga Massage</p>
            <h2 className="mt-4 max-w-3xl">Thai Yoga Massage in Südtirol</h2>
            <p className="mt-6 max-w-prose text-ink-soft">
              Auf der Matte, in bequemer Kleidung, mit ruhigen Dehnungen und
              gleichmäßigem Druck. Eine Sitzung schenkt dir Zeit, nichts
              leisten zu müssen. Termin und Beschreibung folgen aus dem
              Inhaltssystem.
            </p>
            <div className="mt-8">
              <Button href="https://calendly.com">Termin anfragen</Button>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="events" className="anchor-section bg-paper">
        <Reveal>
          <div className="page-wrap section-space">
            <p className="label text-accent-deep">Workshops und Retreats</p>
            <h2 className="mt-4 max-w-3xl">Tage und Abende in der Gruppe</h2>
            <ul className="mt-8 max-w-prose text-ink-soft">
              <li>Monatlicher Workshop</li>
              <li>Körper im Fluss, einmal im Jahr mit Elke</li>
              <li>Thai-Yoga-Massage-Kurse mit Bob</li>
            </ul>
            <p className="mt-6 max-w-prose text-ink-soft">
              Termine, Orte und Anmeldung kommen später. Dieser Abschnitt
              prüft vorerst Sprungmarke und Einblenden.
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
