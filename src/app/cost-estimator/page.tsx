import type { Metadata } from "next";
import { CostEstimator } from "@/components/sites/best-senior-living/cost-estimator";

export const metadata: Metadata = { title: "Senior care cost estimator" };

export default function Page() {
  return <CostEstimator />;
}
