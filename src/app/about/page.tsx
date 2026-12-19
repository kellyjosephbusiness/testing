import type { Metadata } from "next";
import { listingStats } from "@/lib/listings";
import { brand, company, illus, routes } from "@/components/sites/best-senior-living/data";
import { Card, ContentPage, Email, Fill } from "@/components/sites/best-senior-living/content-page";

export const metadata: Metadata = { title: "About us" };

export default function AboutPage() {
  const { total, states } = listingStats();
  return (
    <ContentPage
      title={`About ${brand.name}`}
      eyebrow="Company"
      image={illus("spot-advisor")}
      intro="Finding senior care for someone you love is hard. We make it easier to see your options, compare them honestly, and talk with someone who can help."
      wide
    >
      <div className="grid gap-5 tablet:grid-cols-2">
        <Card title="What we do">
          <p>
            We list {total.toLocaleString()} licensed senior living communities and care providers across {states} states and territories: assisted living,
            memory care, nursing homes, home health and hospice. Searching and comparing is free for families.
          </p>
        </Card>
        <Card title="Where our information comes from">
          <p>
            Every listing comes from a public record: Medicare’s Care Compare data for nursing homes, home health agencies and hospices, and state
            licensing agencies for assisted living. Each profile shows its sources and the date we last checked them. Communities can’t pay to change their
            ratings or inspection results.
          </p>
        </Card>
        <Card title="How we’re different">
          <p>
            We show staffing, inspections and fines next to the star ratings, and we only publish reviews from families we can verify. When we don’t have a
            photo, we say so instead of using a stock photo.
          </p>
        </Card>
        <Card title="Talk with us">
          <p>
            Call <Fill value={company.phone} /> or email <Email value={company.email} />. You can also visit our <a href={routes.contact}>contact page</a>.
          </p>
        </Card>
        <Card id="press" title="Press">
          <p>
            For interviews, data requests or media questions, email <Email value={company.email} /> with “Press” in the subject line.
          </p>
        </Card>
        <Card id="careers" title="Careers">
          <p>
            We don’t have open roles right now. If you’d like to help families find better care, send a note to <Email value={company.email} /> with
            “Careers” in the subject line.
          </p>
        </Card>
      </div>
    </ContentPage>
  );
}
