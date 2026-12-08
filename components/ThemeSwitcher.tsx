"use client";

/*
  TEMPORÄR. Nur zum Vergleichen der drei Farbwelten.
  Entfernen, sobald die Farbwelt feststeht: diese Datei löschen
  und in app/layout.tsx die Zeile <ThemeSwitcher /> entfernen.
  Die Wahl liegt in localStorage unter dem Schlüssel "sib-theme".
*/

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "sib-theme";

const themes = [
  { id: "salbei", label: "Salbei" },
  { id: "wasser", label: "Wasser" },
  { id: "waldsee", label: "Waldsee" },
] as const;

type ThemeId = (typeof themes)[number]["id"];

function isThemeId(value: string | null): value is ThemeId {
  return value === "salbei" || value === "wasser" || value === "waldsee";
}

// Liest das aktuelle Theme direkt vom <html>-Element.
function getTheme(): ThemeId {
  const current = document.documentElement.getAttribute("data-theme");
  return isThemeId(current) ? current : "salbei";
}

// Meldet sich, sobald sich data-theme am <html>-Element ändert.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function applyTheme(next: ThemeId) {
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Privater Modus o. Ä.: Die Wahl gilt dann nur bis zum Neuladen.
  }
}

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "salbei");

  return (
    <div
      role="group"
      className="fixed right-4 bottom-4 z-30 flex bg-paper/90 p-1"
      aria-label="Farbwelt, temporär"
    >
      {themes.map((item) => (
        <button
          key={item.id}
          type="button"
          className="flex size-11 items-center justify-center"
          aria-pressed={theme === item.id}
          aria-label={`Farbwelt ${item.label}`}
          onClick={() => applyTheme(item.id)}
        >
          <span
            className={`size-4 rounded-full theme-swatch-${item.id} ${
              theme === item.id ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : ""
            }`}
          />
        </button>
      ))}
    </div>
  );
}
