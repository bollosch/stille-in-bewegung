"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";

// Über mich, Massage und Yoga sind eigene Seiten, Workshops und Kontakt
// springen zu Abschnitten der Startseite.
const links = [
  { href: "/ueber-mich", label: "Über mich" },
  { href: "/thai-yoga-massage", label: "Massage" },
  { href: "/yoga", label: "Yoga" },
  { href: "/#events", label: "Workshops" },
  { href: "/#kontakt", label: "Kontakt" },
];

/*
  Der Header erscheint auf der Startseite erst, wenn der Hero aus dem Bild
  gescrollt ist (IntersectionObserver, kein Scroll-Listener).
  Auf allen anderen Seiten gibt es keinen Hero, dort ist er sofort sichtbar.
*/
export function Header() {
  const menuId = useId();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [heroInView, setHeroInView] = useState(true);
  const [open, setOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const visible = !isHome || !heroInView;

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry?.isIntersecting ?? false;
        setHeroInView(inView);
        if (inView) {
          setOpen(false);
        }
      },
      { threshold: 0 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  // Solange das Menü offen ist, scrollt die Seite dahinter nicht.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function openMenu() {
    setOpen(true);
    // Fokus ins Menü, damit Tastatur und Screenreader dort weitermachen.
    requestAnimationFrame(() => closeButtonRef.current?.focus());
  }

  function closeMenu() {
    setOpen(false);
    openButtonRef.current?.focus();
  }

  return (
    <>
      <header
        className={`header-bar fixed inset-x-0 top-0 z-40 h-16 border-b border-line bg-paper/90 backdrop-blur-md ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"
        }`}
        inert={!visible}
      >
        <div className="page-wrap flex h-full items-center justify-between">
          <Link
            href="/"
            className="flex min-h-11 items-center gap-3 text-ink"
            aria-label="Stille in Bewegung, Startseite"
          >
            <Logo className="size-8" />
            <span className="label">Stille in Bewegung</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Hauptmenü">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="label inline-flex min-h-11 items-center text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            ref={openButtonRef}
            type="button"
            className="flex size-11 items-center justify-center text-ink md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={openMenu}
          >
            <span className="sr-only">Menü öffnen</span>
            <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
              <span className="block h-px w-full bg-ink" />
              <span className="block h-px w-full bg-ink" />
              <span className="block h-px w-full bg-ink" />
            </span>
          </button>
        </div>
      </header>

      {/*
        Das Vollbild-Menü steht bewusst NEBEN dem <header>, nicht darin:
        backdrop-blur und translate am Header würden es sonst auf 64px Höhe begrenzen.
      */}
      <div
        id={menuId}
        role="dialog"
        aria-modal="true"
        aria-label="Menü"
        className={`menu-overlay fixed inset-0 z-50 overflow-y-auto bg-paper md:hidden ${
          open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
      >
        <div className="page-wrap flex h-16 items-center justify-between border-b border-line">
          <span className="label">Menü</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="label flex min-h-11 items-center justify-center px-2"
            onClick={closeMenu}
          >
            Schließen
          </button>
        </div>
        <nav className="page-wrap flex flex-col pt-6" aria-label="Mobilmenü">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex min-h-14 items-center border-b border-line text-h3"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
