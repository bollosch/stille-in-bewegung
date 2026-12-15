import type { FC } from "react";
import { isFilled, type Content } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import { PrismicRichText, type SliceComponentProps } from "@prismicio/react";
import { LinkButton } from "@/components/LinkButton";
import { SliceSection } from "@/components/SliceSection";

export type OfferProps = SliceComponentProps<Content.OfferSlice>;

/*
  Ein Angebot: Bild im Bogen und Text.
  Desktop: zweispaltig, Text leicht nach unten versetzt, Bild je nach
  Auswahl in Prismic links oder rechts. Mobil: gestapelt, gleich breit.
  Optional ein kleines zweites Bild mit Bildunterschrift (z. B. Heilraum).
*/
const Offer: FC<OfferProps> = ({ slice, index }) => {
  const imageRight = slice.primary.image_position === "right";

  return (
    <SliceSection slice={slice} index={index}>
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div
          className={`img-arch relative aspect-[4/5] w-full bg-paper ${
            imageRight ? "md:order-2" : ""
          }`}
        >
          <PrismicNextImage
            field={slice.primary.image}
            fill
            sizes="(min-width: 1200px) 560px, (min-width: 768px) 46vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="md:pt-24">
          {isFilled.keyText(slice.primary.eyebrow) && (
            <p className="label mb-4 text-accent-deep">{slice.primary.eyebrow}</p>
          )}
          <h2>{slice.primary.heading}</h2>
          <div className="rich-text mt-6 max-w-prose text-ink-soft">
            <PrismicRichText field={slice.primary.text} />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <LinkButton
              field={slice.primary.booking_link}
              label={slice.primary.booking_label}
            />
            <LinkButton
              field={slice.primary.link}
              label={slice.primary.link_label}
              variant="secondary"
            />
          </div>

          {isFilled.image(slice.primary.note_image) && (
            <figure className="mt-12 flex items-end gap-5">
              <div className="img-arch relative aspect-[4/5] w-28 shrink-0 sm:w-32">
                <PrismicNextImage
                  field={slice.primary.note_image}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>
              {isFilled.keyText(slice.primary.note_caption) && (
                <figcaption className="label text-ink-soft">
                  {slice.primary.note_caption}
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </div>
    </SliceSection>
  );
};

export default Offer;
