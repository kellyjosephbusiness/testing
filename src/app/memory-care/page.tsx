import type { Metadata } from "next";
import { CareTypePage } from "@/components/sites/best-senior-living/care-type-page";
import { careTypeBySlug } from "@/components/sites/best-senior-living/care-types";

const info = careTypeBySlug.get("memory-care")!;
export const metadata: Metadata = { title: "Find memory care", description: info.lede };

export default function Page() {
  return <CareTypePage info={info} />;
}
