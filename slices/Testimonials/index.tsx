import type { FC } from "react";
import { isFilled, type Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { SliceSection } from "@/components/SliceSection";

export type TestimonialsProps = SliceComponentProps<Content.TestimonialsSlice>;

/*
  Stimmen: Zitate mit feiner Haarlinie darüber, ab Tablet drei nebeneinander.
  Anker #stimmen.
*/
const Testimonials: FC<TestimonialsProps> = ({ slice, index }) => {
  return (
    <SliceSection slice={slice} index={index} id="stimmen">
      <h2 className="max-w-3xl">{slice.primary.heading}</h2>
      <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {slice.primary.items.map((item, itemIndex) => (
          <li key={itemIndex} className="border-t border-accent pt-6">
            <figure>
              <blockquote className="text-lead">
                <p>„{item.quote}“</p>
              </blockquote>
              <figcaption className="mt-6">
                <span className="label block text-ink">{item.name}</span>
                {isFilled.keyText(item.place) && (
                  <span className="label mt-1 block text-ink-soft">{item.place}</span>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </SliceSection>
  );
};

export default Testimonials;
