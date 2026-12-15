"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

/*
  Blendet Inhalte beim ersten Hineinscrollen sanft ein (nur einmal).
  Bei "reduzierter Bewegung" sorgt globals.css dafür, dass nichts animiert
  und alles sofort sichtbar ist.
*/
export function Reveal({ children, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      // Startet, sobald der Abschnitt ein Stück (10 % der Fensterhöhe) ins
      // Bild ragt. Funktioniert auch bei sehr langen Abschnitten, die nie zu
      // einem festen Prozentsatz gleichzeitig sichtbar sind.
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${shown ? "reveal-in" : "reveal-start"} ${className}`}
    >
      {children}
    </div>
  );
}
