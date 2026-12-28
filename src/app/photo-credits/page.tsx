import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";
import { ContentPage } from "@/components/sites/best-senior-living/content-page";

export const metadata: Metadata = { title: "Photo credits", description: "Credits for the stock photography used on this site." };

type Credit = { file: string; source: string; pageUrl: string; photographer: string; license: string; alt: string };

const credits: Credit[] = JSON.parse(
  readFileSync(path.join(process.cwd(), "public/sites/best-senior-living/stock/CREDITS.json"), "utf8"),
);

export default function PhotoCreditsPage() {
  return (
    <ContentPage
      title="Photo credits"
      intro="The photos below are free-license stock photos of general scenes. They don’t show any community listed on this site. Photos on a community’s own listing belong to that community and are credited there."
      crumb={[{ label: "Photo credits" }]}
    >
      <ul className="flex flex-col divide-y divide-bs-card-border">
        {credits.map((c) => (
          <li key={c.file} className="flex flex-col gap-1 py-3 text-[15px] leading-6">
            <span>{c.alt}</span>
            <span className="text-bs-muted">
              Photo by {c.photographer} on{" "}
              <a href={c.pageUrl} className="underline" rel="noopener">
                {c.source}
              </a>{" "}
              · {c.license}
            </span>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
