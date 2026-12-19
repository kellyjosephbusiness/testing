import type { Metadata } from "next";
import { DirectoryPage } from "@/components/sites/best-senior-living/directory";

export const metadata: Metadata = { title: "Find a senior living community" };

export default async function CommunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { key } = await searchParams;
  return <DirectoryPage kind="communities" anchor={key === "all-care-types" ? "care-types" : undefined} />;
}
