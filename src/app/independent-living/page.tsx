import type { Metadata } from "next";
import { careTypeBySlug } from "@/components/sites/best-senior-living/care-types";
import { CareTypePage } from "@/components/sites/best-senior-living/care-type-page";

const info = careTypeBySlug.get("independent-living")!;

export const metadata: Metadata = { title: `Find ${info.title.toLowerCase()}`, description: info.lede };

export default function Page() {
  return <CareTypePage info={info} />;
}
