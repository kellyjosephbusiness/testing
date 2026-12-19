import Image from "next/image";
import { ArrowRight, BadgeCheck, CalendarCheck, Check, ClipboardList, Database, HandHeart, Heart, Info, MessageSquare, Scale, Search } from "lucide-react";
import { guideBySlug } from "@/content/guides";
import { careSummary, searchNear, STATES, stateSlug } from "@/lib/listings";
import { careTypeBySlug, type CareTypeInfo } from "./care-types";
import { articleHref, careIllustration, cities, cityPath, DEFAULT_ZIP, images, routes, stock } from "./data";
import { LinkGrid } from "./directory";
import { FaqSection } from "./faq";
import { Breadcrumb, Footer } from "./footer";
import { Header } from "./header";
import { ProvidersSection } from "./providers";
import { HeroSearchForm } from "./search-form";

const relatedLink = (slug: string) => {
  const c = careTypeBySlug.get(slug);
  return c && { title: c.title, href: `/${c.slug}`, care: c.care };
};

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-2.5 text-[16px] leading-6">
          <Check size={18} className="mt-0.5 shrink-0 text-bs-green" /> {i}
        </li>
      ))}
    </ul>
  );
}

/** Optional full-bleed hero photos by care type (free-license stock, see public/images/.../stock/CREDITS.json). */
export const careHeroPhoto: Record<string, string> = {
  "Assisted living": stock("hero-assisted-living"),
  "Skilled nursing": stock("hero-nursing-home"),
  "Hospice care": stock("hero-hospice"),
  "Continuing care (CCRC)": stock("hero-ccrc"),
  "Respite care": stock("hero-respite-care"),
  "Independent living": stock("hero-independent-living"),
  "Memory care": stock("hero-memory-care"),
  "In-home care": stock("hero-in-home-care"),
};

const container = "mx-auto w-full max-w-[1280px] px-4 tablet:px-10 desktop:px-[60px]";
const h2 = "font-display text-[28px] leading-9 tracking-[-0.02em] tablet:text-[32px] tablet:leading-10";

const whyUs = [
  { icon: Heart, title: "Free for families", text: "Search every licensed option near you, compare them and get advice, all at no cost." },
  { icon: Database, title: "Built on public records", text: "Listings come from state licensing and Medicare data, not from ads." },
  { icon: Scale, title: "Compare side by side", text: "Save communities and compare ratings, care types and capacity in one table." },
  { icon: MessageSquare, title: "Real help when you want it", text: "Ask a care advisor about costs, care levels or next steps. No pressure." },
];

const steps = [
  { icon: Search, title: "Search near you", text: "Enter a zip code and the type of care. Filter by rating, size and distance." },
  { icon: ClipboardList, title: "Compare your shortlist", text: "Save the places you like and compare them side by side." },
  { icon: CalendarCheck, title: "Tour and ask questions", text: "Request a tour or pricing, and bring our checklist of questions." },
];

export function CareTypePage({ info }: { info: CareTypeInfo }) {
  const { total, rated, byState } = careSummary(info.care);
  const nearby = total ? searchNear({ zip: DEFAULT_ZIP, care: info.care, limit: 9, radiusMi: 50 }).listings : [];
  const careQ = `care=${encodeURIComponent(info.care).replace(/%20/g, "+")}`;
  const lower = info.title.toLowerCase();
  const heroPhoto = careHeroPhoto[info.care];
  const guides = info.guides.map((g) => guideBySlug.get(g)).filter((g) => g !== undefined);
  const stateLinks = Object.entries(STATES)
    .filter(([code]) => byState.get(code))
    .sort((a, b) => a[1].localeCompare(b[1]))
    .map(([code, name]) => ({ label: `${name} (${byState.get(code)!.toLocaleString()})`, href: `/${stateSlug(code)}?${careQ}` }));

  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main>
        {/* Hero: full-bleed photo when we have one, otherwise the soft brand background with the illustration. */}
        <section className="relative overflow-hidden bg-bs-hero">
          {heroPhoto && (
            <>
              <Image src={heroPhoto} alt="" fill priority sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/20" />
            </>
          )}
          <div className={`${container} relative flex min-h-[440px] items-center justify-between gap-12 py-12 desktop:min-h-[520px] desktop:py-16`}>
            <div className="flex w-full max-w-[640px] flex-col gap-6">
              <Breadcrumb items={[{ label: "Home", href: routes.home }, { label: "Care types", href: routes.allCareTypes }, { label: info.title }]} />
              <div className="flex flex-col gap-3">
                <h1 className="font-display text-[38px] leading-[46px] tracking-[-0.02em] tablet:text-[52px] tablet:leading-[60px]">{total > 0 ? `${info.title} near you` : info.title}</h1>
                <p className="text-[18px] leading-7 text-bs-muted">{info.lede}</p>
              </div>
              {total > 0 && <HeroSearchForm defaultCare={info.care} submitLabel="Get started" />}
              {total > 0 && (
                <p className="flex items-start gap-2 text-[14px] leading-5 text-bs-muted">
                  <BadgeCheck size={18} className="shrink-0 text-bs-green" />
                  <span>
                    {total.toLocaleString()} licensed {info.noun} from state and Medicare records
                    {rated > 0 && <>, {rated.toLocaleString()} with Medicare star ratings</>}.
                  </span>
                </p>
              )}
            </div>
            {!heroPhoto && (
              <Image
                src={careIllustration[info.care] ?? images.directoryHero}
                alt=""
                width={440}
                height={330}
                priority
                className="hidden h-[330px] w-[440px] shrink-0 rounded-[20px] object-cover mix-blend-multiply desktop:block"
              />
            )}
          </div>
        </section>

        {info.dataNote && (
          <div className={`${container} pt-8`}>
            <p className="flex max-w-[860px] gap-3 rounded-[12px] border border-bs-card-border bg-bs-subtle p-4 text-[15px] leading-6">
              <Info size={18} className="mt-0.5 shrink-0 text-bs-green" /> {info.dataNote}
            </p>
          </div>
        )}

        {nearby.length > 0 && (
          <ProvidersSection
            title={`${info.title} near Santa Monica, CA`}
            className="desktop:max-w-[1280px] desktop:px-[60px]"
            listings={nearby}
            moreHref={`${routes.searchResults}?zip=${DEFAULT_ZIP}&${careQ}`}
          />
        )}

        {/* Fit CTA band */}
        <div className={`${container} pt-12`}>
          <div className="flex flex-col items-start justify-between gap-4 overflow-hidden rounded-[16px] bg-bs-accent-bg p-6 tablet:flex-row tablet:items-center tablet:p-8">
            <Image src={stock("section-advisor-call")} alt="" width={120} height={120} className="hidden size-[96px] shrink-0 rounded-full object-cover tablet:block" />
            <div className="flex flex-1 flex-col gap-1">
              <h2 className="font-display text-[22px] leading-7 tracking-[-0.02em]">Get help finding the right fit</h2>
              <p className="text-[16px] leading-6 text-bs-muted">Tell us what matters most and a care advisor will suggest places to start. Free for families.</p>
            </div>
            <a href={`${routes.request}?type=advice`} className="shrink-0 rounded-full bg-bs-dark px-5 py-3 text-[15px] font-medium text-white hover:bg-black">
              Get free advice
            </a>
          </div>
        </div>

        <div className={`${container} flex flex-col gap-20 pb-20 pt-16`}>
          {/* What is + how families pay */}
          <section className="grid gap-12 desktop:grid-cols-[1fr_380px]">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-3">
                <h2 className={h2}>What is {lower}?</h2>
                {info.what.map((p) => (
                  <p key={p} className="text-[17px] leading-7">{p}</p>
                ))}
              </div>
              <div className="grid gap-8 tablet:grid-cols-2">
                <div className="flex flex-col gap-3">
                  <h3 className="text-[18px] font-semibold">It may be a good fit if your loved one…</h3>
                  <List items={info.goodFit} />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="text-[18px] font-semibold">Services usually include</h3>
                  <List items={info.services} />
                </div>
              </div>
            </div>
            <aside className="flex flex-col gap-3 self-start rounded-[16px] bg-bs-subtle p-6">
              <h2 className="font-display text-[22px] leading-7 tracking-[-0.02em]">How families pay</h2>
              {info.paying.map((p) => (
                <p key={p} className="text-[15px] leading-6">{p}</p>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-bs-card-border pt-4 text-[15px] font-medium">
                <a href={routes.costEstimator} className="flex items-center gap-2 hover:underline">
                  Estimate costs near you <ArrowRight size={16} />
                </a>
                <a href={`${routes.resources}/topic/paying-for-care`} className="flex items-center gap-2 hover:underline">
                  Guides to paying for care <ArrowRight size={16} />
                </a>
              </div>
            </aside>
          </section>

          {/* Comparison table */}
          <section className="flex flex-col gap-6">
            <h2 className={h2}>
              {info.title} vs. {info.compare.vs.toLowerCase()}
            </h2>
            <div className="overflow-x-auto rounded-[16px] border border-bs-card-border">
              <table className="w-full min-w-[640px] border-collapse text-left text-[15px] leading-6">
                <thead className="bg-bs-subtle">
                  <tr>
                    <th scope="col" className="w-[22%] p-4 font-medium text-bs-muted"><span className="sr-only">Compare</span></th>
                    <th scope="col" className="p-4 text-[16px] font-semibold">{info.title}</th>
                    <th scope="col" className="p-4 text-[16px] font-semibold">
                      <a href={info.compare.vsHref} className="underline decoration-bs-card-border underline-offset-4 hover:decoration-current">{info.compare.vs}</a>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {info.compare.rows.map(([label, ours, theirs]) => (
                    <tr key={label} className="border-t border-bs-card-border align-top">
                      <th scope="row" className="p-4 font-medium">{label}</th>
                      <td className="p-4">{ours}</td>
                      <td className="p-4">{theirs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid gap-4 tablet:grid-cols-2">
              <div className="flex flex-col gap-2 rounded-[16px] border border-bs-card-border p-6">
                <h3 className="text-[18px] font-semibold">When {lower} may fit better</h3>
                <p className="text-[16px] leading-7">{info.compare.oursFits}</p>
              </div>
              <div className="flex flex-col gap-2 rounded-[16px] border border-bs-card-border p-6">
                <h3 className="text-[18px] font-semibold">When {info.compare.vs.toLowerCase()} may fit better</h3>
                <p className="text-[16px] leading-7">{info.compare.theirsFits}</p>
              </div>
            </div>
          </section>

          {/* What to look for + guides */}
          <section className="grid gap-12 desktop:grid-cols-2">
            <div className="flex flex-col gap-4">
              <h2 className={h2}>What to look for</h2>
              <p className="text-[17px] leading-7">When you compare {info.noun}, these questions tell you the most. Ask them on every tour and get the answers in writing.</p>
              <List items={info.lookFor} />
              <a href={articleHref("Questions to ask on a senior living tour")} className="mt-1 flex items-center gap-2 text-[15px] font-medium hover:underline">
                Printable tour checklist <ArrowRight size={16} />
              </a>
            </div>
            {guides.length > 0 && (
              <div className="flex flex-col gap-4">
                <h2 className={h2}>Guides for families</h2>
                <ul className="flex flex-col divide-y divide-bs-card-border rounded-[16px] border border-bs-card-border">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <a href={`/resources/${g.slug}`} className="group flex items-center justify-between gap-4 p-5 hover:bg-bs-subtle">
                        <span className="flex flex-col gap-1">
                          <span className="text-[16px] font-medium">{g.title}</span>
                          <span className="text-[14px] text-bs-muted">{g.readMinutes} min read</span>
                        </span>
                        <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Why us */}
          <section className="flex flex-col gap-8">
            <div className="flex max-w-[720px] flex-col gap-2">
              <h2 className={h2}>Why families use Best Senior Living Homes</h2>
              <p className="text-[17px] leading-7 text-bs-muted">One place to search every licensed option near you, with the facts you need to compare them.</p>
            </div>
            <div className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-4">
              {whyUs.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex flex-col gap-3 rounded-[16px] bg-bs-subtle p-6">
                  <Icon size={24} className="text-bs-green" />
                  <h3 className="text-[17px] font-semibold">{title}</h3>
                  <p className="text-[15px] leading-6 text-bs-muted">{text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Where our data comes from */}
          <section className="grid items-center gap-8 rounded-[20px] bg-bs-hero p-6 tablet:p-10 desktop:grid-cols-[1fr_1fr]">
            <div className="flex flex-col gap-3">
              <h2 className={h2}>Where our information comes from</h2>
              <p className="text-[16px] leading-7">
                Every listing starts from public records: state licensing databases for assisted living and residential care, and the Centers for Medicare &amp; Medicaid Services for nursing homes, hospice and home health. Nursing home profiles show Medicare star ratings, staffing and inspection results.
              </p>
              <p className="text-[16px] leading-7">
                Records can lag behind real life. Always confirm licensing, pricing and availability with the community before you decide.
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              {["State licensing records", "Medicare Care Compare ratings and inspections", "Provider-submitted updates, once a listing is claimed"].map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-[12px] bg-white p-4 text-[16px] font-medium">
                  <HandHeart size={20} className="shrink-0 text-bs-green" /> {t}
                </li>
              ))}
            </ul>
          </section>

          {/* How it works */}
          <section className="flex flex-col gap-8">
            <h2 className={h2}>How it works</h2>
            <ol className="grid gap-6 tablet:grid-cols-3">
              {steps.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="flex flex-col gap-3">
                  <span className="flex size-12 items-center justify-center rounded-full bg-bs-accent-bg text-bs-green">
                    <Icon size={22} />
                  </span>
                  <h3 className="text-[18px] font-semibold">
                    {i + 1}. {title}
                  </h3>
                  <p className="text-[16px] leading-6 text-bs-muted">{text}</p>
                </li>
              ))}
            </ol>
            <a href={`${routes.searchResults}?zip=${DEFAULT_ZIP}&${careQ}`} className="self-start rounded-full bg-bs-green px-6 py-3 text-[15px] font-medium text-white hover:opacity-90">
              Find {lower}
            </a>
          </section>

          {stateLinks.length > 0 && <LinkGrid title={`Browse ${lower} by state`} sub="Counts come from state licensing and Medicare records." links={stateLinks} />}
          {total > 0 && <LinkGrid title={`Browse ${lower} by city`} sub="The cities families search for most." links={cities.map((c) => ({ label: c, href: cityPath(c, info.care) }))} />}

          <section className="flex flex-col gap-4">
            <h2 className="font-display text-[24px] leading-7 tracking-[-0.02em]">Compare other types of care</h2>
            <ul className="flex flex-wrap gap-2">
              {info.related.map(relatedLink).filter((r) => r !== undefined).map((r) => (
                <li key={r.href}>
                  <a href={r.href} className="flex items-center gap-2 rounded-full border border-bs-card-border py-1.5 pl-1.5 pr-4 text-[15px] font-medium hover:bg-bs-subtle">
                    {careIllustration[r.care] && <Image src={careIllustration[r.care]} alt="" width={32} height={32} className="size-8 rounded-full object-cover" />}
                    {r.title}
                  </a>
                </li>
              ))}
              <li>
                <a href={routes.allCareTypes} className="flex h-11 items-center rounded-full px-4 text-[15px] underline">
                  All care types
                </a>
              </li>
            </ul>
          </section>

          <FaqSection faqs={info.faqs} image={images.faq} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
