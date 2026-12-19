import type { Metadata } from "next";
import { ResourcesPage } from "@/components/sites/best-senior-living/resources";

export const metadata: Metadata = { title: "Senior living resources & family guides" };

export default function Page() {
  return <ResourcesPage />;
}
