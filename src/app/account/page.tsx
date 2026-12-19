import type { Metadata } from "next";
import { routes } from "@/components/sites/best-senior-living/data";
import { Card, ContentPage } from "@/components/sites/best-senior-living/content-page";

export const metadata: Metadata = { title: "My account", robots: { index: false } };

export default function AccountPage() {
  return (
    <ContentPage title="My account" intro="Accounts aren’t available yet. You can use everything on the site without one." wide>
      <div className="grid gap-5 tablet:grid-cols-2">
        <Card title="Looking for care?">
          <p>
            <a href={routes.search}>Search by ZIP code</a>, compare listings and call communities directly. No sign-up needed.
          </p>
        </Card>
        <Card title="Run a community?">
          <p>
            <a href={routes.claim}>Claim your listing</a> to add photos, pricing and tour times.
          </p>
        </Card>
      </div>
    </ContentPage>
  );
}
