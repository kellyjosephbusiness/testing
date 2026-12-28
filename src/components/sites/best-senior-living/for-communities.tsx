import Image from "next/image";
import { BadgeCheck, Building2, Clock, FileCheck2, HandCoins, MapPinned, Search, ShieldCheck, Sparkles, Unlock } from "lucide-react";
import type { Faq } from "./data";
import { brand, illus, routes, stock } from "./data";
import { FaqSection } from "./faq";
import { Footer } from "./footer";
import { Header } from "./header";
import { btn, Eyebrow, Heading } from "./ui";

const wrap = "mx-auto w-full max-w-[1200px] px-4";

function FindListingCard({ states }: { states: Record<string, string> }) {
  return (
    <div id="get-started" className="w-full scroll-mt-24 rounded-[8px] border border-bs-card-border bg-white p-6 shadow-bs-raised tablet:p-8">
      <h2 className="font-display text-[24px] leading-[30px] tracking-[-0.02em]">Find your listing to get started</h2>
      <p className="mt-2 text-[15px] leading-[22px] text-bs-muted">
        Most licensed communities and agencies are already listed. Search for yours, then claim it from its page.
      </p>
      <form action={routes.searchName} method="get" role="search" className="mt-6 flex flex-col gap-4">
        <label className="flex flex-col gap-2">
          <span className="text-[15px] font-medium leading-5">Community or agency name</span>
          <span className="flex h-[48px] items-center gap-3 rounded-[4px] border border-bs-input-border px-3 focus-within:outline-2 focus-within:outline-bs-green">
            <Search size={18} className="shrink-0 text-bs-muted" aria-hidden="true" />
            <input name="q" required placeholder="e.g. Willow Creek" className="h-full w-full min-w-0 bg-transparent text-[16px] outline-none" />
          </span>
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-[15px] font-medium leading-5">
            State <span className="font-normal text-bs-muted">(optional)</span>
          </span>
          <select name="state" defaultValue="" className="h-[48px] rounded-[4px] border border-bs-input-border bg-white px-3 text-[16px]">
            <option value="">All states</option>
            {Object.entries(states).map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className={`${btn.primary} h-[48px] w-full`}>
          Find my listing
        </button>
      </form>
      <p className="mt-4 text-[14px] leading-5 text-bs-muted">
        Can’t find it? <a href={routes.claim} className="font-medium text-bs-green underline">Add your community</a>
      </p>
    </div>
  );
}

function Hero({ total, states }: { total: number; states: Record<string, string> }) {
  return (
    <section className="bg-bs-hero">
      <div className={`${wrap} grid items-center gap-10 py-10 tablet:py-16 min-[900px]:grid-cols-[1fr_400px] desktop:grid-cols-[1fr_440px] desktop:gap-16 desktop:py-20`}>
        <div className="flex flex-col gap-6">
          <Eyebrow>For communities and care providers</Eyebrow>
          <h1 className="font-display text-[40px] font-normal leading-[44px] tracking-[-0.02em] tablet:text-[56px] tablet:leading-[60px]">
            Families are already looking for you
          </h1>
          <p className="max-w-[560px] text-[18px] leading-7">
            {brand.name} lists {total.toLocaleString()} licensed senior care providers built from public records. Your community
            likely has a page already. Claim it for free and show families who you really are.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={routes.claim} className={`${btn.primary} h-[48px] px-6`}>
              Claim your free listing
            </a>
            <a href={routes.contact} className={`${btn.secondary} h-[48px] px-6`}>
              Talk to our team
            </a>
          </div>
        </div>
        <FindListingCard states={states} />
      </div>
    </section>
  );
}

function Facts({ total, stateCount }: { total: number; stateCount: number }) {
  const facts = [
    { icon: Building2, value: total.toLocaleString(), label: "Licensed providers listed, from CMS and state licensing data" },
    { icon: MapPinned, value: String(stateCount), label: "States and territories covered" },
    { icon: HandCoins, value: "$0", label: "To claim and update your listing" },
  ];
  return (
    <section className={`${wrap} py-12 tablet:py-16`}>
      <ul className="grid gap-4 tablet:grid-cols-3 tablet:gap-6">
        {facts.map(({ icon: Icon, value, label }) => (
          <li key={value} className="flex flex-col gap-4 rounded-[8px] bg-bs-accent-bg px-8 pb-8 pt-10">
            <Icon size={28} className="text-bs-green" aria-hidden="true" />
            <p className="font-display text-[44px] leading-[48px] tracking-[-0.02em]">{value}</p>
            <p className="text-[15px] leading-[22px]">{label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function BenefitTrio() {
  const items = [
    { icon: Clock, title: "About ten minutes to start", text: "Find your page, send a short form, and we take it from there." },
    { icon: Unlock, title: "No contract, no fees", text: "A claimed listing is free. There is nothing to sign and nothing to cancel." },
    { icon: ShieldCheck, title: "You stay in control", text: "Update photos, pricing and services whenever something changes." },
  ];
  return (
    <section className="bg-bs-subtle py-16 tablet:py-20">
      <ul className={`${wrap} grid gap-10 tablet:grid-cols-3`}>
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex flex-col gap-4">
            <span className="flex size-12 items-center justify-center rounded-[8px] bg-bs-accent-bg text-bs-green">
              <Icon size={22} aria-hidden="true" />
            </span>
            <h3 className="text-[18px] font-medium leading-6">{title}</h3>
            <p className="text-[16px] leading-6 text-bs-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RowList({ rows }: { rows: { title: string; text: string }[] }) {
  return (
    <dl className="flex flex-col">
      {rows.map((r) => (
        <div key={r.title} className="grid grid-cols-1 gap-1 border-t border-bs-card-border py-5 tablet:grid-cols-[200px_1fr] tablet:gap-6">
          <dt className="text-[16px] font-medium leading-6">{r.title}</dt>
          <dd className="text-[16px] leading-6 text-bs-muted">{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Includes() {
  const rows = [
    { title: "Your own photos", text: "Replace our illustration with real pictures of your rooms, dining room and grounds." },
    { title: "Pricing", text: "Publish starting rates and what they include, so families arrive with the right expectations." },
    { title: "Care and services", text: "List the care levels you offer, from assisted living and memory care to respite stays." },
    { title: "Amenities and daily life", text: "Show activities, meals, transportation and the things residents love." },
    { title: "Tour requests", text: "Families can ask for a tour or more information from your page. You choose who at your community should get them." },
  ];
  return (
    <section id="features" className={`${wrap} grid scroll-mt-16 items-center gap-10 py-16 tablet:py-24 desktop:grid-cols-[1fr_360px] desktop:gap-20`}>
      <div className="flex flex-col gap-4">
        <Eyebrow>What you get</Eyebrow>
        <Heading>What a claimed listing includes</Heading>
        <div className="mt-6">
          <RowList rows={rows} />
        </div>
      </div>
      <Image src={illus("amen-dining")} alt="" width={360} height={400} className="hidden h-[400px] w-[360px] rounded-[8px] object-cover desktop:block" />
    </section>
  );
}

function SamplePreview() {
  return (
    <section className="bg-bs-hero py-16 tablet:py-24">
      <div className={`${wrap} grid items-center gap-10 desktop:grid-cols-2 desktop:gap-20`}>
        <div className="flex flex-col gap-4">
          <Eyebrow>What families see</Eyebrow>
          <Heading>From public record to a page that feels like you</Heading>
          <p className="text-[16px] leading-6">
            Unclaimed pages show the facts we can confirm: name, address, license and care type. A claimed page adds what
            families really want to know before they call.
          </p>
          <ul className="mt-2 flex flex-col gap-3">
            {["Real photos at the top of the page", "Prices and what’s included", "Answers to common family questions"].map((t) => (
              <li key={t} className="flex items-start gap-3 text-[16px] leading-6">
                <BadgeCheck size={20} className="mt-0.5 shrink-0 text-bs-green" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <figure className="relative mx-auto w-full max-w-[460px]">
          <span className="absolute left-4 top-4 z-10 rounded-full bg-bs-dark px-3 py-1 text-[12px] font-bold uppercase tracking-[0.08em] text-white">
            Sample
          </span>
          <div className="overflow-hidden rounded-[8px] border border-bs-card-border bg-white shadow-bs-raised">
            <Image src={illus("care-assisted")} alt="" width={460} height={240} className="h-[220px] w-full object-cover" />
            <div className="flex flex-col gap-3 p-6">
              <div className="flex items-center gap-2 text-[13px] font-medium text-bs-green">
                <BadgeCheck size={16} aria-hidden="true" />
                License verified
              </div>
              <p className="font-display text-[24px] leading-[30px] tracking-[-0.02em]">Your Community Name</p>
              <p className="text-[15px] leading-[22px] text-bs-muted">Assisted living · Memory care · Your City, ST</p>
              <div className="grid grid-cols-2 gap-3 border-t border-bs-card-border pt-4 text-[14px] leading-5">
                <div>
                  <p className="text-bs-muted">Starting price</p>
                  <p className="font-medium">Your rate</p>
                </div>
                <div>
                  <p className="text-bs-muted">License</p>
                  <p className="font-medium">From state records</p>
                </div>
              </div>
              <span className={`${btn.primary} pointer-events-none mt-2 h-[44px]`} aria-hidden="true">
                Request a tour
              </span>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-[13px] leading-5 text-bs-muted">Illustration of a claimed listing. Not a real community.</figcaption>
        </figure>
      </div>
    </section>
  );
}

function PublicRecords() {
  const rows = [
    { title: "Medicare star ratings", text: "Shown as published by CMS for nursing homes and other Medicare-certified providers." },
    { title: "Inspection results", text: "Pulled from federal and state inspection records and updated when those records change." },
    { title: "License details", text: "License type, number and status come from your state’s licensing agency." },
  ];
  return (
    <section className={`${wrap} grid gap-10 py-16 tablet:py-24 desktop:grid-cols-[360px_1fr] desktop:gap-20`}>
      <div className="flex flex-col gap-4">
        <span className="flex size-12 items-center justify-center rounded-[8px] bg-bs-accent-bg text-bs-green">
          <FileCheck2 size={22} aria-hidden="true" />
        </span>
        <Heading>Public records stay public</Heading>
        <p className="text-[16px] leading-6 text-bs-muted">
          Families trust us because some facts can’t be edited by anyone, including us. You control your story. The record stays
          the record.
        </p>
      </div>
      <RowList rows={rows} />
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { title: "Find your listing", text: "Search by name. If you aren’t listed yet, send us your details and we’ll add you." },
    { title: "Verify you run it", text: "We confirm with the phone number or email on your state license or Medicare record, usually within two business days." },
    { title: "Add your details", text: "Send photos, pricing and services. Your updated page goes live after a quick review." },
  ];
  return (
    <section id="how-it-works" className="scroll-mt-16 border-t border-bs-card-border">
      <div className={`${wrap} grid gap-10 py-16 tablet:py-24 desktop:grid-cols-[1fr_640px] desktop:gap-20`}>
        <div className="flex flex-col items-start gap-6">
          <Heading>How it works</Heading>
          <a href={routes.claim} className={`${btn.dark} h-[48px] px-6`}>
            Start for free
          </a>
        </div>
        <ol className="flex flex-col">
          {steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[32px_1fr] gap-x-4 gap-y-1 border-t border-bs-card-border py-6 tablet:grid-cols-[32px_200px_1fr] tablet:gap-6">
              <span className="font-display text-[20px] leading-6 text-bs-green">{i + 1}</span>
              <p className="text-[17px] font-medium leading-6">{s.title}</p>
              <p className="col-start-2 text-[16px] leading-6 text-bs-muted tablet:col-start-3">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section className="bg-bs-subtle py-16 tablet:py-24">
      <div className={wrap}>
        <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 text-center">
          <Eyebrow>Plans</Eyebrow>
          <Heading>Start free. Stay free.</Heading>
        </div>
        <div className="mx-auto mt-12 grid max-w-[880px] gap-6 tablet:grid-cols-2">
          <div className="flex flex-col gap-5 rounded-[8px] border-2 border-bs-green bg-white p-8">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-[24px] leading-[30px]">Claimed listing</h3>
              <span className="rounded-full bg-bs-accent-bg px-3 py-1 text-[13px] font-bold text-bs-green">Free</span>
            </div>
            <ul className="flex flex-col gap-3 text-[16px] leading-6">
              {["Photos, pricing and services", "A contact of your choice for tour and information requests", "Updates whenever you need them"].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <BadgeCheck size={20} className="mt-0.5 shrink-0 text-bs-green" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <a href={routes.claim} className={`${btn.primary} mt-auto h-[48px]`}>
              Claim your free listing
            </a>
          </div>
          <div className="flex flex-col gap-5 rounded-[8px] border border-bs-card-border bg-white p-8">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-[24px] leading-[30px]">Premium options</h3>
              <span className="rounded-full bg-bs-subtle px-3 py-1 text-[13px] font-bold text-bs-muted">Coming soon</span>
            </div>
            <p className="flex items-start gap-3 text-[16px] leading-6 text-bs-muted">
              <Sparkles size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
              We’re exploring optional extras for communities that want more. Nothing about your free listing will change. Tell us
              what would help you most.
            </p>
            <a href={routes.contact} className={`${btn.secondary} mt-auto h-[48px]`}>
              Share your ideas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const faqs: Faq[] = [
  {
    q: "Is claiming my listing really free?",
    a: ["Yes. Claiming, verifying and updating your listing costs nothing, and there’s no contract."],
  },
  {
    q: "Why is my community already listed?",
    a: [
      "Our listings are built from public data, including CMS provider files and state licensing records. If you hold a license, you’re likely already listed.",
    ],
  },
  {
    q: "How do you verify that I run the community?",
    a: [
      "We contact you using the phone number or email on your state license or Medicare record. Verification usually takes about two business days.",
    ],
  },
  {
    q: "Can I change my ratings or inspection results?",
    a: [
      "No. Those come straight from public records. If a record is wrong, ask the agency that published it to correct it. We update when they do.",
    ],
  },
  {
    q: "We run several locations. Can we claim them all?",
    a: ["Yes. Send one claim form and list every location in the message. We’ll verify them together."],
  },
  {
    q: "What if my community isn’t listed?",
    a: ["Use the claim form to send us your name, address and license number. We’ll check the record and add you."],
  },
];

function ClosingCta() {
  return (
    <section className="bg-bs-accent-bg">
      <div className={`${wrap} grid items-center gap-10 py-16 tablet:py-20 desktop:grid-cols-2 desktop:gap-16`}>
        <div className="flex flex-col items-start gap-5">
          <Heading className="text-[32px] leading-9 tablet:text-[44px] tablet:leading-[48px]">Ready to claim your listing?</Heading>
          <p className="max-w-[480px] text-[18px] leading-7">
            Show families the real people and places behind your license. It takes a few minutes and costs nothing.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={routes.claim} className={`${btn.primary} h-[48px] px-6`}>
              Claim your free listing
            </a>
            <a href={routes.contact} className={`${btn.secondary} h-[48px] px-6`}>
              Contact us
            </a>
          </div>
        </div>
        <Image
          src={stock("section-advisor-call")}
          alt="A woman with a headset smiling during a call at her laptop"
          width={560}
          height={360}
          className="h-[260px] w-full rounded-[8px] object-cover tablet:h-[360px]"
        />
      </div>
    </section>
  );
}

export function ForCommunitiesPage({ total, stateCount, states }: { total: number; stateCount: number; states: Record<string, string> }) {
  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Claim your listing", href: routes.claim }} />
      <main>
        <Hero total={total} states={states} />
        <Facts total={total} stateCount={stateCount} />
        <BenefitTrio />
        <Includes />
        <SamplePreview />
        <PublicRecords />
        <HowItWorks />
        <Plans />
        <section id="faqs" className={`${wrap} scroll-mt-16 py-16 tablet:py-24`}>
          <FaqSection faqs={faqs} image={illus("spot-faq")} />
        </section>
        <ClosingCta />
      </main>
      <Footer />
    </div>
  );
}
