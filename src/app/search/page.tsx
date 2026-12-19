import type { Metadata } from "next";
import { SearchWizard } from "@/components/sites/best-senior-living/search-wizard";

export const metadata: Metadata = { title: "Find senior living near you" };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  return <SearchWizard initialZip={one(sp.zip)} initialCare={one(sp.care)} location={one(sp.location)} />;
}
