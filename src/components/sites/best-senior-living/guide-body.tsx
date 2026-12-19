import { Check, Lightbulb, Square } from "lucide-react";
import type { Guide, GuideBlock } from "@/content/guides/types";

/** Turns [label](href) and **bold** inside guide text into links and <strong>. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (link) {
          const external = /^https?:/.test(link[2]);
          return (
            <a key={i} href={link[2]} className="underline underline-offset-2" {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
              {link[1]}
            </a>
          );
        }
        const bold = /^\*\*([^*]+)\*\*$/.exec(part);
        if (bold) return <strong key={i} className="font-semibold">{bold[1]}</strong>;
        return part;
      })}
    </>
  );
}

function Block({ b }: { b: GuideBlock }) {
  if ("p" in b) return <p><Rich text={b.p} /></p>;
  if ("ul" in b)
    return (
      <ul className="ml-5 flex list-disc flex-col gap-2">
        {b.ul.map((t) => (
          <li key={t}><Rich text={t} /></li>
        ))}
      </ul>
    );
  if ("ol" in b)
    return (
      <ol className="ml-5 flex list-decimal flex-col gap-2">
        {b.ol.map((t) => (
          <li key={t}><Rich text={t} /></li>
        ))}
      </ol>
    );
  if ("checklist" in b)
    return (
      <ul className="flex flex-col gap-2 rounded-[12px] border border-bs-card-border p-4 print:border-black">
        {b.checklist.map((t) => (
          <li key={t} className="flex gap-2.5">
            <Square size={18} className="mt-1 shrink-0 text-bs-muted" aria-hidden /> <span><Rich text={t} /></span>
          </li>
        ))}
      </ul>
    );
  return (
    <p className="flex gap-3 rounded-[12px] bg-[#fffaeb] p-4 text-[15px] leading-6">
      <Lightbulb size={18} className="mt-0.5 shrink-0 text-[#b7791f]" aria-hidden />
      <span><Rich text={b.tip} /></span>
    </p>
  );
}

const monthYear = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
};

export function GuideBody({ guide }: { guide: Guide }) {
  return (
    <article className="flex flex-col gap-8">
      <p className="text-[14px] text-bs-muted">
        {guide.readMinutes} min read · Facts last checked {monthYear(guide.checked)}
      </p>

      <section className="rounded-[16px] bg-bs-hero p-6" aria-labelledby="takeaways">
        <h2 id="takeaways" className="font-display text-[20px] font-semibold">Key takeaways</h2>
        <ul className="mt-3 flex flex-col gap-2.5">
          {guide.takeaways.map((t) => (
            <li key={t} className="flex gap-2.5 text-[16px] leading-6">
              <Check size={18} className="mt-1 shrink-0 text-bs-green" aria-hidden /> <span><Rich text={t} /></span>
            </li>
          ))}
        </ul>
      </section>

      {guide.sections.length > 3 && (
        <nav aria-label="In this guide" className="rounded-[12px] border border-bs-card-border p-5 print:hidden">
          <p className="mb-2 text-[14px] font-medium">In this guide</p>
          <ol className="flex flex-col gap-1 text-[15px]">
            {guide.sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:underline">
                  {i + 1}. {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {guide.sections.map((s) => (
        <section key={s.id} id={s.id} className="flex scroll-mt-24 flex-col gap-4 text-[17px] leading-7">
          <h2 className="font-display text-[26px] font-semibold leading-8 tracking-[-0.01em]">{s.heading}</h2>
          {s.blocks.map((b, i) => (
            <Block key={i} b={b} />
          ))}
        </section>
      ))}

      <section className="flex flex-col gap-2 border-t border-bs-card-border pt-6 text-[14px] leading-5 text-bs-muted">
        <h2 className="text-[15px] font-semibold text-bs-text">Sources</h2>
        <ul className="flex flex-col gap-1">
          {guide.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-2">
          This guide is general information, not medical, legal or financial advice. Rules and costs vary by state and change over time, so confirm
          details with the sources above or a professional.
        </p>
      </section>
    </article>
  );
}
