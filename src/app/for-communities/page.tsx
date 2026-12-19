import type { Metadata } from "next";
import { listingStats } from "@/lib/listings";
import { brand, company, illus, routes } from "@/components/sites/best-senior-living/data";
import { Card, ContentPage, Email, Fill } from "@/components/sites/best-senior-living/content-page";

export const metadata: Metadata = { title: "For communities and care providers" };

export default function ForCommunitiesPage() {
  const { total } = listingStats();
  return (
    <ContentPage
      title="For communities and care providers"
      eyebrow="Partners"
      image={illus("care-assisted")}
      intro={<>Families compare {total.toLocaleString()} licensed providers on {brand.name}. Your community probably already has a free listing built from public records. Claim it to show families who you really are.</>}
      wide
    >
      <div className="grid gap-5 tablet:grid-cols-2">
        <Card id="list" title="List or claim your community">
          <p>Every licensed community in our data already has a free listing. Claiming it lets you add photos, prices, amenities and tour times.</p>
          <p>
            <a data-btn href={routes.claim} className="inline-block rounded-full bg-bs-green px-4 py-2 font-medium text-white no-underline hover:bg-bs-green-dark">
              Claim your listing
            </a>
          </p>
        </Card>
        <Card id="features" title="What a claimed listing includes">
          <ul className="ml-5 flex list-disc flex-col gap-1">
            <li>Your own photos, replacing our illustrations</li>
            <li>Published pricing and what’s included</li>
            <li>Amenities, activities and care services</li>
            <li>A link to book tours on your website</li>
          </ul>
          <p className="text-bs-muted">Medicare ratings, inspection results and license details always come from public records and can’t be edited.</p>
        </Card>
        <Card id="partner-portal" title="Partner portal">
          <p>
            Our online partner portal isn’t open yet. Until it is, we’ll update your listing by hand: call <Fill value={company.phone} /> or email{" "}
            <Email value={company.email} />.
          </p>
        </Card>
        <Card id="refer-a-family" title="Refer a family">
          <p>
            Know a family that needs help finding care? Have them call <Fill value={company.phone} /> or start at <a href={routes.search}>our search</a>.
            It’s free for families.
          </p>
        </Card>
        <Card id="resources" title="Community resources" className="tablet:col-span-2">
          <p>
            Our <a href={routes.resources}>resource center</a> has family guides you can share with prospective residents, covering paying for care,
            choosing a community and moving.
          </p>
        </Card>
      </div>
    </ContentPage>
  );
}
