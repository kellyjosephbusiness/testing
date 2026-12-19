import type { Metadata } from "next";
import { routes } from "@/components/sites/best-senior-living/data";
import { Breadcrumb, Footer } from "@/components/sites/best-senior-living/footer";
import { Header } from "@/components/sites/best-senior-living/header";
import { SavedList } from "@/components/sites/best-senior-living/saved-list";

export const metadata: Metadata = { title: "Your saved communities", robots: { index: false } };

export default function SavedPage() {
  return (
    <div className="bg-white font-body text-bs-text">
      <Header cta={{ label: "Find care", href: routes.search }} />
      <main className="mx-auto w-full max-w-[1200px] px-4 pb-24 pt-8">
        <Breadcrumb items={[{ label: "Home", href: routes.home }, { label: "Saved" }]} />
        <h1 className="mt-6 font-display text-[32px] leading-[38px] tracking-[-0.02em] tablet:text-[40px] tablet:leading-[46px]">Your saved communities</h1>
        <p className="mt-2 max-w-[640px] text-[17px] leading-7 text-bs-muted">
          Compare the places you’ve saved, then ask the ones you like about pricing or a tour. Your list is kept on this device.
        </p>
        <SavedList />
      </main>
      <Footer />
    </div>
  );
}
