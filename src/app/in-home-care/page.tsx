import { CareTypePage, careTypeMetadata } from "@/components/sites/best-senior-living/care-type-page";

const slug = "in-home-care";
export const metadata = careTypeMetadata(slug);

export default function Page() {
  return <CareTypePage slug={slug} />;
}
