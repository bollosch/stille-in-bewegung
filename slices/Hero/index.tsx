import type { FC } from "react";
import { isFilled, type Content } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import type { SliceComponentProps } from "@prismicio/react";
import { Logo } from "@/components/Logo";

export type HeroProps = SliceComponentProps<Content.HeroSlice>;

/*
  Vollbild-Foto mit Titel. Kein Menü, nur das weiße Logo oben mittig.
  Die id "hero" braucht der Header: Er erscheint erst, wenn dieser
  Abschnitt aus dem Bild gescrollt ist.
  Steht der Hero ganz oben, ist sein Titel die h1 der Seite.
*/
const Hero: FC<HeroProps> = ({ slice, index }) => {
  const isFirst = index === 0;
  const Heading = isFirst ? "h1" : "h2";

  return (
    <section
      id={isFirst ? "hero" : undefined}
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="hero"
    >
      <div className="hero-zoom" aria-hidden="true">
        <PrismicNextImage
          field={slice.primary.image}
          fill
          sizes="100vw"
          preload={isFirst}
          className="object-cover"
          fallbackAlt=""
        />
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-white">
        <Logo className="size-20" />
      </div>

      <div className="relative px-6 text-center text-white">
        <Heading>{slice.primary.title}</Heading>
        {isFilled.keyText(slice.primary.subtitle) && (
          <p className="text-lead mt-5 text-white">{slice.primary.subtitle}</p>
        )}
      </div>
    </section>
  );
};

export default Hero;
