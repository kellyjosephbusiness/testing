import { ResourcesPage } from "@/components/sites/best-senior-living/resources";
import { routes } from "@/components/sites/best-senior-living/data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Senior living resources & family guides",
  description: "Plain-language guides for families: paying for senior care, choosing a community, memory care and caregiving.",
  path: routes.resources,
});

export default function Page() {
  return <ResourcesPage />;
}
