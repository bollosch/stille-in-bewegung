import type { FC } from "react";
import { isFilled, type Content } from "@prismicio/client";
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react";
import { SliceSection } from "@/components/SliceSection";

export type RichTextProps = SliceComponentProps<Content.RichTextSlice>;

/*
  Freier Textabschnitt (z. B. für ausführliche Beschreibungen, Impressum,
  Datenschutz). Angenehme Zeilenlänge über max-w-prose.
*/
const RichText: FC<RichTextProps> = ({ slice, index }) => {
  return (
    <SliceSection slice={slice} index={index}>
      <div className="max-w-prose">
        {isFilled.keyText(slice.primary.heading) && <h2>{slice.primary.heading}</h2>}
        <div className="rich-text mt-6 text-ink-soft">
          <PrismicRichText field={slice.primary.text} />
        </div>
      </div>
    </SliceSection>
  );
};

export default RichText;
