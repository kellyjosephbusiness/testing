import type { Metadata } from "next";
import { brand, company } from "@/components/sites/best-senior-living/data";
import { ContentPage, Email, Fill, Prose } from "@/components/sites/best-senior-living/content-page";

export const metadata: Metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <ContentPage
      title="Accessibility"
      eyebrow="Our commitment"
      intro={<>Many of the people who use {brand.name} are older adults and their families. We want the site to work for everyone, including people who use screen readers, magnification or a keyboard.</>}
    >
      <Prose>
        <h2>Our goal</h2>
        <p>
          We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. We use clear language, readable text sizes, strong color
          contrast, labeled form fields, descriptive link text and pages that work with a keyboard.
        </p>
        <h2>Known limitations</h2>
        <ul>
          <li>Maps on listing pages are provided by OpenStreetMap and may be hard to use with a screen reader. Every listing also shows its address as text and a link to directions.</li>
          <li>Listing data comes from public records, so some names and abbreviations appear as the government records them.</li>
        </ul>
        <h2>Tell us about a problem</h2>
        <p>
          If something on the site is hard to use, email <Email value={company.email} /> or call <Fill value={company.phone} />. Tell us the page and what
          happened, and we’ll help you get the information you need and work on a fix.
        </p>
      </Prose>
    </ContentPage>
  );
}
