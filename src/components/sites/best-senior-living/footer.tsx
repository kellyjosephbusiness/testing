import { brand, company, footerColumns, legalLinks, routes } from "./data";
import { BrandLogo, InstagramIcon, LinkedInIcon, XIcon } from "./icons";

const social = [
  { href: company.social.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: company.social.x, label: "X", Icon: XIcon },
  { href: company.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
];

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-body text-[14px] leading-[18px] text-bs-text">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">›</span>}
            {item.href ? (
              <a href={item.href} className="hover:underline">
                {item.label}
              </a>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-bs-accent-bg pb-40">
      <div className="mx-auto max-w-[1200px] px-4 pt-16">
        <div className="grid grid-cols-1 gap-10 tablet:grid-cols-[1fr_2fr]">
          <a href={routes.home} aria-label={`${brand.name} home`} className="self-start">
            <BrandLogo />
          </a>
          <div className="grid grid-cols-2 gap-8 tablet:grid-cols-4">
            {footerColumns.map((c) => (
              <section key={c.title}>
                <h3 className="mb-3 font-body text-[16px] font-medium leading-[22px] text-bs-text">{c.title}</h3>
                <ul className="flex flex-col gap-2">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="font-body text-[16px] leading-[22px] text-bs-text hover:underline">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-10 border-t border-bs-btn-border pt-10 tablet:grid-cols-3">
          <div className="flex flex-col gap-4">
            <span className="font-body text-[13px] leading-4 text-bs-text">© 2026 {brand.name}</span>
            <div className="flex gap-2">
              {social.filter((s) => s.href).map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-bs-btn-border/60 text-bs-text hover:bg-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          <section className="flex flex-col gap-4 font-body text-[14px] leading-[18px] text-bs-text">
            <p>
              If you’re worried about an older adult’s safety, these free resources can help.{" "}
              <strong className="font-medium">If this is an emergency, call 911.</strong>
            </p>
            <p>
              <a href="https://eldercare.acl.gov" className="underline">
                Eldercare Locator
              </a>
              <br />
              Call 1-800-677-1116
            </p>
            <p>
              <a href="https://988lifeline.org" className="underline">
                988 Suicide &amp; Crisis Lifeline
              </a>
              <br />
              Call or text 988
            </p>
          </section>
          <ul className="flex flex-col gap-2">
            {legalLinks.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="font-body text-[14px] leading-[18px] text-bs-text hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
