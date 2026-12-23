import { ArrowRight } from "lucide-react";
import { CARE_COSTS, COST_SOURCES, COSTS_CHECKED, costFor, SPREAD, stateCost, STATE_PRICE_LEVEL, usd } from "@/lib/care-costs";
import { STATES } from "@/lib/listings";
import { guideBySlug } from "@/content/guides";
import { careTypeHref } from "./care-types";
import { CostEstimator } from "./cost-estimator";
import { articleHref, articleSlug, illus, routes, statePath, type Faq } from "./data";
import { FaqSection } from "./faq";
import { Breadcrumb, Footer } from "./footer";
import { Header } from "./header";
import { AdviceCta } from "./templates/blocks";
import { Heading } from "./ui";

const container = "mx-auto w-full max-w-[1200px] px-4";

export const costFaqs: Faq[] = [
  {
    q: "How accurate is this estimate?",
    a: [
      `It’s a starting point for planning. We take a published national figure, move it up or down by how expensive the state is overall, then show ${SPREAD * 100}% on either side. Prices within one state vary a lot, and big cities usually cost more.`,
      "Only the community can tell you its real price. Ask for the full fee schedule in writing.",
    ],
  },
  {
    q: "What does the monthly price usually include?",
    a: [
      "In assisted living it usually covers an apartment, meals, housekeeping, activities and a base level of help. Extra care, medication management, a second person and move-in fees are often charged separately.",
    ],
  },
  {
    q: "Does Medicare pay for senior living?",
    a: ["Medicare generally doesn’t pay for room and board in assisted living, independent living or long-term nursing home care. It can cover short skilled nursing stays after a hospital stay, some home health care and hospice, if you qualify."],
  },
  {
    q: "What if my family can’t afford these prices?",
    a: ["Medicaid, VA benefits, long-term care insurance and state programs can help some families. Rules differ by state. Your local Area Agency on Aging gives free advice: call the Eldercare Locator at 1-800-677-1116."],
  },
];

const payGuides = [
  "Understanding the costs of senior living",
  "Does Medicare cover senior living?",
  "Using VA benefits for assisted living",
  "Long-term care insurance, explained",
  "Budgeting for senior living",
];

const COLS = ["Assisted living", "Memory care", "Skilled nursing", "In-home care"];

export function CostPage() {
  const rows = Object.keys(STATE_PRICE_LEVEL).sort((a, b) => STATES[a].localeCompare(STATES[b]));
  const guides = payGuides.map((t) => ({ title: t, guide: guideBySlug.get(articleSlug(t)) })).filter((g) => g.guide);
  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main>
        <section className="bg-bs-hero pb-16 pt-10">
          <div className={`${container} flex flex-col gap-8`}>
            <div className="flex max-w-[760px] flex-col gap-4">
              <Breadcrumb items={[{ label: "Home", href: routes.home }, { label: "Cost estimator" }]} />
              <h1 className="font-display text-[38px] leading-[44px] tracking-[-0.02em] tablet:text-[52px] tablet:leading-[58px]">What does senior care cost?</h1>
              <p className="text-[18px] leading-7">See a typical price range for your state, compare care types, and learn what can help pay for it.</p>
            </div>
            <CostEstimator stateNames={STATES} />
          </div>
        </section>

        <div className={`${container} flex flex-col gap-20 py-16`}>
          <section className="flex flex-col gap-6">
            <Heading>National costs by care type</Heading>
            <div className="overflow-x-auto rounded-[16px] border border-bs-card-border" tabIndex={0} role="region" aria-label="National costs by care type">
              <table className="w-full min-w-[640px] border-collapse text-left text-[16px] leading-6">
                <thead className="bg-bs-subtle">
                  <tr>
                    <th scope="col" className="p-4 font-medium">Care type</th>
                    <th scope="col" className="p-4 font-medium">National figure</th>
                    <th scope="col" className="p-4 font-medium">What it measures</th>
                  </tr>
                </thead>
                <tbody>
                  {CARE_COSTS.map((c) => (
                    <tr key={c.care} className="border-t border-bs-card-border align-top">
                      <th scope="row" className="p-4 font-medium">
                        <a href={careTypeHref[c.care]} className="underline decoration-bs-card-border underline-offset-4 hover:decoration-current">{c.care}</a>
                      </th>
                      <td className="whitespace-nowrap p-4">{c.national === null ? (c.care === "Hospice care" ? "Usually covered" : "Varies by contract") : `${usd(c.national)} a ${c.unit}`}</td>
                      <td className="p-4 text-[15px] text-bs-muted">
                        {c.basis}.{" "}
                        <a href={COST_SOURCES[c.source].href} className="underline">{COST_SOURCES[c.source].label}</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="flex flex-col gap-6">
            <div className="flex max-w-[760px] flex-col gap-3">
              <Heading>Estimated costs by state</Heading>
              <p className="text-[17px] leading-7 text-bs-muted">
                National figures adjusted by each state’s overall price level. These are our estimates, not surveyed prices. Choose a state to see its providers.
              </p>
            </div>
            <div className="max-h-[560px] overflow-auto rounded-[16px] border border-bs-card-border" tabIndex={0} role="region" aria-label="Estimated costs by state">
              <table className="w-full min-w-[680px] border-collapse text-left text-[16px] leading-6 tabular-nums">
                <thead className="sticky top-0 bg-bs-subtle">
                  <tr>
                    <th scope="col" className="p-4 font-medium">State</th>
                    {COLS.map((c) => (
                      <th key={c} scope="col" className="p-4 font-medium">
                        {c}
                        <span className="block text-[13px] font-normal text-bs-muted">a {costFor(c)!.unit}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((st) => (
                    <tr key={st} className="border-t border-bs-card-border">
                      <th scope="row" className="px-4 py-3 font-medium">
                        <a href={statePath(STATES[st])} className="hover:underline">{STATES[st]}</a>
                      </th>
                      {COLS.map((c) => (
                        <td key={c} className="px-4 py-3">{usd(stateCost(costFor(c)!, st)!)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid gap-12 desktop:grid-cols-2">
            <div className="flex flex-col gap-4">
              <Heading>How we work these out</Heading>
              <p className="text-[17px] leading-7">
                We start with a published national figure for each care type. Then we multiply it by the state’s price level from the U.S. Bureau of Economic Analysis, which compares the cost of
                goods, services and housing in each state with the national average.
              </p>
              <p className="text-[17px] leading-7">
                Care prices don’t always follow general prices, so a real quote can fall outside the range. Figures were last checked in {COSTS_CHECKED}.
              </p>
              <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] leading-6">
                {Object.values(COST_SOURCES).map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className="underline">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <Heading>Ways to pay for care</Heading>
              <ul className="flex flex-col divide-y divide-bs-card-border rounded-[16px] border border-bs-card-border">
                {guides.map((g) => (
                  <li key={g.title}>
                    <a href={articleHref(g.title)} className="group flex items-center justify-between gap-4 p-5 hover:bg-bs-subtle">
                      <span className="flex flex-col gap-1">
                        <span className="text-[16px] font-medium">{g.title}</span>
                        <span className="text-[14px] text-bs-muted">{g.guide!.readMinutes} min read</span>
                      </span>
                      <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <AdviceCta />
          <FaqSection faqs={costFaqs} image={illus("spot-faq")} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
