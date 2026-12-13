"use client";

/*
  TEMPORÄR. Nur zum Vergleichen der Farbwelten und der Überschriften-Schriften.
  Entfernen, sobald beides feststeht: diese Datei löschen
  und in app/layout.tsx die Zeile <ThemeSwitcher /> entfernen.
  Die Wahl liegt in localStorage unter "sib-theme" und "sib-font".
*/

import { useSyncExternalStore } from "react";

const themes = [
  { id: "salbei", label: "Salbei" },
  { id: "wasser", label: "Wasser" },
  { id: "waldsee", label: "Waldsee" },
] as const;

const fonts = [
  { id: "julius", label: "Julius Sans One", className: "font-[family-name:var(--font-julius)]" },
  { id: "fraunces", label: "Fraunces", className: "font-[family-name:var(--font-fraunces)]" },
  { id: "gilda", label: "Gilda Display", className: "font-[family-name:var(--font-gilda)]" },
] as const;

type ThemeId = (typeof themes)[number]["id"];
type FontId = (typeof fonts)[number]["id"];

function isThemeId(value: string | null): value is ThemeId {
  return themes.some((item) => item.id === value);
}

function isFontId(value: string | null): value is FontId {
  return fonts.some((item) => item.id === value);
}

// Liest die aktuelle Wahl direkt vom <html>-Element.
function getTheme(): ThemeId {
  const current = document.documentElement.getAttribute("data-theme");
  return isThemeId(current) ? current : "salbei";
}

function getFont(): FontId {
  const current = document.documentElement.getAttribute("data-font");
  return isFontId(current) ? current : "julius";
}

// Meldet sich, sobald sich data-theme oder data-font am <html>-Element ändert.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-font"],
  });
  return () => observer.disconnect();
}

function apply(attribute: "data-theme" | "data-font", storageKey: string, value: string) {
  document.documentElement.setAttribute(attribute, value);
  try {
    localStorage.setItem(storageKey, value);
  } catch {
    // Privater Modus o. Ä.: Die Wahl gilt dann nur bis zum Neuladen.
  }
}

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "salbei");
  const font = useSyncExternalStore(subscribe, getFont, () => "julius");

  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end bg-paper/90 p-1">
      <div role="group" className="flex" aria-label="Überschriften-Schrift, temporär">
        {fonts.map((item) => (
          <button
            key={item.id}
            type="button"
            className="flex size-11 items-center justify-center text-ink"
            aria-pressed={font === item.id}
            aria-label={`Schrift ${item.label}`}
            title={item.label}
            onClick={() => apply("data-font", "sib-font", item.id)}
          >
            <span
              aria-hidden="true"
              className={`${item.className} flex size-8 items-center justify-center text-base ${
                font === item.id ? "border-b border-ink" : ""
              }`}
            >
              Aa
            </span>
          </button>
        ))}
      </div>
      <div role="group" className="flex" aria-label="Farbwelt, temporär">
        {themes.map((item) => (
          <button
            key={item.id}
            type="button"
            className="flex size-11 items-center justify-center"
            aria-pressed={theme === item.id}
            aria-label={`Farbwelt ${item.label}`}
            title={item.label}
            onClick={() => apply("data-theme", "sib-theme", item.id)}
          >
            <span
              className={`size-4 rounded-full theme-swatch-${item.id} ${
                theme === item.id ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : ""
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
