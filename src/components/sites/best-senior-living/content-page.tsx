import Image from "next/image";
import { cn } from "@/lib/utils";
import { company, filled, routes } from "./data";
import { Breadcrumb, Footer } from "./footer";
import { Header } from "./header";

/** "call (800)… or email hello@…", using only the details that are filled in; otherwise a link to the contact form. */
export function ReachUs({ email = company.email, capital }: { email?: string; capital?: boolean }) {
  const phone = filled(company.phone);
  const mail = filled(email);
  const first = (w: string) => (capital ? w[0].toUpperCase() + w.slice(1) : w);
  if (!phone && !mail) return <a href={`${routes.contact}#message`}>{first("send us a message")}</a>;
  return (
    <>
      {phone && <>{first("call")} <a href={`tel:${phone.replace(/\D/g, "")}`}>{phone}</a></>}
      {phone && mail && " or "}
      {mail && <>{phone ? "email" : first("email")} <a href={`mailto:${mail}`}>{mail}</a></>}
    </>
  );
}

export function DraftNotice() {
  if (company.legalReviewed) return null;
  return (
    <p className="rounded-[8px] border border-[#f0d58a] bg-[#fffaeb] p-4 text-[14px] leading-5">
      <strong className="font-medium">Draft.</strong> This page has not yet been reviewed by a lawyer and may change.
    </p>
  );
}

export function ContentPage({
  title,
  eyebrow,
  intro,
  crumb,
  image,
  updated,
  children,
  wide,
}: {
  title: string;
  eyebrow?: string;
  intro?: React.ReactNode;
  crumb?: { label: string; href?: string }[];
  image?: string;
  updated?: React.ReactNode;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <section className="bg-bs-hero">
        <div className={cn("mx-auto grid items-center gap-8 px-4 py-10 desktop:py-14", image ? "max-w-[1200px] desktop:grid-cols-[1fr_400px]" : "max-w-[1200px]")}>
          <div className="flex max-w-[760px] flex-col gap-4">
            <Breadcrumb items={[{ label: "Home", href: routes.home }, ...(crumb ?? []), { label: title }]} />
            {eyebrow && <p className="text-[13px] font-semibold uppercase leading-4 tracking-[0.08em] text-bs-green">{eyebrow}</p>}
            <h1 className="font-display text-[36px] font-normal leading-[42px] tracking-[-0.02em] tablet:text-[48px] tablet:leading-[54px]">{title}</h1>
            {intro && <div className="text-[18px] leading-7 text-bs-text">{intro}</div>}
            {updated && <p className="text-[14px] text-bs-muted">{updated}</p>}
          </div>
          {image && (
            <Image src={image} alt="" width={800} height={520} priority sizes="(min-width: 1044px) 400px, 100vw" className="aspect-[16/9] w-full rounded-[20px] object-cover desktop:h-[260px] desktop:w-[400px]" />
          )}
        </div>
      </section>
      <main className={cn("mx-auto w-full px-4 pb-24 pt-10", wide ? "max-w-[1200px]" : "max-w-[1200px]")}>
        <div className={cn(wide ? "" : "max-w-[760px]")}>{children}</div>
      </main>
      <Footer />
    </div>
  );
}

/** Long-form text: headings, paragraphs and lists with consistent spacing. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 text-[16px] leading-7 [&_a]:underline [&_h2]:mt-8 [&_h2]:scroll-mt-24 [&_h2]:font-display [&_h2]:text-[24px] [&_h2]:font-semibold [&_h2]:leading-8 [&_h3]:mt-4 [&_h3]:text-[18px] [&_h3]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
      {children}
    </div>
  );
}

export function Toc({ items }: { items: [string, string][] }) {
  return (
    <nav aria-label="On this page" className="mb-8 rounded-[12px] bg-bs-subtle p-5">
      <p className="mb-2 text-[14px] font-medium">On this page</p>
      <ol className="grid gap-1 text-[15px] tablet:grid-cols-2">
        {items.map(([id, label], i) => (
          <li key={id}>
            <a href={`#${id}`} className="hover:underline">
              {i + 1}. {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Card({ id, title, children, className }: { id?: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("flex scroll-mt-24 flex-col gap-3 rounded-[16px] border border-bs-card-border p-6", className)}>
      <h2 className="font-display text-[22px] font-semibold leading-7">{title}</h2>
      <div className="flex flex-col gap-3 text-[16px] leading-6 text-bs-text [&_a:not([data-btn])]:underline">{children}</div>
    </section>
  );
}
