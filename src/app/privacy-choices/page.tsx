import type { Metadata } from "next";
import { company, routes } from "@/components/sites/best-senior-living/data";
import { Card, ContentPage, Email, Fill } from "@/components/sites/best-senior-living/content-page";

export const metadata: Metadata = { title: "Do Not Sell or Share My Personal Information" };

export default function PrivacyChoicesPage() {
  return (
    <ContentPage
      title="Do Not Sell or Share My Personal Information"
      eyebrow="Your privacy choices"
      crumb={[{ label: "Privacy Policy", href: routes.privacy }]}
      intro="You can ask us not to sell or share your personal information, including sharing it with communities for a referral fee or for advertising."
    >
      <div className="flex flex-col gap-5">
        <Card title="Opt out by email or phone">
          <p>
            Email <Email value={company.privacyEmail} /> with the subject “Do not sell or share”, or call <Fill value={company.phone} />. Include the name,
            email and phone number you used with us so we can find your information. You don’t need an account.
          </p>
        </Card>
        <Card title="Opt out automatically in your browser">
          <p>
            We treat a Global Privacy Control (GPC) signal as an opt-out request for the browser that sends it. Some browsers and extensions can turn GPC on
            for you.
          </p>
        </Card>
        <Card title="Other requests">
          <p>
            To see, correct or delete the information we have about you, or to limit how we use health-related details, see{" "}
            <a href={`${routes.privacy}#your-choices`}>Your choices and rights</a> in our Privacy Policy.
          </p>
        </Card>
      </div>
    </ContentPage>
  );
}
