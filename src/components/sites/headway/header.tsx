"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { menuGroups } from "./data";
import { CaretDownIcon, CloseIcon, HeadwayLogo, MenuIcon, SearchIcon } from "./icons";
import { btn } from "./ui";

const SEARCH_URL = "https://care.headway.co/search";

function NavDropdown({ group }: { group: (typeof menuGroups)[number] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={(e) => setOpen((o) => (e.detail === 0 ? !o : true))}
        onMouseEnter={() => setOpen(true)}
        className="flex h-[46px] cursor-pointer items-center gap-1 rounded-[4px] px-4 font-grotesk text-[16px] text-hw-text hover:bg-hw-subtle"
      >
        {group.title}
        <CaretDownIcon size={12} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul className="absolute left-0 top-full z-20 min-w-[220px] rounded-[8px] border border-hw-card-border bg-white py-2 shadow-hw-raised">
          {group.links.map(([label, href]) => (
            <li key={label}>
              <a href={href} className="block px-4 py-[11px] font-grotesk text-[14px] leading-[18px] text-hw-text hover:bg-hw-subtle">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tip, setTip] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setTip(false), 4000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-hw-btn-border bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-2 tablet:py-4">
        <a href="https://headway.co/" aria-label="Headway" className="flex w-[160px] flex-col justify-center">
          <HeadwayLogo className="h-[31px] w-[160px]" />
        </a>

        <div className="flex items-center justify-end">
          <nav aria-label="Main" className="mr-4 hidden items-center desktop:flex">
            <a href={SEARCH_URL} className="flex h-[46px] items-center rounded-[4px] px-4 font-grotesk text-[16px] text-hw-text hover:bg-hw-subtle">
              Search providers
            </a>
            {menuGroups.map((g) => (
              <NavDropdown key={g.title} group={g} />
            ))}
          </nav>

          <div className="hidden items-center gap-2 tablet:flex">
            <a href="https://care.headway.co/" className={btn.secondary}>
              My portal
            </a>
            <a href="https://headway.co/for-providers#get-started" className={btn.primary}>
              Join as a provider
            </a>
          </div>

          <div className="ml-4 flex items-center gap-2 desktop:hidden">
            <div className="relative">
              <a
                href={SEARCH_URL}
                aria-label="Search by provider name"
                className="flex size-10 items-center justify-center rounded-full text-hw-text hover:bg-hw-subtle"
              >
                <SearchIcon size={20} />
              </a>
              {tip && (
                <div
                  role="tooltip"
                  className="absolute right-[-48px] top-[calc(100%+8px)] z-40 w-[194px] rounded-[4px] bg-[#353535] px-3 py-[6px] text-center font-grotesk text-[14px] leading-[18px] text-white"
                >
                  <span className="absolute right-[60px] top-[-6px] size-3 rotate-45 bg-[#353535]" />
                  Have a provider in mind? Search them by name.
                </div>
              )}
            </div>
            <button
              type="button"
              aria-label="Open Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full text-hw-text hover:bg-hw-subtle"
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 desktop:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            aria-label="Close menu backdrop"
            className="absolute inset-0 bg-black/40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-[400px] flex-col overflow-y-auto bg-white">
            <div className="flex items-center justify-between border-b border-hw-btn-border px-6 py-2">
              <HeadwayLogo className="h-[31px] w-[160px]" />
              <button
                type="button"
                aria-label="Close Menu"
                onClick={() => setMenuOpen(false)}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full text-hw-text hover:bg-hw-subtle"
              >
                <CloseIcon size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-6 px-6 py-6">
              {menuGroups.map((g) => (
                <div key={g.title}>
                  <p className="mb-2 font-grotesk text-[13px] font-medium uppercase tracking-[0.08em] text-hw-muted">
                    {g.title}
                  </p>
                  <ul>
                    {g.links.map(([label, href]) => (
                      <li key={label}>
                        <a href={href} className="block py-2 font-grotesk text-[16px] text-hw-text hover:underline">
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="flex flex-col gap-2 tablet:hidden">
                <a href="https://care.headway.co/" className={btn.secondary}>
                  My portal
                </a>
                <a href="https://headway.co/for-providers#get-started" className={btn.primary}>
                  Join as a provider
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
