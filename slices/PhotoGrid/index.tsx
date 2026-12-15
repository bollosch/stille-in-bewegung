import type { FC } from "react";
import { isFilled, type Content } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import type { SliceComponentProps } from "@prismicio/react";
import { SliceSection } from "@/components/SliceSection";

export type PhotoGridProps = SliceComponentProps<Content.PhotoGridSlice>;

/*
  Ein Satz und quadratische Fotos: mobil 2 Spalten (2x3), ab Tablet 3 (3x2).
  Vorgesehen sind 6 Bilder.
*/
const PhotoGrid: FC<PhotoGridProps> = ({ slice, index }) => {
  return (
    <SliceSection slice={slice} index={index}>
      {isFilled.keyText(slice.primary.heading) && (
        <h2 className="mx-auto max-w-3xl text-center">{slice.primary.heading}</h2>
      )}
      <ul className="mt-12 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
        {slice.primary.items.map((item, itemIndex) => (
          <li key={itemIndex} className="relative aspect-square overflow-hidden bg-accent-soft">
            <PrismicNextImage
              field={item.image}
              fill
              sizes="(min-width: 1200px) 400px, (min-width: 768px) 33vw, 50vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    </SliceSection>
  );
};

export default PhotoGrid;
