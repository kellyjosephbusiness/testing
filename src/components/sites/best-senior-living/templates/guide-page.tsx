import Image from "next/image";
import { notFound } from "next/navigation";
import { guideBySlug } from "@/content/guides";
import { articleLd, breadcrumbLd } from "@/lib/seo";
import { articleHref, articlePhoto, resourceSections, routes } from "../data";
import { Card, ContentPage } from "../content-page";
import { guidePhoto } from "../photos";
import { GuideBody } from "../guide-body";
import { JsonLd } from "./blocks";
import { checkedDate, guideIndex, guidePath, topicPath } from "./guides";

/** Guide (blog) template. Content lives in src/content/guides; titles and topics in data.ts. */
export function GuidePage({ slug }: { slug: string }) {
  const g = guideIndex().get(slug);
  if (!g) notFound();
  const content = guideBySlug.get(slug);
  const related = (g.topic?.articles ?? resourceSections.flatMap((s) => s.articles)).filter((a) => a.title !== g.title).slice(0, 4);
  const crumb = [{ label: "Resources", href: routes.resources }, ...(g.topic ? [{ label: g.topic.title, href: topicPath(g.topic.id) }] : [])];
  const intro = content?.summary ?? g.text;
  return (
    <ContentPage title={g.title} eyebrow={g.topic?.title ?? "Family guide"} crumb={crumb} image={guidePhoto(slug)} intro={intro} wide>
      <JsonLd
        data={[
          breadcrumbLd([{ label: "Home", href: routes.home }, ...crumb, { label: g.title, href: guidePath(slug) }]),
          ...(content ? [articleLd({ title: g.title, description: content.summary, path: guidePath(slug), modified: checkedDate(content.checked), image: guidePhoto(slug) })] : []),
        ]}
      />
      <div className="grid grid-cols-1 gap-8 desktop:grid-cols-[1fr_340px]">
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

/** Topic (category) template: every guide in one resources section. */
export function TopicPage({ id }: { id: string }) {
  const section = resourceSections.find((s) => s.id === id);
  if (!section) notFound();
  return (
    <ContentPage title={section.title} eyebrow="Family guides" crumb={[{ label: "Resources", href: routes.resources }]}>
      <JsonLd
        data={breadcrumbLd([
          { label: "Home", href: routes.home },
          { label: "Resources", href: routes.resources },
          { label: section.title, href: topicPath(id) },
        ])}
      />
      <ul className="flex flex-col">
        {section.articles.map((a) => (
          <li key={a.title} className="border-b border-bs-card-border py-6 first:pt-0">
            <a href={articleHref(a.title)} className="group flex flex-col gap-4 tablet:flex-row tablet:items-center tablet:gap-6">
              <Image src={articlePhoto(a.title)} alt="" width={240} height={150} className="aspect-[8/5] w-full shrink-0 rounded-[12px] object-cover tablet:w-[240px]" />
              <span className="flex flex-col gap-1">
                <span className="font-display text-[22px] font-semibold leading-7 group-hover:underline">{a.title}</span>
                <span className="text-[16px] leading-6 text-bs-muted">{a.text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
