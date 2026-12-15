import type { FC } from "react";
import { isFilled, type Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { LinkButton } from "@/components/LinkButton";
import { SliceSection } from "@/components/SliceSection";

export type CtaBandProps = SliceComponentProps<Content.CtaBandSlice>;

/*
  Aufforderung mit Knopf (z. B. "Termin anfragen") auf der dunklen
  Kontrastfläche. Zentriert und ruhig.
*/
const CtaBand: FC<CtaBandProps> = ({ slice, index }) => {
  return (
    <SliceSection slice={slice} index={index} tone="deep">
      <div className="mx-auto max-w-2xl text-center">
        <h2>{slice.primary.heading}</h2>
        {isFilled.keyText(slice.primary.text) && (
          <p className="mt-6">{slice.primary.text}</p>
        )}
        <div className="mt-10">
          <LinkButton field={slice.primary.button_link} label={slice.primary.button_label} />
        </div>
      </div>
    </SliceSection>
  );
};

export default CtaBand;
