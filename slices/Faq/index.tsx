import type { FC } from "react";
import { isFilled, type Content } from "@prismicio/client";
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react";
import { SliceSection } from "@/components/SliceSection";

export type FaqProps = SliceComponentProps<Content.FaqSlice>;

/*
  Häufige Fragen zum Aufklappen. Nutzt das eingebaute HTML-Element
  <details>: funktioniert ohne JavaScript, mit Tastatur und Screenreader.
  Die Antworten stehen als echter Text im HTML (gut für Suchmaschinen).
*/
const Faq: FC<FaqProps> = ({ slice, index }) => {
  return (
    <SliceSection slice={slice} index={index}>
      <div className="max-w-3xl">
        {isFilled.keyText(slice.primary.heading) && <h2>{slice.primary.heading}</h2>}
        <div className="mt-10 border-t border-line">
          {slice.primary.items.map((item, itemIndex) => (
            <details key={itemIndex} className="faq-item border-b border-line">
              <summary className="flex min-h-14 items-center justify-between gap-6 py-4">
                <span className="text-ink">{item.question}</span>
                <span
                  aria-hidden="true"
                  className="faq-icon relative size-4 shrink-0 text-accent-deep"
                >
                  <span className="absolute top-1/2 left-0 h-px w-full bg-current" />
                  <span className="absolute top-0 left-1/2 h-full w-px bg-current" />
                </span>
              </summary>
              <div className="rich-text max-w-prose pb-6 text-ink-soft">
                <PrismicRichText field={item.answer} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </SliceSection>
  );
};

export default Faq;
