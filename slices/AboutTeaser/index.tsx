import type { FC } from "react";
import { isFilled, type Content } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react";
import { LinkButton } from "@/components/LinkButton";
import { SliceSection } from "@/components/SliceSection";

export type AboutTeaserProps = SliceComponentProps<Content.AboutTeaserSlice>;

/*
  Persönliches Foto im Bogen, daneben eine große Begrüßung und ein kurzer Text.
  Die kleine Überzeile erscheint nur, wenn sie in Prismic ausgefüllt ist.
*/
const AboutTeaser: FC<AboutTeaserProps> = ({ slice, index }) => {
  return (
    <SliceSection slice={slice} index={index}>
      <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
        <div className="img-arch relative aspect-[4/5] w-full bg-paper">
          <PrismicNextImage
            field={slice.primary.image}
            fill
            sizes="(min-width: 1200px) 560px, (min-width: 768px) 46vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          {isFilled.keyText(slice.primary.eyebrow) && (
            <p className="label mb-4 text-accent-deep">{slice.primary.eyebrow}</p>
          )}
          <h2 className="text-h1">{slice.primary.heading}</h2>
          <div className="rich-text mt-6 max-w-prose text-ink-soft">
            <PrismicRichText field={slice.primary.text} />
          </div>
          <div className="mt-8">
            <LinkButton
              field={slice.primary.link}
              label={slice.primary.link_label}
              variant="secondary"
            />
          </div>
        </div>
      </div>
    </SliceSection>
  );
};

export default AboutTeaser;
