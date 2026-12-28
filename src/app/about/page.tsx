import Image from "next/image";
import { careSummary, listingStats } from "@/lib/listings";
import { brand, careTypes, routes, stock } from "@/components/sites/best-senior-living/data";
import { careTypeHref } from "@/components/sites/best-senior-living/care-types";
import { Card, ReachUs } from "@/components/sites/best-senior-living/content-page";
import { Breadcrumb, Footer } from "@/components/sites/best-senior-living/footer";
import { Header } from "@/components/sites/best-senior-living/header";
import { btn, Heading } from "@/components/sites/best-senior-living/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About us",
  description: "How Best Senior Living Homes helps families compare licensed senior care, where our listings come from and what we will and won’t show you.",
  path: "/about",
});

const container = "mx-auto w-full max-w-[1200px] px-4";

const promises = [
  { title: "Records come first", text: "Ratings, inspections and license details appear as the agency published them. A community can’t edit or remove them." },
  { title: "No borrowed photos", text: "We only show photos a community has given us permission to use. Until then you’ll see an illustration, and we say so." },
  { title: "No made-up reviews", text: "We don’t write reviews or fill gaps with invented ones. If we don’t have something, the page leaves it out." },
  { title: "Free for families", text: "You can search, compare and save communities without paying or making an account." },
];

const making = [
  { title: "We collect the public record", text: "Medicare’s Care Compare data covers nursing homes, home health agencies and hospices. State licensing agencies cover assisted living." },
  { title: "We put it in plain language", text: "Each listing brings together care types, size, ownership, ratings, staffing and inspection results where they exist, with links to the source." },
  { title: "Communities can add to it", text: "Owners can claim a listing for free to add photos, prices and services. Their details sit beside the record. They don’t replace it." },
];

export default function AboutPage() {
  const { total, states } = listingStats();
  const counts = careTypes.map((care) => ({ care, total: careSummary(care).total })).filter((c) => c.total > 0).sort((a, b) => b.total - a.total);
  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main>
        <section className="bg-bs-hero">
          <div className={`${container} grid items-center gap-10 py-10 desktop:grid-cols-[1fr_520px] desktop:py-16`}>
            <div className="flex flex-col items-start gap-5">
              <Breadcrumb items={[{ label: "Home", href: routes.home }, { label: "About us" }]} />
              <h1 className="font-display text-[38px] leading-[44px] tracking-[-0.02em] tablet:text-[52px] tablet:leading-[58px]">Senior care, with the facts in one place</h1>
              <p className="max-w-[560px] text-[18px] leading-7">
                Choosing care for a parent often means a dozen browser tabs and a lot of phone calls. {brand.name} brings the public record together so your family can compare
                real options and ask better questions.
              </p>
              <a href={routes.search} className={`${btn.primary} h-[48px] px-6`}>
                Find care near you
              </a>
            </div>
            <Image src={stock("section-family-talk")} alt="" width={520} height={380} priority className="h-[260px] w-full rounded-[16px] object-cover tablet:h-[380px]" />
          </div>
        </section>

        <div className={`${container} flex flex-col gap-20 py-16 tablet:py-20`}>
          <section className="grid grid-cols-1 gap-10 desktop:grid-cols-[1fr_520px] desktop:gap-20">
            <div className="flex flex-col gap-4">
              <Heading>What we list</Heading>
              <p className="text-[17px] leading-7">
                The site covers {total.toLocaleString()} licensed providers across {states} states and territories. Some offer more than one kind of care, so they’re counted under each.
              </p>
              <p className="text-[17px] leading-7">
                There are gaps. Assisted living is licensed state by state, and so far we have those records for California, Florida, Texas and New York. Independent living usually isn’t
                licensed at all, so we don’t list it yet.
              </p>
            </div>
            <dl className="flex flex-col divide-y divide-bs-card-border border-y border-bs-card-border">
              {counts.map((c) => (
                <div key={c.care} className="flex items-baseline justify-between gap-4 py-3 text-[17px] leading-6">
                  <dt>
                    <a href={careTypeHref[c.care]} className="hover:underline">{c.care}</a>
                  </dt>
                  <dd className="font-medium tabular-nums">{c.total.toLocaleString()}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="flex flex-col gap-8">
            <Heading>How a listing is made</Heading>
            <ol className="grid gap-8 tablet:grid-cols-3">
              {making.map((m, i) => (
                <li key={m.title} className="flex flex-col gap-2 border-t-2 border-bs-green pt-5">
                  <h3 className="text-[18px] font-medium leading-6">{i + 1}. {m.title}</h3>
                  <p className="text-[16px] leading-6 text-bs-muted">{m.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid grid-cols-1 gap-8 rounded-[20px] bg-bs-accent-bg p-6 tablet:p-10 desktop:grid-cols-[320px_1fr] desktop:gap-16">
            <Heading>What you can count on</Heading>
            <dl className="grid gap-x-10 gap-y-6 tablet:grid-cols-2">
              {promises.map((p) => (
                <div key={p.title} className="flex flex-col gap-1">
                  <dt className="text-[17px] font-medium leading-6">{p.title}</dt>
                  <dd className="text-[16px] leading-6">{p.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="grid gap-5 tablet:grid-cols-3">
            <Card title="Talk with us">
              <p>
                Have a question or spotted a mistake? <ReachUs capital />.
              </p>
            </Card>
            <Card id="press" title="Press">
              <p>
                For interviews or data requests, <ReachUs /> and mention “Press” so it reaches the right person.
              </p>
            </Card>
            <Card id="careers" title="Careers">
              <p>
                We don’t have open roles listed right now. If you’d like to help families find better care, <ReachUs />.
              </p>
            </Card>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
