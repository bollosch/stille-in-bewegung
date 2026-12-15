import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { getPageData } from "@/content/getContent";
import { components } from "@/slices";

/*
  Unterseiten wie /ueber-mich, /thai-yoga-massage oder /yoga.
  Jede ist in Prismic ein Dokument vom Typ "page"; die Adresse ist die UID.
  Gibt es keine Seite mit dieser UID, zeigt Next.js die 404-Seite.
*/
export async function generateMetadata({ params }: PageProps<"/[uid]">): Promise<Metadata> {
  const { uid } = await params;
  const data = await getPageData(uid);

  return {
    title: data?.meta_title ? { absolute: data.meta_title } : (data?.title ?? undefined),
    description: data?.meta_description || undefined,
  };
}

export default async function Page({ params }: PageProps<"/[uid]">) {
  const { uid } = await params;
  const data = await getPageData(uid);
  if (!data) {
    notFound();
  }

  // Beginnt die Seite mit einem Hero, ist dessen Titel die h1.
  // Sonst steht der Seitentitel als h1 oben.
  const startsWithHero = data.slices[0]?.slice_type === "hero";

  return (
    <main>
      {!startsWithHero && (
        <div className="page-wrap pt-[clamp(7rem,14vw,10rem)] pb-[clamp(3rem,6vw,4.5rem)]">
          <h1 className="max-w-4xl">{data.title}</h1>
        </div>
      )}
      <SliceZone slices={data.slices} components={components} />
    </main>
  );
}
