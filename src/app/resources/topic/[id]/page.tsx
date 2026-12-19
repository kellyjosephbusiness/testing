import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleHref, resourceSections, routes } from "@/components/sites/best-senior-living/data";
import { ContentPage } from "@/components/sites/best-senior-living/content-page";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return resourceSections.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const s = resourceSections.find((x) => x.id === id);
  return { title: s ? `${s.title} guides` : "Guides" };
}

export default async function TopicPage({ params }: Props) {
  const { id } = await params;
  const section = resourceSections.find((s) => s.id === id);
  if (!section) notFound();
  return (
    <ContentPage title={section.title} eyebrow="Family guides" crumb={[{ label: "Resources", href: routes.resources }]}>
      <ul className="flex flex-col">
        {section.articles.map((a) => (
          <li key={a.title} className="border-b border-bs-card-border py-5 first:pt-0">
            <a href={articleHref(a.title)} className="font-display text-[22px] font-semibold leading-7 hover:underline">
              {a.title}
            </a>
            <p className="mt-1 text-[16px] leading-6 text-bs-muted">{a.text}</p>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
