import type { Metadata } from "next";
import { brand, company, routes } from "@/components/sites/best-senior-living/data";
import { ContentPage, DraftNotice, Email, Fill, Prose, Toc } from "@/components/sites/best-senior-living/content-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${brand.name} collects, uses and shares personal information, and the choices you have.`,
};

const sections: [string, string][] = [
  ["who-we-are", "Who we are"],
  ["what-we-collect", "Information we collect"],
  ["how-we-use", "How we use information"],
  ["how-we-share", "How we share information"],
  ["provider-data", "Information about care providers"],
  ["cookies", "Cookies and analytics"],
  ["your-choices", "Your choices and rights"],
  ["retention", "How long we keep information"],
  ["security", "Security"],
  ["children", "Children"],
  ["changes", "Changes to this policy"],
  ["contact", "Contact us"],
];

export default function PrivacyPage() {
  return (
    <ContentPage
      title="Privacy Policy"
      eyebrow="Legal"
      intro={<>We help families find senior living and care. This policy explains what personal information we collect when you use {brand.name}, why, and the choices you have.</>}
      updated={<>Effective <Fill value={company.effectiveDate} /></>}
    >
      <DraftNotice />
      <div className="mt-8">
        <Toc items={sections} />
      </div>
      <Prose>
        <h2 id="who-we-are">1. Who we are</h2>
        <p>
          {brand.name} is operated by <Fill value={company.legalName} />, <Fill value={company.address} /> (“we”, “us”). This policy applies to
          our website and to calls and messages with our care advisors.
        </p>

        <h2 id="what-we-collect">2. Information we collect</h2>
        <h3>Information you give us</h3>
        <ul>
          <li>Contact details, such as your name, phone number and email address, when you ask for help or a callback.</li>
          <li>Search details, such as a ZIP code, city or the type of care you’re looking for.</li>
          <li>
            Information about the person who needs care, such as their age range, budget, move-in timing and care needs (for example memory care or
            help with daily activities). Share only what you’re comfortable sharing. We use it only to help you find care.
          </li>
          <li>Anything you tell us when you call, email or message us. Calls with advisors may be recorded for quality and training, and we’ll tell you at the start of the call if they are.</li>
          <li>If you run a community and claim a listing: your name, role, business contact details and the information you add to the listing.</li>
        </ul>
        <h3>Information collected automatically</h3>
        <ul>
          <li>Device and browser information, IP address and approximate location (city or ZIP level).</li>
          <li>Pages you view, searches you run, links you click and how you arrived at our site.</li>
          <li>Information from cookies and similar technologies, described in section 6.</li>
        </ul>

        <h2 id="how-we-use">3. How we use information</h2>
        <ul>
          <li>To show communities and care providers near you and answer your questions.</li>
          <li>To connect you with communities or providers when you ask us to.</li>
          <li>To follow up about your search by phone, text or email. You can tell us to stop at any time.</li>
          <li>To run, secure, fix and improve the site.</li>
          <li>To comply with the law and protect the rights and safety of our users and others.</li>
        </ul>
        <p>We don’t use the care details you share to decide anything about your eligibility for insurance, credit, housing or employment.</p>

        <h2 id="how-we-share">4. How we share information</h2>
        <ul>
          <li>
            <strong className="font-medium">With communities and providers you ask us to contact.</strong> When you request information, a tour or a
            callback, we share your contact details and the care needs you gave us with those communities so they can reach you.{" "}
            <Fill value="[Explain whether communities pay you for referrals, e.g. “Some communities pay us a fee if a family we referred moves in. This never affects which listings appear or their ratings.”]" />
          </li>
          <li>
            <strong className="font-medium">With service providers</strong> who help us run the site, such as hosting, analytics, phone and email
            services. They may use the information only to provide services to us.
          </li>
          <li>
            <strong className="font-medium">For legal reasons</strong>, when required by law or to protect rights, property or safety.
          </li>
          <li>
            <strong className="font-medium">In a business transfer</strong>, such as a merger or sale of assets, subject to this policy.
          </li>
        </ul>
        <p>
          We don’t sell your personal information for money. Some state laws treat sharing information with a community in exchange for a referral fee,
          or for advertising, as a “sale” or “sharing”. You can opt out of that at any time on our{" "}
          <a href={routes.privacyChoices}>Do Not Sell or Share My Personal Information</a> page.
        </p>

        <h2 id="provider-data">5. Information about care providers</h2>
        <p>
          Community and provider listings come from public records, including Medicare’s Care Compare data and state licensing agencies, and sometimes
          from a provider’s own website. These records describe businesses, not the families who use our site. Each listing shows its sources. If you run
          a community and something is wrong, <a href={routes.contact}>contact us</a> or <a href={routes.claim}>claim your listing</a>.
        </p>

        <h2 id="cookies">6. Cookies and analytics</h2>
        <p>
          We use cookies and similar tools to keep the site working, remember your choices (for example, that you’ve seen a tip) and understand how the
          site is used. You can block or delete cookies in your browser settings; some features may not work without them.
        </p>
        <p>
          We honor Global Privacy Control (GPC) signals as a request to opt out of the sale or sharing of personal information for the browser that sends it.
        </p>

        <h2 id="your-choices">7. Your choices and rights</h2>
        <p>Depending on where you live, you may have the right to:</p>
        <ul>
          <li>Know what personal information we have about you and get a copy of it.</li>
          <li>Correct information that’s wrong.</li>
          <li>Ask us to delete your information.</li>
          <li>Opt out of the sale or sharing of your information, and of targeted advertising.</li>
          <li>Limit our use of sensitive information, such as health-related details.</li>
          <li>Not be treated differently for using these rights.</li>
        </ul>
        <p>
          To make a request, email <Email value={company.privacyEmail} /> or call <Fill value={company.phone} />. We’ll confirm your request and may need to
          check your identity first. You can use an authorized agent. If we deny a request, you can appeal by replying to our answer. To stop marketing
          emails, use the unsubscribe link in any email. To stop texts, reply STOP.
        </p>

        <h2 id="retention">8. How long we keep information</h2>
        <p>
          We keep personal information only as long as we need it to help with your search, meet legal and accounting requirements, and resolve disputes,
          then delete or de-identify it.
        </p>

        <h2 id="security">9. Security</h2>
        <p>
          We use reasonable administrative, technical and physical safeguards to protect personal information. No system is perfectly secure, so please
          don’t send sensitive details, such as Social Security or medical record numbers, through the site or by email.
        </p>

        <h2 id="children">10. Children</h2>
        <p>Our site is for adults. We don’t knowingly collect personal information from children under 13 (or under 16 where state law requires).</p>

        <h2 id="changes">11. Changes to this policy</h2>
        <p>We’ll post any changes on this page and update the effective date. If a change is significant, we’ll give more prominent notice.</p>

        <h2 id="contact">12. Contact us</h2>
        <p>
          <Fill value={company.legalName} />
          <br />
          <Fill value={company.address} />
          <br />
          Email: <Email value={company.privacyEmail} />
          <br />
          Phone: <Fill value={company.phone} />
        </p>
      </Prose>
    </ContentPage>
  );
}
