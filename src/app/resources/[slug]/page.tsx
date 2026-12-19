import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleHref, articleSlug, illus, recentArticles, resourceSections, routes } from "@/components/sites/best-senior-living/data";
import { Card, ContentPage } from "@/components/sites/best-senior-living/content-page";
import { GuideBody } from "@/components/sites/best-senior-living/guide-body";
import { guideBySlug } from "@/content/guides";

type Props = { params: Promise<{ slug: string }> };

/** Every guide title on the site, with its summary and topic when it has one. */
function allGuides() {
  const map = new Map<string, { title: string; text?: string; topic?: (typeof resourceSections)[number] }>();
  for (const s of resourceSections) for (const a of s.articles) map.set(articleSlug(a.title), { title: a.title, text: a.text, topic: s });
  for (const t of recentArticles) if (!map.has(articleSlug(t))) map.set(articleSlug(t), { title: t });
  return map;
}

export function generateStaticParams() {
  return [...allGuides().keys()].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const g = allGuides().get(slug);
  const content = guideBySlug.get(slug);
  return g ? { title: g.title, description: content?.summary ?? g.text } : { title: "Guide not found" };
}

export default async function GuidePage({ params }: Props) {
  const slug = (await params).slug;
  const g = allGuides().get(slug);
  if (!g) notFound();
  const content = guideBySlug.get(slug);
  const related = (g.topic?.articles ?? resourceSections.flatMap((s) => s.articles)).filter((a) => a.title !== g.title).slice(0, 4);
  return (
    <ContentPage
      title={g.title}
      eyebrow={g.topic?.title ?? "Family guide"}
      crumb={[
        { label: "Resources", href: routes.resources },
        ...(g.topic ? [{ label: g.topic.title, href: `/resources/topic/${g.topic.id}` }] : []),
      ]}
      image={illus("spot-faq")}
      intro={content?.summary ?? g.text}
      wide
    >
      <div className="grid gap-8 desktop:grid-cols-[1fr_340px]">
        {content ? (
          <div className="max-w-[720px]">
            <GuideBody guide={content} />
          </div>
        ) : (
        <div className="flex flex-col gap-5">
            <div className="rounded-[16px] bg-bs-subtle p-6">
              <p className="text-[18px] font-medium">We’re still writing this guide</p>
              <p className="mt-2 text-[16px] leading-6 text-bs-muted">
                Check back soon. In the meantime, our care advisors can answer your questions for free, and the tools below can help.
              </p>
            </div>
            <div className="grid gap-5 tablet:grid-cols-2">
              <Card title="Compare communities">
                <p>
                  <a href={routes.search}>Search by ZIP code</a> to see ratings, inspections and staffing for communities near you.
                </p>
              </Card>
              <Card title="Estimate costs">
                <p>
                  Try the <a href={routes.costEstimator}>cost estimator</a> or read the <a href={routes.help}>help center</a>.
                </p>
              </Card>
            </div>
          </div>
        )}
        {related.length > 0 && (
          <aside className="flex flex-col gap-3 print:hidden desktop:sticky desktop:top-24 desktop:self-start">
            <div className="mb-4 flex flex-col items-start gap-2 rounded-[16px] bg-bs-hero p-5">
              <p className="text-[16px] font-medium">Have a question about your situation?</p>
              <p className="text-[14px] leading-5 text-bs-muted">Our care advisors can help, free for families.</p>
              <a href={`${routes.request}?type=advice`} className="mt-1 rounded-full bg-bs-dark px-4 py-2 text-[14px] font-medium text-white hover:bg-black">
                Get free advice
              </a>
            </div>
            <h2 className="font-display text-[20px] font-semibold">More guides</h2>
            <ul className="flex flex-col gap-3">
              {related.map((a) => (
                <li key={a.title}>
                  <a href={articleHref(a.title)} className="text-[16px] font-medium hover:underline">
                    {a.title}
                  </a>
                  <p className="text-[14px] leading-5 text-bs-muted">{a.text}</p>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </ContentPage>
  );
}
