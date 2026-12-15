import type { FC } from "react";
import { isFilled, type Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { SliceSection } from "@/components/SliceSection";

export type FactListProps = SliceComponentProps<Content.FactListSlice>;

/*
  Kurze Fakten wie Preise, Dauer oder Termine.
  Jede Zeile mit Haarlinie, Bezeichnung links, Wert rechts (mobil untereinander).
*/
const FactList: FC<FactListProps> = ({ slice, index }) => {
  return (
    <SliceSection slice={slice} index={index}>
      <div className="max-w-3xl">
        {isFilled.keyText(slice.primary.heading) && <h2>{slice.primary.heading}</h2>}
        <dl className="mt-10 border-t border-line">
          {slice.primary.items.map((item, itemIndex) => (
            <div
              key={itemIndex}
              className="flex flex-col gap-1 border-b border-line py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <dt className="label text-accent-deep">{item.label}</dt>
              <dd className="text-ink sm:text-right">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </SliceSection>
  );
};

export default FactList;
