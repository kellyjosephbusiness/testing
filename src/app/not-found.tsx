import Image from "next/image";
import { Search } from "lucide-react";
import { illus, routes } from "@/components/sites/best-senior-living/data";
import { Footer } from "@/components/sites/best-senior-living/footer";
import { Header } from "@/components/sites/best-senior-living/header";

export default function NotFound() {
  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main className="mx-auto flex w-full max-w-[720px] flex-col items-center gap-5 px-4 pb-24 pt-16 text-center">
        <Image src={illus("spot-faq")} alt="" width={240} height={180} className="h-auto w-[220px] mix-blend-multiply" />
        <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-bs-green">Page not found</p>
        <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.02em] tablet:text-[40px] tablet:leading-[46px]">We couldn’t find that page</h1>
        <p className="text-[17px] leading-7 text-bs-muted">
          The link may be old, or the community may have closed or changed its name. Try searching for it.
        </p>
        <form action={routes.searchName} method="get" role="search" className="flex w-full max-w-[520px] gap-2">
          <label className="flex h-[52px] flex-1 items-center gap-3 rounded-[4px] border border-bs-input-border px-4 text-left focus-within:outline-2 focus-within:outline-bs-green">
            <Search size={18} className="text-bs-muted" />
            <span className="sr-only">Community name</span>
            <input name="q" placeholder="Community name" className="h-full w-full bg-transparent text-[16px] outline-none" />
          </label>
          <button type="submit" className="h-[52px] cursor-pointer rounded-[4px] bg-bs-dark px-5 text-[16px] font-medium text-white hover:bg-black">
            Search
          </button>
        </form>
        <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px]">
          <a href={routes.home} className="underline">Home</a>
          <a href={routes.search} className="underline">Search by ZIP code</a>
          <a href={routes.allCareTypes} className="underline">Care types</a>
          <a href={routes.resources} className="underline">Guides</a>
          <a href={routes.help} className="underline">Help center</a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
