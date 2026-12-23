import type { Metadata } from "next";
import { brand, communityFaqs, illus, routes, type Faq } from "@/components/sites/best-senior-living/data";
import { careTypeBySlug } from "@/components/sites/best-senior-living/care-types";
import { Card, ContentPage, ReachUs } from "@/components/sites/best-senior-living/content-page";
import { FaqSection } from "@/components/sites/best-senior-living/faq";

export const metadata: Metadata = { title: "Help center" };

const siteFaqs: Faq[] = [
  {
    q: `Is ${brand.name} free?`,
    a: ["Yes. Searching, comparing and talking with an advisor are free for families."],
  },
  {
    q: "Where does the listing information come from?",
    a: [
      "From public records: Medicare’s Care Compare data for nursing homes, home health agencies and hospices, and state licensing agencies for assisted living. Each listing shows its sources and when we last checked them.",
    ],
  },
  {
    q: "What do the Medicare star ratings mean?",
    a: [
      "Medicare rates nursing homes and home health agencies from 1 to 5 stars using health inspections, staffing and quality measures. More stars means better results compared with other providers. Assisted living isn’t rated by Medicare.",
    ],
  },
  {
    q: "Why do some listings show illustrations instead of photos?",
    a: ["We only show photos a community has given us permission to use. Until then, listings show illustrations and say so."],
  },
  {
    q: "Something on a listing is wrong. How do I fix it?",
    a: ["If you run the community, claim your listing. Anyone can also contact us and we’ll check the record."],
  },
];

export default function HelpPage() {
  const faqs = [...siteFaqs, ...communityFaqs, ...careTypeBySlug.get("memory-care")!.faqs];
  return (
    <ContentPage
      title="Help center"
      eyebrow="Support"
      image={illus("spot-faq")}
      intro="Answers to common questions about finding senior care and using this site."
      wide
    >
      <div className="grid gap-5 tablet:grid-cols-3">
        <Card title="Start a search">
          <p>
            <a href={routes.search}>Search by ZIP code</a> or browse <a href={routes.communities}>communities by state</a>.
          </p>
        </Card>
        <Card title="Estimate costs">
          <p>
            Use the <a href={routes.costEstimator}>cost estimator</a> and our <a href={routes.resources}>guides to paying for care</a>.
          </p>
        </Card>
        <Card title="Talk to someone">
          <p>
            <ReachUs capital />, or <a href={`${routes.request}?type=advice`}>ask for a call back</a>.
          </p>
        </Card>
      </div>
      <div id="faqs" className="mt-14 scroll-mt-24">
        <FaqSection faqs={faqs} image={illus("spot-fit")} />
      </div>
    </ContentPage>
  );
}
