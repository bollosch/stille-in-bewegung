import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { getHomepageData } from "@/content/getContent";
import { components } from "@/slices";

/*
  Startseite: Inhalte aus dem Prismic-Dokument "homepage" (oder, nur lokal,
  aus den Platzhaltern in content/fallback.ts).
*/
export async function generateMetadata(): Promise<Metadata> {
  const data = await getHomepageData();

  return {
    title: { absolute: data?.meta_title || "Stille in Bewegung" },
    description: data?.meta_description || undefined,
  };
}

export default async function Home() {
  const data = await getHomepageData();
  if (!data) {
    notFound();
  }

  return (
    <main>
      <SliceZone slices={data.slices} components={components} />
    </main>
  );
}
