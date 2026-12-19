import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlacePage } from "@/components/sites/best-senior-living/templates/place-page";
import { placeMetadata, placeStaticParams, resolvePlace } from "@/components/sites/best-senior-living/templates/place";

// /{state}, /{state}/{care}, /{state}/{city}, /{state}/{city}/{care}. See docs/templates.md.
// States and state × care pages are built ahead; cities render on first visit and are cached.
export const revalidate = 86400;

type Props = { params: Promise<{ state: string; path?: string[] }> };

export function generateStaticParams() {
  return placeStaticParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state, path } = await params;
  const place = resolvePlace(state, path);
  return place ? placeMetadata(place) : { title: "Not found" };
}

export default async function Page({ params }: Props) {
  const { state, path } = await params;
  const place = resolvePlace(state, path);
  if (!place) notFound();
  return <PlacePage place={place} />;
}
