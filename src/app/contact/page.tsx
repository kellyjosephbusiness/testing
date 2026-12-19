import type { Metadata } from "next";
import { company, illus, routes } from "@/components/sites/best-senior-living/data";
import { Card, ContentPage, Email, Fill } from "@/components/sites/best-senior-living/content-page";
import { LeadForm } from "@/components/sites/best-senior-living/lead-form";

export const metadata: Metadata = { title: "Contact us" };

export default function ContactPage() {
  return (
    <ContentPage
      title="Contact us"
      eyebrow="Support"
      image={illus("spot-faq")}
      intro={<>We’re here to help. Call <Fill value={company.phone} /> or email <Email value={company.email} />.</>}
      wide
    >
      <section id="message" className="mb-10 flex max-w-[760px] scroll-mt-24 flex-col gap-4">
        <h2 className="font-display text-[26px] font-semibold leading-8">Send us a message</h2>
        <LeadForm kind="contact" />
      </section>
      <div className="grid gap-5 tablet:grid-cols-2">
        <Card title="Families looking for care">
          <p>
            Call <Fill value={company.phone} /> or <a href={`${routes.request}?type=advice`}>ask for a call back</a> from a care advisor, free. You can also <a href={routes.search}>search communities near you</a> or
            read our <a href={routes.help}>help center</a>.
          </p>
        </Card>
        <Card title="Communities and care providers">
          <p>
            To fix or add details to your listing, <a href={routes.claim}>claim your listing</a>. For partnerships, see{" "}
            <a href={routes.forCommunities}>For communities</a> or email <Email value={company.email} />.
          </p>
        </Card>
        <Card title="Privacy requests">
          <p>
            Email <Email value={company.privacyEmail} />, or see <a href={routes.privacyChoices}>Do Not Sell or Share My Personal Information</a>.
          </p>
        </Card>
        <Card title="Mailing address">
          <p>
            <Fill value={company.legalName} />
            <br />
            <Fill value={company.address} />
          </p>
        </Card>
        <Card title="Worried about someone’s safety?" className="tablet:col-span-2 bg-bs-subtle border-transparent">
          <p>
            <strong className="font-medium">In an emergency, call 911.</strong> To report suspected abuse or neglect of an older adult, contact your local
            Adult Protective Services through the <a href="https://eldercare.acl.gov">Eldercare Locator</a> at 1-800-677-1116.
          </p>
        </Card>
      </div>
    </ContentPage>
  );
}
