import { CostPage } from "@/components/sites/best-senior-living/cost-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Senior care costs by state and care type",
  description: "Estimate what assisted living, memory care, nursing homes and in-home care cost in your state, with sources, and see what can help pay for it.",
  path: "/cost-estimator",
});

export default function Page() {
  return <CostPage />;
}
