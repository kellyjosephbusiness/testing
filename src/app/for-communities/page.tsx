import type { Metadata } from "next";
import { listingStats, STATES } from "@/lib/listings";
import { ForCommunitiesPage } from "@/components/sites/best-senior-living/for-communities";

export const metadata: Metadata = {
  title: "For communities and care providers",
  description: "Claim your free listing on Best Senior Living Homes. Add photos, pricing and services, and receive tour requests from families.",
};

export default function Page() {
  const { total, states } = listingStats();
  return <ForCommunitiesPage total={total} stateCount={states} states={STATES} />;
}
