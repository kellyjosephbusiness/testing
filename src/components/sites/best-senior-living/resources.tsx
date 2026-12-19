import Image from "next/image";
import { guideBySlug } from "@/content/guides";
import { articleHref, articleSlug, images, resourceSections, routes } from "./data";
import { Breadcrumb, Footer } from "./footer";
import { Header } from "./header";
import { RecentCarousel, ResourcesNav } from "./resources-client";
import { StickyFindCare } from "./sticky-bar";
import { btn } from "./ui";

export function ResourcesPage() {
  const offsets = resourceSections.map((_, i) =>
    resourceSections.slice(0, i).reduce((n, sec) => n + sec.articles.length, 0),
  );
  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find a community", href: routes.search }} />
      <main className="bg-bs-paper px-4 py-12 tablet:px-6">
        <div className="mx-auto flex max-w-[1152px] flex-col gap-16">
          <section className="grid items-center gap-8 border-b border-bs-btn-border pb-16 desktop:grid-cols-[1fr_704px] desktop:gap-12">
            <div className="flex flex-col gap-8 desktop:gap-[64px]">
              <h2 className="font-body text-[14px] font-bold uppercase leading-[18px] tracking-[0.08em] text-bs-green">
                Senior Living Resource Center
              </h2>
              <h1 className="max-w-[400px] font-display text-[36px] leading-[44px] tracking-[-0.02em] text-bs-text tablet:text-[44px] tablet:leading-[52px]">
                Senior living resources &amp; family guides
              </h1>
            </div>
            <Image
              src={images.resourcesHero}
              alt=""
              width={704}
              height={397}
              priority
              className="h-auto w-full rounded-[4px]"
            />
          </section>

          <RecentCarousel />

          <div className="grid gap-12 border-t border-bs-btn-border pt-16 desktop:grid-cols-[437px_1fr] desktop:gap-4">
            <div className="hidden desktop:block">
              <div className="sticky top-[100px]">
                <ResourcesNav sections={resourceSections.map(({ id, title }) => ({ id, title }))} />
              </div>
            </div>
            <div className="flex flex-col gap-20">
              {resourceSections.map((section, si) => (
                <section key={section.id} id={section.id} className="flex scroll-mt-28 flex-col gap-6">
                  <h3 className="border-b border-bs-btn-border pb-6 font-display text-[24px] leading-7 tracking-[-0.02em] tablet:text-[28px] tablet:leading-8">
                    {section.title}
                  </h3>
                  <ul className="flex flex-col">
                    {section.articles.map((a, ai) => {
                      const img = images.card(offsets[si] + ai);
                      return (
                        <li key={a.title} className="border-b border-bs-btn-border py-6 first:pt-0">
                          <a href={articleHref(a.title)} className="group flex flex-col gap-4 tablet:flex-row tablet:gap-4">
                            <Image src={img} alt="" width={211} height={118} className="h-auto w-full rounded-[4px] tablet:w-[211px] tablet:shrink-0" />
                            <div className="flex flex-col gap-4">
                              <h4 className="font-display text-[20px] leading-6 tracking-[-0.02em] text-bs-text group-hover:underline">
                                {a.title}
                              </h4>
                              <p className="font-body text-[16px] leading-[22px] text-bs-text">{a.text}</p>
                              <p className="font-body text-[13px] leading-4 text-bs-muted">{guideBySlug.get(articleSlug(a.title)) ? `${guideBySlug.get(articleSlug(a.title))!.readMinutes} min read` : a.meta}</p>
                            </div>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                  <div>
                    <a href={`/resources/topic/${section.id}`} className={btn.primary}>
                      View all
                    </a>
                  </div>
                </section>
              ))}
            </div>
          </div>

          <div className="border-t border-bs-btn-border pt-8">
            <Breadcrumb items={[{ label: "Home", href: routes.home }, { label: "Senior Living Resources" }]} />
          </div>
        </div>
      </main>
      <Footer />
      <StickyFindCare
        variant="compact"
        title="Looking for care?"
        text="Compare 45,000+ licensed senior care providers near you."
        cta="Get started"
      />
    </div>
  );
}
