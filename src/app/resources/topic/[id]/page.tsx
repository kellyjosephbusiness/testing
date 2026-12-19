import type { Metadata } from "next";
import { TopicPage } from "@/components/sites/best-senior-living/templates/guide-page";
import { topicMetadata } from "@/components/sites/best-senior-living/templates/guides";
import { resourceSections } from "@/components/sites/best-senior-living/data";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return resourceSections.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return topicMetadata((await params).id);
}

export default async function Page({ params }: Props) {
  return <TopicPage id={(await params).id} />;
}
