import { footerColumns, legalLinks } from "./data";
import { HeadwayLogo, InstagramIcon, LinkedInIcon, XIcon } from "./icons";

export function Footer() {
  const social = [
    { href: "https://instagram.com/headway", label: "Instagram", Icon: InstagramIcon },
    { href: "https://x.com/try_headway", label: "X", Icon: XIcon },
    { href: "https://www.linkedin.com/company/find-headway-com", label: "LinkedIn", Icon: LinkedInIcon },
  ];
  return (
    <footer className="bg-hw-accent-bg pb-40">
      <div className="mx-auto max-w-[1200px] px-4 pt-16">
        <div className="grid gap-10 tablet:grid-cols-[1fr_2fr]">
          <HeadwayLogo className="h-[31px] w-[160px]" />
          <div className="grid grid-cols-2 gap-8 tablet:grid-cols-4">
            {footerColumns.map((c) => (
              <section key={c.title}>
                <h3 className="mb-3 font-grotesk text-[16px] font-medium leading-[22px] text-hw-text">{c.title}</h3>
                <ul className="flex flex-col gap-2">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="font-grotesk text-[16px] leading-[22px] text-hw-text hover:underline">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-10 border-t border-hw-btn-border pt-10 tablet:grid-cols-[1fr_1fr_1fr] desktop:grid-cols-[1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <span className="font-grotesk text-[13px] leading-4 text-hw-text">© 2026 Therapymatch, Inc.</span>
            <div className="flex gap-2">
              {social.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-hw-btn-border/60 text-hw-text hover:bg-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          <section className="flex flex-col gap-4 font-grotesk text-[14px] leading-[18px] text-hw-text">
            <p>
              If you’re experiencing emotional distress, the resources below provide free and confidential support
              24/7. <strong className="font-medium">If this is an emergency, call 911.</strong>
            </p>
            <p>
              <a href="https://suicidepreventionlifeline.org/" className="underline">
                Suicide Prevention Lifeline
              </a>
              <br />
              Call or text 988
            </p>
            <p>
              <a href="https://www.crisistextline.org/" className="underline">
                Crisis Text Line
              </a>
              <br />
              Text HOME to 741741
            </p>
          </section>
          <ul className="flex flex-col gap-2">
            {legalLinks.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="font-grotesk text-[14px] leading-[18px] text-hw-text hover:underline">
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
