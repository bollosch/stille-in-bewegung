import { NotFoundError, type Content } from "@prismicio/client";
import { createClient } from "@/prismicio";
import { fallbackHomepage, fallbackPages } from "@/content/fallback";

/*
  Holt Inhalte aus Prismic. Liefert Prismic nichts, gilt:
  - USE_FALLBACK_CONTENT=true (nur lokal in .env.local): Platzhalter aus
    content/fallback.ts.
  - sonst: null, die Seite zeigt dann die 404-Seite (notFound()).
  Andere Fehler (z. B. Prismic nicht erreichbar) werden ohne Platzhalter
  weitergereicht, damit sie nicht unbemerkt bleiben.
*/
const useFallback = process.env.USE_FALLBACK_CONTENT === "true";

export async function getHomepageData(): Promise<Content.HomepageDocument["data"] | null> {
  try {
    const homepage = await createClient().getSingle("homepage");
    return homepage.data;
  } catch (error) {
    if (useFallback) {
      return fallbackHomepage;
    }
    if (error instanceof NotFoundError) {
      return null;
    }
    throw error;
  }
}

export async function getPageData(uid: string): Promise<Content.PageDocument["data"] | null> {
  try {
    const page = await createClient().getByUID("page", uid);
    return page.data;
  } catch (error) {
    if (useFallback) {
      return fallbackPages[uid] ?? null;
    }
    if (error instanceof NotFoundError) {
      return null;
    }
    throw error;
  }
}
