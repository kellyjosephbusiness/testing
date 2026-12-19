import type { Metadata } from "next";
import { brand, company, routes } from "@/components/sites/best-senior-living/data";
import { ContentPage, DraftNotice, Email, Fill, Prose, Toc } from "@/components/sites/best-senior-living/content-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that apply when you use ${brand.name}.`,
};

const sections: [string, string][] = [
  ["agreement", "Agreeing to these terms"],
  ["service", "What we do and don’t do"],
  ["information", "Listing information"],
  ["advice", "Not medical, legal or financial advice"],
  ["your-use", "Using the site"],
  ["providers", "Communities and providers"],
  ["content", "Our content"],
  ["links", "Other websites"],
  ["disclaimers", "Disclaimers"],
  ["liability", "Limit on liability"],
  ["indemnity", "Indemnity"],
  ["disputes", "Governing law and disputes"],
  ["changes", "Changes"],
  ["contact", "Contact"],
];

export default function TermsPage() {
  return (
    <ContentPage
      title="Terms of Service"
      eyebrow="Legal"
      intro={<>Please read these terms before using {brand.name}. They explain what our service is, what it isn’t, and the rules for using it.</>}
      updated={<>Effective <Fill value={company.effectiveDate} /></>}
    >
      <DraftNotice />
      <div className="mt-8">
        <Toc items={sections} />
      </div>
      <Prose>
        <h2 id="agreement">1. Agreeing to these terms</h2>
        <p>
          These terms are an agreement between you and <Fill value={company.legalName} /> (“we”, “us”), which operates {brand.name}. By using the site or
          talking with our advisors, you agree to these terms and to our <a href={routes.privacy}>Privacy Policy</a>. If you don’t agree, please don’t use
          the site. You must be at least 18 to use it.
        </p>

        <h2 id="service">2. What we do and don’t do</h2>
        <p>
          {brand.name} is a free service that helps families search for and compare senior living communities and care providers, and, when you ask,
          connects you with them. We are not a senior living community, a health care provider, a placement agency that makes care decisions for you, or
          an insurer. We don’t provide, supervise or guarantee the care any community or provider gives. Choosing a community is your decision.
        </p>

        <h2 id="information">3. Listing information</h2>
        <p>
          Listings are built from public records, including Medicare’s Care Compare data and state licensing agencies, and sometimes from a provider’s own
          website. We show where each fact came from, but records can be out of date or wrong, and services, prices and availability change. Always
          confirm details directly with the community, and check its license with your state before you decide. Pictures on listings marked as
          illustrations are not photos of that community.
        </p>

        <h2 id="advice">4. Not medical, legal or financial advice</h2>
        <p>
          Our guides, cost estimates and advisors give general information only. Talk with a doctor about health and care needs, and with a lawyer,
          financial adviser or benefits counselor about contracts, money and benefits. In an emergency, call 911.
        </p>

        <h2 id="your-use">5. Using the site</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Give false information, or ask us to contact a community on someone else’s behalf without their permission.</li>
          <li>Copy or scrape the site or its data in bulk, or use bots to access it, except search engines indexing public pages.</li>
          <li>Interfere with the site’s security or operation, or try to access parts of it you aren’t allowed to.</li>
          <li>Use the site for anything unlawful, or to harass, mislead or harm anyone.</li>
        </ul>

        <h2 id="providers">6. Communities and providers</h2>
        <p>
          If you run a community or care provider and claim or update a listing, you confirm you’re authorized to act for it and that what you add is
          accurate and yours to share. You give us permission to display it on the site. We may edit or remove content that is inaccurate or breaks these
          terms. Paying us, if you do, never changes your Medicare rating or the public record data we show.
        </p>

        <h2 id="content">7. Our content</h2>
        <p>
          The site’s design, text, illustrations and software belong to us or our licensors. You may use the site for your own personal, non-commercial
          search for care. Public record data remains public; our arrangement and presentation of it does not.
        </p>

        <h2 id="links">8. Other websites</h2>
        <p>Links to community websites, government sites and other services are for convenience. We don’t control them and aren’t responsible for them.</p>

        <h2 id="disclaimers">9. Disclaimers</h2>
        <p>
          The site and service are provided “as is” and “as available”. To the fullest extent the law allows, we disclaim all warranties, express or
          implied, including accuracy, fitness for a particular purpose and non-infringement. We don’t warrant that the site will always be available or
          error-free.
        </p>

        <h2 id="liability">10. Limit on liability</h2>
        <p>
          To the fullest extent the law allows, we aren’t liable for any indirect, incidental, special, consequential or punitive damages, or for the acts
          or omissions of any community or provider. Our total liability for any claim relating to the service is limited to $100. Some places don’t allow
          these limits, so they may not apply to you.
        </p>

        <h2 id="indemnity">11. Indemnity</h2>
        <p>
          You agree to defend and indemnify us against claims arising from your misuse of the site or your breach of these terms, to the extent the law
          allows.
        </p>

        <h2 id="disputes">12. Governing law and disputes</h2>
        <p>
          These terms are governed by the laws of <Fill value={company.governingState} />, without regard to conflict-of-law rules. Before filing a claim,
          please contact us so we can try to resolve it informally.{" "}
          <Fill value="[Choose how disputes are resolved, e.g. courts in a named county, or arbitration. Have a lawyer write this part.]" />
        </p>

        <h2 id="changes">13. Changes</h2>
        <p>
          We may update these terms. We’ll post changes here and update the effective date. Using the site after a change means you accept the updated
          terms.
        </p>

        <h2 id="contact">14. Contact</h2>
        <p>
          <Fill value={company.legalName} />
          <br />
          <Fill value={company.address} />
          <br />
          Email: <Email value={company.email} />
          <br />
          Phone: <Fill value={company.phone} />
        </p>
      </Prose>
    </ContentPage>
  );
}
