import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";

export default async function Page({ params }: PageProps<"/[uid]">) {
	const { uid } = await params;
	const client = createClient();
	// Gibt es in Prismic keine Seite mit dieser UID, zeigt Next.js die 404-Seite.
	const page = await client.getByUID("page", uid).catch(() => notFound());

	return <SliceZone slices={page.data.slices} components={components} />;
}