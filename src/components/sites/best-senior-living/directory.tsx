import Image from "next/image";
import { cn } from "@/lib/utils";
import { searchNear } from "@/lib/listings";
import { careTypes, cities, DEFAULT_ZIP, communityFaqs, images, routes, cityPath, statePath, states, type Faq } from "./data";
import { careTypeHref } from "./care-types";
import { carePhotos } from "./photos";
import { FaqSection } from "./faq";
import { Footer } from "./footer";
import { Header } from "./header";
import { ProvidersSection } from "./providers";
import { ScrollToAnchor } from "./scroll-to-anchor";
import { HeroSearchForm } from "./search-form";

export function LinkGrid({
  id,
  title,
  sub,
  links,
}: {
  id?: string;
  title: string;
  sub: string;
  links: { label: string; href: string }[];
}) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-5">
      <div className="flex flex-col gap-1 border-b border-bs-btn-border pb-4">
        <h2 className="font-display text-[24px] leading-7 tracking-[-0.02em] text-bs-text tablet:text-[28px] tablet:leading-8">
          {title}
        </h2>
        <p className="font-body text-[14px] leading-[18px] text-bs-muted">{sub}</p>
      </div>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-3 tablet:grid-cols-3 desktop:grid-cols-4">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="font-body text-[16px] leading-6 text-bs-text hover:underline">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export type DirectoryKind = "communities";

const config: Record<
  DirectoryKind,
  { title: string; cta: string; faqs: Faq[]; showCareTypes: boolean; careLabel: string }
> = {
  communities: {
    title: "Find a senior living community",
    cta: "Find a community",
    faqs: communityFaqs,
    showCareTypes: true,
    careLabel: "senior living",
  },
};

export function DirectoryPage({ kind, anchor }: { kind: DirectoryKind; anchor?: string }) {
  const c = config[kind];
  const container = "mx-auto w-full max-w-[1280px] px-4 tablet:px-10 desktop:px-[60px]";
  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: c.cta, href: routes.search }} />
      {anchor && <ScrollToAnchor id={anchor} />}
      <main>
        <section className={cn(container, "pt-8 desktop:pt-10")}>
          <div className="flex items-center justify-between gap-12">
            <div className="flex w-full max-w-[640px] flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h1 className="font-display text-[36px] leading-[44px] tracking-[-0.02em] text-bs-text tablet:text-[44px] tablet:leading-[52px]">
                  {c.title}
                </h1>
                <p className="font-body text-[18px] leading-6 text-bs-muted">
                  Browse 45,000+ licensed providers to find care that’s right for your family
                </p>
              </div>
              <HeroSearchForm />
            </div>
            <Image
              src={images.directoryHero}
              alt=""
              width={472}
              height={256}
              priority
              className="hidden h-[256px] w-[472px] shrink-0 rounded-[8px] object-cover desktop:block"
            />
          </div>
        </section>

        <ProvidersSection
          className="desktop:px-[60px] desktop:max-w-[1280px]"
          listings={searchNear({ zip: DEFAULT_ZIP, care: "Assisted living", limit: 9 }).listings}
          care="Assisted living"
            anyCare
        />

        <div className={cn(container, "flex flex-col gap-12 pb-20 pt-20")}>
          <LinkGrid
            title="Browse by state"
            sub={`Explore ${c.careLabel} in another state.`}
            links={states.map((s) => ({ label: s, href: statePath(s) }))}
          />
          <LinkGrid
            title="Browse by city"
            sub="Explore the cities families search for most."
            links={cities.map((s) => ({ label: s, href: cityPath(s) }))}
          />
          {c.showCareTypes && (
            <section id="care-types" className="flex scroll-mt-24 flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-[24px] leading-7 tracking-[-0.02em] tablet:text-[28px] tablet:leading-8">Browse by care type</h2>
                <p className="text-[14px] leading-[18px] text-bs-muted">Find the level of care your loved one needs.</p>
              </div>
              <ul className="grid grid-cols-2 gap-4 desktop:grid-cols-4 desktop:gap-6">
                {careTypes.map((s) => (
                  <li key={s}>
                    <a href={careTypeHref[s] ?? `${routes.search}?care=${encodeURIComponent(s)}`} className="group flex flex-col gap-3">
                      {carePhotos[s] && <Image src={carePhotos[s].hero} alt="" width={280} height={190} className="aspect-[3/2] w-full rounded-[12px] object-cover" />}
                      <span className="text-[16px] font-medium leading-6 group-hover:underline">{s}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <FaqSection faqs={c.faqs} image={images.faq} className="mt-12" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
