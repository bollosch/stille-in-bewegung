import type { ReactNode } from "react";
import type { SharedSlice } from "@prismicio/client";
import { Reveal } from "@/components/Reveal";

type SliceSectionProps = {
  slice: SharedSlice;
  index: number;
  children: ReactNode;
  id?: string;
  /** "auto" wechselt Papier und Akzent-Hellton ab, "deep" ist die dunkle Fläche. */
  tone?: "auto" | "deep";
};

/*
  Gemeinsamer Rahmen für alle Abschnitte (außer dem Hero).
  Hintergrund im Wechsel: ungerade Position = paper, gerade = accent-soft.
  So beginnt die Startseite nach dem Hero (Position 0) mit paper, und
  Unterseiten beginnen nach dem Seitentitel (auf paper) mit accent-soft.
*/
export function SliceSection({
  slice,
  index,
  children,
  id,
  tone = "auto",
}: SliceSectionProps) {
  const background =
    tone === "deep"
      ? "surface-deep"
      : index % 2 === 1
        ? "bg-paper"
        : "bg-accent-soft";

  return (
    <section
      id={id}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className={`anchor-section ${background}`}
    >
      <div className="page-wrap section-space">
        <Reveal>{children}</Reveal>
      </div>
    </section>
  );
}
