import Image from "next/image";
import { Testimonials, Topics } from "./carousels";
import { footerColumns, images, insurers, legalLinks, stats, steps } from "./data";
import { Header } from "./header";
import { HeadwayLogo, InstagramIcon, LinkedInIcon, NumberBullet, XIcon } from "./icons";
import { ProvidersSection } from "./providers";
import { HeroSearchForm, ZipSearch } from "./search-form";
import { StickyFindCare } from "./sticky-bar";
import { btn, Eyebrow, Heading } from "./ui";

function Hero() {
  return (
    <section className="relative bg-hw-hero">
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-8 pt-2 tablet:pb-14 tablet:pt-6">
        <div className="flex w-full flex-col tablet:flex-row tablet:items-stretch tablet:justify-between tablet:gap-8">
          <div className="flex w-full shrink-0 grow-0 flex-col gap-8 tablet:basis-[600px] tablet:py-8">
            <div className="flex flex-col gap-4">
              <h1 className="font-honey text-[40px] font-normal leading-[44px] tracking-[-0.02em] text-hw-text tablet:text-[64px] tablet:leading-[64px]">
                Care that’s personal.
                <br />
                Progress that’s real.
              </h1>
              <p className="font-grotesk text-[18px] leading-6 text-hw-text">
                The most personal way to get mental health care. Built around who you are and what you’re going
                through, so progress finally feels possible.
              </p>
            </div>
            <HeroSearchForm />
          </div>
          <div className="hidden desktop:block">
            <Image
              src={images.hero}
              alt="Therapist and patient in a therapy session"
              width={456}
              height={400}
              priority
              className="h-[400px] w-[456px] rounded-[8px] object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="bg-white px-4 py-16 tablet:px-16">
      <div className="mx-auto flex max-w-[896px] flex-col items-center text-center">
        <Eyebrow>Through Headway</Eyebrow>
        <Heading className="mt-0">Millions have found support</Heading>
      </div>
      <div className="mx-auto mt-12 grid max-w-[896px] items-center gap-12 tablet:grid-cols-2">
        <Image
          src={images.watering}
          alt="Therapist session"
          width={360}
          height={360}
          className="mx-auto size-[300px] object-contain tablet:size-[360px]"
        />
        <dl className="flex flex-col">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex items-center gap-6 py-6 ${i > 0 ? "border-t border-hw-card-border" : "pt-0"}`}>
              <div className="w-[148px] shrink-0">
                <dt className="font-honey text-[48px] leading-[48px] tracking-[-0.02em] text-hw-text">{s.value}</dt>
                <dd className="mt-1 font-grotesk text-[16px] font-medium leading-[22px] text-hw-text">{s.label}</dd>
              </div>
              <dd className="font-grotesk text-[16px] leading-[22px] text-hw-text">{s.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mx-auto mt-12 max-w-[1072px]">
        <Testimonials />
      </div>
      <div className="mt-12 flex justify-center">
        <a href="https://care.headway.co/search" className={btn.primary}>
          Find your provider
        </a>
      </div>
    </section>
  );
}

function ImageSplit({
  image,
  alt,
  width,
  height,
  children,
}: {
  image: string;
  alt: string;
  width: number;
  height: number;
  children: React.ReactNode;
}) {
  return (
    <div className="grid w-full grid-cols-1 items-center gap-8 tablet:grid-cols-2 tablet:gap-12">
      <Image src={image} alt={alt} width={width} height={height} className="h-auto w-full" />
      <section className="flex flex-col gap-4">{children}</section>
    </div>
  );
}

function InfoSections() {
  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-32 px-4 pb-16 pt-8">
      <ImageSplit image={images.tea} alt="Two people drinking tea" width={472} height={418}>
        <Eyebrow>Use your insurance</Eyebrow>
        <Heading>See how much you save on sessions</Heading>
        <p className="font-grotesk text-[18px] leading-6 text-hw-text">
          Our average client saves 75% on sessions through Headway. We’ll work with your insurance so you can focus on
          your care, without worrying about cost.
        </p>
        <div className="mt-4">
          <a href="https://care.headway.co/cost-estimator?from=/" className={btn.secondary}>
            Find your price
          </a>
        </div>
      </ImageSplit>

      <section className="flex flex-col gap-4">
        <Eyebrow>Nationwide access</Eyebrow>
        <Heading>Get mental health care, covered by insurance</Heading>
        <p className="font-grotesk text-[18px] leading-6 text-hw-text">
          We partner with 100+ of the nation’s top insurance plans to make sure you can get the affordable care you
          need. Today, our diverse network of providers offer both in-person and{" "}
          <a href="https://headway.co/therapists/online-therapy" className="underline">
            online therapy
          </a>{" "}
          across 57+ languages.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-24 py-8 text-center tablet:grid-cols-3">
          {insurers.map((i) => (
            <div key={i.name} className="font-honey text-[22px] leading-8 tracking-[-0.02em] tablet:text-[28px]" style={{ color: i.color }}>
              {i.name}
            </div>
          ))}
        </div>
      </section>

      <ImageSplit image={images.hiking} alt="Two people hiking." width={472} height={384}>
        <Eyebrow>Getting started</Eyebrow>
        <Heading>How it works</Heading>
        <ol className="mt-4 flex flex-col gap-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-3">
              <h3 className="flex items-center gap-3 font-grotesk text-[16px] font-medium leading-[22px] text-hw-text">
                <NumberBullet n={(i + 1) as 1 | 2 | 3} />
                {s.title}
              </h3>
              <p className="pl-8 font-grotesk text-[18px] leading-6 text-hw-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <ZipSearch className="mt-4" />
      </ImageSplit>

      <section className="relative overflow-hidden rounded-[4px] bg-hw-accent-bg px-6 py-12 text-center desktop:px-[329px]">
        <h2 className="font-honey text-[32px] leading-9 tracking-[-0.02em] text-hw-green-dark">
          Are you a mental health care provider or group practice?
        </h2>
        <p className="mt-4 font-grotesk text-[18px] leading-6 text-hw-green-dark">
          Offer affordable, in-network care without the administrative burden. So you can focus on what matters most.
        </p>
        <a href="https://headway.co/for-providers" className={`${btn.secondary} mt-6`}>
          Learn more
        </a>
      </section>

      <section className="flex flex-col items-center gap-4 text-center">
        <Heading>Find a therapist without the guesswork</Heading>
        <p className="font-grotesk text-[18px] leading-6 text-hw-text">
          Search by specialty, location, and coverage — all in one place.
        </p>
        <ZipSearch centered className="mt-4" />
      </section>

      <p className="-mt-16 font-grotesk text-[14px] leading-[18px] text-hw-text">
        <sup>1</sup> Cost may vary based on your location, age, and insurance coverage.
      </p>
    </div>
  );
}

function Footer() {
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

export function HeadwayHome() {
  return (
    <div className="bg-white font-grotesk text-hw-text">
      <Header />
      <main>
        <Hero />
        <div className="bg-[linear-gradient(#f0f9f5_29px,#f8f8f8_727px)] pb-16">
          <ProvidersSection />
        </div>
        <StatsSection />
        <Topics />
        <InfoSections />
      </main>
      <Footer />
      <StickyFindCare />
    </div>
  );
}
