import Image from "next/image";
import { chainCount, type Listing } from "@/lib/listings";
import { jsonLdString } from "@/lib/seo";
import { careIllustration, routes, stock } from "../data";
import { Footer } from "../footer";
import { Header } from "../header";
import { ListingCard } from "../listing-card";
import { Pagination, ResultsBar } from "../results-layout";

/**
 * Building blocks shared by the page templates (state, city, care type, guide). Each one renders
 * the same markup the hand-written pages used, so pages look the same while sharing one source.
 */

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}

/** Header, page body and footer, with JSON-LD for the page. */
export function PageShell({ children, cta, jsonLd }: { children: React.ReactNode; cta?: { label: string; href: string }; jsonLd?: object[] }) {
  return (
    <div className="bg-white font-body text-bs-text">
      {jsonLd?.length ? <JsonLd data={jsonLd} /> : null}
      <Header cta={cta ?? { label: "Find care", href: routes.search }} />
      {children}
      <Footer />
    </div>
  );
}

/** "Get help finding the right fit" band that links to the free advice request. */
export function AdviceCta({
  title = "Get help finding the right fit",
  text = "Tell us what matters most and a care advisor will suggest places to start. Free for families.",
  className,
}: {
  title?: string;
  text?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-col items-start justify-between gap-4 overflow-hidden rounded-[16px] bg-bs-accent-bg p-6 tablet:flex-row tablet:items-center tablet:p-8">
        <Image src={stock("section-advisor-call")} alt="" width={120} height={120} className="hidden size-[96px] shrink-0 rounded-full object-cover tablet:block" />
        <div className="flex flex-1 flex-col gap-1">
          <h2 className="font-display text-[22px] leading-7 tracking-[-0.02em]">{title}</h2>
          <p className="text-[16px] leading-6 text-bs-muted">{text}</p>
        </div>
        <a href={`${routes.request}?type=advice`} className="shrink-0 rounded-full bg-bs-dark px-5 py-3 text-[15px] font-medium text-white hover:bg-black">
          Get free advice
        </a>
      </div>
    </div>
  );
}

/** Results count, listing cards and page links. */
export function ListingGrid({
  listings,
  total,
  where,
  sort,
  sortOptions,
  page,
  pages,
  pageHref,
  before,
}: {
  listings: Listing[];
  total: number;
  where: string;
  sort?: string;
  sortOptions?: { value: string; label: string }[];
  page: number;
  pages: number;
  pageHref: (n: number) => string;
  before?: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <ResultsBar total={total} where={where} sort={sort} sortOptions={sortOptions} />
      {before}
      {listings.map((l) => (
        <ListingCard key={l.slug} l={l} chainSize={l.partOf ? chainCount(l.partOf) : undefined} />
      ))}
      <Pagination page={page} pages={pages} href={pageHref} />
    </div>
  );
}

/** A titled grid of plain text links (cities, states, care types). */
export function LinkList({
  title,
  links,
  cols = "desktop:grid-cols-4",
  className = "mt-16",
}: {
  title: string;
  links: { label: string; href: string; count?: number }[];
  cols?: string;
  className?: string;
}) {
  if (!links.length) return null;
  return (
    <section className={`${className} flex flex-col gap-5`}>
      <h2 className="font-display text-[28px] leading-8 tracking-[-0.02em]">{title}</h2>
      <ul className={`grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] tablet:grid-cols-3 ${cols}`}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="hover:underline">
              {l.label}
              {l.count !== undefined && <span className="text-bs-muted"> ({l.count.toLocaleString()})</span>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Pills linking to related care types, with their illustration. */
export function CarePills({
  title,
  links,
  allHref,
  className,
}: {
  title: string;
  links: { title: string; href: string; care: string }[];
  allHref?: string;
  className?: string;
}) {
  return (
    <section className={`flex flex-col gap-4 ${className ?? ""}`}>
      <h2 className="font-display text-[24px] leading-7 tracking-[-0.02em]">{title}</h2>
      <ul className="flex flex-wrap gap-2">
        {links.map((r) => (
          <li key={r.href}>
            <a href={r.href} className="flex items-center gap-2 rounded-full border border-bs-card-border py-1.5 pl-1.5 pr-4 text-[15px] font-medium hover:bg-bs-subtle">
              {careIllustration[r.care] && <Image src={careIllustration[r.care]} alt="" width={32} height={32} className="size-8 rounded-full object-cover" />}
              {r.title}
            </a>
          </li>
        ))}
        {allHref && (
          <li>
            <a href={allHref} className="flex h-11 items-center rounded-full px-4 text-[15px] underline">
              All care types
            </a>
          </li>
        )}
      </ul>
    </section>
  );
}
