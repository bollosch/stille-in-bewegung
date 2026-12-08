import { Logo } from "@/components/Logo";

/*
  Platzhalter. Name und Adresse sind erfunden.
  E-Mail und Telefon stehen hier bewusst nicht im HTML.
  Sie kommen später über ProtectedContact.
  Instagram- und SoundCloud-Adressen kommen später aus Prismic,
  deshalb sind die Icons noch keine Links.
*/
export function Footer() {
  return (
    <footer id="kontakt" className="anchor-section border-t border-line bg-paper">
      <div className="page-wrap section-space flex flex-col gap-8">
        <Logo className="size-16 text-ink" />
        <p className="text-h3">Lea Schmidt</p>
        <address className="text-ink-soft not-italic">
          Musterstraße 1
          <br />
          12345 Musterdorf
        </address>
        <p className="max-w-md text-ink-soft">
          E-Mail und Telefon werden später erst nach einem Klick eingeblendet.
        </p>
        <div className="flex gap-2 text-ink">
          <span
            className="inline-flex size-11 items-center justify-center"
            role="img"
            aria-label="Instagram, Link folgt"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
              <rect
                x="4"
                y="4"
                width="16"
                height="16"
                rx="4"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="16.6" cy="7.4" r="0.8" fill="currentColor" />
            </svg>
          </span>
          <span
            className="inline-flex size-11 items-center justify-center"
            role="img"
            aria-label="SoundCloud, Link folgt"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
              <path
                d="M5 15.5c1.2-2 2-2.2 2.4-4.2M9 14.5c.8-3 1.6-3.4 2-5.5M13 13.5c.7-3.2 1.5-3.6 1.8-6"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M4 16.5h13.2a2.3 2.3 0 0 0 0-4.6 3.4 3.4 0 0 0-1.2-2.2"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>
        <p className="label text-ink-soft">Impressum · AGB · Datenschutz</p>
      </div>
    </footer>
  );
}
