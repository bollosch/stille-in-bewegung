import type { FC } from "react";
import { isFilled, type Content } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import type { SliceComponentProps } from "@prismicio/react";
import { LinkButton } from "@/components/LinkButton";
import { SliceSection } from "@/components/SliceSection";

export type EventsOverviewProps = SliceComponentProps<Content.EventsOverviewSlice>;

/*
  Workshops und Retreats als Karten: mobil untereinander, ab Tablet drei
  nebeneinander. Karten ohne ausgefülltes Link-Feld zeigen nur Text.
  Anker #events für das Menü.
  Der Link zur externen Veranstaltungsplattform kommt in Schritt 5 aus den
  Prismic-Settings dazu.
*/
const EventsOverview: FC<EventsOverviewProps> = ({ slice, index }) => {
  return (
    <SliceSection slice={slice} index={index} id="events">
      <h2 className="max-w-3xl">{slice.primary.heading}</h2>
      {isFilled.keyText(slice.primary.intro) && (
        <p className="mt-6 max-w-prose text-ink-soft">{slice.primary.intro}</p>
      )}

      <ul className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
        {slice.primary.items.map((item, itemIndex) => (
          <li key={itemIndex} className="flex flex-col">
            <div className="img-arch relative aspect-[4/5] w-full bg-paper">
              <PrismicNextImage
                field={item.image}
                fill
                sizes="(min-width: 1200px) 370px, (min-width: 768px) 31vw, 100vw"
                className="object-cover"
              />
            </div>
            {isFilled.keyText(item.label) && (
              <p className="label mt-6 text-accent-deep">{item.label}</p>
            )}
            <h3 className="mt-3">{item.title}</h3>
            {isFilled.keyText(item.text) && (
              <p className="mt-4 text-ink-soft">{item.text}</p>
            )}
            <div className="mt-6">
              <LinkButton field={item.link} label={item.link_label} variant="secondary" />
            </div>
          </li>
        ))}
      </ul>
    </SliceSection>
  );
};

export default EventsOverview;
