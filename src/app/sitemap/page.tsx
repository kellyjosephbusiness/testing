import type { Metadata } from "next";
import { careTypePages } from "@/components/sites/best-senior-living/care-types";
import { STATES, stateSlug } from "@/lib/listings";
import { articleHref, recentArticles, resourceSections, routes } from "@/components/sites/best-senior-living/data";
import { ContentPage } from "@/components/sites/best-senior-living/content-page";

export const metadata: Metadata = { title: "Sitemap" };

const groups: { title: string; links: [string, string][] }[] = [
  {
    title: "Find care",
    links: [
      ["Home", routes.home],
      ["Search homes", routes.search],
      ["Search by community name", routes.searchName],
      ["Saved communities", routes.saved],
      ["Get free advice", `${routes.request}?type=advice`],
      ["Senior communities", routes.communities],
      ["Memory care", routes.memoryCare],
      ["All care types", routes.allCareTypes],
      ["In-home care", routes.inHomeCare],
      ...careTypePages.map((c) => [c.title, `/${c.slug}`] as [string, string]),
      ["Cost estimator", routes.costEstimator],
      ["Resources", routes.resources],
    ],
  },
  {
    title: "Company and support",
    links: [
      ["About us", routes.about],
      ["Contact us", routes.contact],
      ["Help center", routes.help],
      ["For communities", routes.forCommunities],
      ["Claim your listing", routes.claim],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy Policy", routes.privacy],
      ["Terms of Service", routes.terms],
      ["Do Not Sell or Share My Personal Information", routes.privacyChoices],
      ["Accessibility", routes.accessibility],
      ["Photo credits", routes.photoCredits],
    ],
  },
];

function LinkList({ title, links, cols = 1 }: { title: string; links: [string, string][]; cols?: number }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-display text-[22px] font-semibold">{title}</h2>
      <ul className={cols > 1 ? "grid grid-cols-2 gap-x-6 gap-y-2 tablet:grid-cols-4" : "flex flex-col gap-2"}>
        {links.map(([label, href]) => (
          <li key={href}>
            <a href={href} className="hover:underline">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function SitemapPage() {
  const states = Object.keys(STATES)
    .filter((c) => !["PR", "GU", "VI", "MP", "AS"].includes(c))
    .map((c) => [STATES[c], `/${stateSlug(c)}`] as [string, string]);
  const articles = [...new Set([...recentArticles, ...resourceSections.flatMap((s) => s.articles.map((a) => a.title))])].map(
    (t) => [t, articleHref(t)] as [string, string],
  );
  return (
    <ContentPage title="Sitemap" wide>
      <div className="flex flex-col gap-12">
        <div className="grid gap-10 tablet:grid-cols-3">
          {groups.map((g) => (
            <LinkList key={g.title} {...g} />
          ))}
        </div>
        <LinkList title="Senior care by state" links={states} cols={4} />
        <LinkList title="Guides" links={articles} cols={2} />
      </div>
    </ContentPage>
  );
}
