import type { Metadata } from "next";
import { GuidePage } from "@/components/sites/best-senior-living/templates/guide-page";
import { guideIndex, guideMetadata } from "@/components/sites/best-senior-living/templates/guides";

type Props = { params: Promise<{ slug: string }> };

// Every guide is built ahead of time; a new guide needs a deploy, so unknown slugs 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [...guideIndex().keys()].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return guideMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <GuidePage slug={(await params).slug} />;
}
