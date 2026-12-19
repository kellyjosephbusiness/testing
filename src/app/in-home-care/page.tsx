import type { Metadata } from "next";
import { CareTypePage } from "@/components/sites/best-senior-living/care-type-page";
import { careTypeBySlug } from "@/components/sites/best-senior-living/care-types";

const info = careTypeBySlug.get("in-home-care")!;
export const metadata: Metadata = { title: "In-home care near you", description: info.lede };

export default function Page() {
  return <CareTypePage info={info} />;
}
