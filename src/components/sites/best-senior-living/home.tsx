import Image from "next/image";
import { searchNear } from "@/lib/listings";
import { Testimonials, Topics } from "./carousels";
import { DEFAULT_ZIP, images, paymentOptions, routes, stats, steps } from "./data";
import { Footer } from "./footer";
import { Header } from "./header";
import { NumberBullet } from "./icons";
import { ProvidersSection } from "./providers";
import { HeroSearchForm, ZipSearch } from "./search-form";
import { StickyFindCare } from "./sticky-bar";
import { btn, Eyebrow, Heading } from "./ui";

function Hero() {
  return (
    <section className="relative bg-bs-hero">
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-8 pt-2 tablet:pb-14 tablet:pt-6">
        <div className="flex w-full flex-col tablet:flex-row tablet:items-stretch tablet:justify-between tablet:gap-8">
          <div className="flex w-full shrink-0 grow-0 flex-col gap-8 tablet:basis-[600px] tablet:py-8">
            <div className="flex flex-col gap-4">
              <h1 className="font-display text-[40px] font-normal leading-[44px] tracking-[-0.02em] text-bs-text tablet:text-[64px] tablet:leading-[64px]">
                Feel right at home.
                <br />
                Care that fits.
              </h1>
              <p className="font-body text-[18px] leading-6 text-bs-text">
                The easiest way to find senior living for someone you love. Compare communities, care and pricing
                near you, with an advisor by your side.
              </p>
            </div>
            <HeroSearchForm />
          </div>
          <div className="hidden desktop:block">
            <Image
              src={images.hero}
              alt="A caregiver and an older woman looking through a photo album together"
              width={456}
              height={400}
              priority
              className="h-[400px] w-[456px] rounded-[8px] object-cover"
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
        <Eyebrow>Built on official data</Eyebrow>
        <Heading className="mt-0">Every listing comes from a public record</Heading>
      </div>
      <div className="mx-auto mt-12 grid max-w-[896px] items-center gap-12 tablet:grid-cols-2">
        <Image
          src={images.watering}
          alt=""
          width={360}
          height={360}
          className="mx-auto size-[300px] rounded-[8px] object-cover tablet:size-[360px]"
        />
        <dl className="flex flex-col">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex items-center gap-6 py-6 ${i > 0 ? "border-t border-bs-card-border" : "pt-0"}`}>
              <div className="w-[148px] shrink-0">
                <dt className="font-display text-[48px] leading-[48px] tracking-[-0.02em] text-bs-text">{s.value}</dt>
                <dd className="mt-1 font-body text-[16px] font-medium leading-[22px] text-bs-text">{s.label}</dd>
              </div>
              <dd className="font-body text-[16px] leading-[22px] text-bs-text">{s.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mx-auto mt-12 max-w-[1072px]">
        <Testimonials />
      </div>
      <div className="mt-12 flex justify-center">
        <a href={routes.search} className={btn.primary}>
          Find a community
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
      <Image src={image} alt={alt} width={width} height={height} className="h-auto w-full rounded-[8px]" />
      <section className="flex flex-col gap-4">{children}</section>
    </div>
  );
}

function InfoSections() {
  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-32 px-4 pb-16 pt-8">
      <ImageSplit image={images.tea} alt="" width={472} height={418}>
        <Eyebrow>Plan your budget</Eyebrow>
        <Heading>See what care could cost</Heading>
        <p className="font-body text-[18px] leading-6 text-bs-text">
          Compare monthly costs for independent living, assisted living and memory care near you, and learn which
          benefits may help your family pay for care.
        </p>
        <div className="mt-4">
          <a href={routes.costEstimator} className={btn.secondary}>
            Find your price
          </a>
        </div>
      </ImageSplit>

      <section className="flex flex-col gap-4">
        <Eyebrow>Ways to pay</Eyebrow>
        <Heading>Senior living options for every budget</Heading>
        <p className="font-body text-[18px] leading-6 text-bs-text">
          Our partner communities work with many ways to pay, so your family can find care that fits your budget.
          Prefer to stay at home? Explore{" "}
          <a href={routes.inHomeCare} className="underline">
            in-home care
          </a>{" "}
          options near you.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-24 py-8 text-center tablet:grid-cols-3">
          {paymentOptions.map((i) => (
            <div key={i.name} className="font-display text-[22px] leading-8 tracking-[-0.02em] tablet:text-[28px]" style={{ color: i.color }}>
              {i.name}
            </div>
          ))}
        </div>
      </section>

      <ImageSplit image={images.hiking} alt="" width={472} height={384}>
        <Eyebrow>Getting started</Eyebrow>
        <Heading>How it works</Heading>
        <ol className="mt-4 flex flex-col gap-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-3">
              <h3 className="flex items-center gap-3 font-body text-[16px] font-medium leading-[22px] text-bs-text">
                <NumberBullet n={(i + 1) as 1 | 2 | 3} />
                {s.title}
              </h3>
              <p className="pl-8 font-body text-[18px] leading-6 text-bs-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <ZipSearch className="mt-4" />
      </ImageSplit>

      <section className="relative overflow-hidden rounded-[4px] bg-bs-accent-bg px-6 py-12 text-center desktop:px-[329px]">
        <h2 className="font-display text-[32px] leading-9 tracking-[-0.02em] text-bs-green-dark">
          Are you a senior living community or care provider?
        </h2>
        <p className="mt-4 font-body text-[18px] leading-6 text-bs-green-dark">
          Reach families searching for care near you. List your community and get qualified tour requests.
        </p>
        <a href={routes.forCommunities} className={`${btn.secondary} mt-6`}>
          Learn more
        </a>
      </section>

      <section className="flex flex-col items-center gap-4 text-center">
        <Heading>Find senior living without the guesswork</Heading>
        <p className="font-body text-[18px] leading-6 text-bs-text">
          Search by care type, location and budget — all in one place.
        </p>
        <ZipSearch centered className="mt-4" />
      </section>

      <p className="-mt-16 font-body text-[14px] leading-[18px] text-bs-text">
        <sup>1</sup> Costs vary by location, care needs and apartment size. Figures shown are placeholders.
      </p>
    </div>
  );
}

export function SeniorLivingHome() {
  return (
    <div className="bg-white font-body text-bs-text">
      <Header />
      <main>
        <Hero />
        <div className="bg-[linear-gradient(#f0f9f5_29px,#f8f8f8_727px)] pb-16">
          <ProvidersSection
            listings={searchNear({ zip: DEFAULT_ZIP, care: "Assisted living", limit: 9 }).listings}
            moreHref={`${routes.searchResults}?zip=${DEFAULT_ZIP}&care=Assisted+living`}
          />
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
