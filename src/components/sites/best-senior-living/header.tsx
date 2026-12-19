"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { menuGroups, routes } from "./data";
import { CaretDownIcon, CloseIcon, BrandLogo, MenuIcon, SearchIcon } from "./icons";
import { btn } from "./ui";
import { Heart } from "lucide-react";
import { SavedCount } from "./saved";

const SEARCH_URL = routes.search;

export type HeaderCta = { label: string; href: string };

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
        className="flex h-[46px] cursor-pointer items-center gap-1 rounded-[4px] px-4 font-body text-[16px] text-bs-text hover:bg-bs-subtle"
      >
        {group.title}
        <CaretDownIcon size={12} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul className="absolute left-0 top-full z-20 min-w-[220px] rounded-[8px] border border-bs-card-border bg-white py-2 shadow-bs-raised">
          {group.links.map(([label, href]) => (
            <li key={label}>
              <a href={href} className="block px-4 py-[11px] font-body text-[14px] leading-[18px] text-bs-text hover:bg-bs-subtle">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Header({ cta = { label: "List your community", href: routes.claim } }: { cta?: HeaderCta }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tip, setTip] = useState(false);

  // Show the "search by name" tip once per visitor, not on every page load.
  useEffect(() => {
    const KEY = "bs-search-tip-seen";
    try {
      if (localStorage.getItem(KEY)) return;
      localStorage.setItem(KEY, "1");
    } catch {
      return;
    }
    const show = setTimeout(() => setTip(true), 0);
    const hide = setTimeout(() => setTip(false), 4000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-bs-btn-border bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-2 tablet:py-4">
        <a href={routes.home} aria-label="Best Senior Living Homes home" className="flex flex-col justify-center">
          <BrandLogo />
        </a>

        <div className="flex items-center justify-end">
          <nav aria-label="Main" className="mr-4 hidden items-center desktop:flex">
            <a href={SEARCH_URL} className="flex h-[46px] items-center rounded-[4px] px-4 font-body text-[16px] text-bs-text hover:bg-bs-subtle">
              Search homes
            </a>
            {menuGroups.map((g) => (
              <NavDropdown key={g.title} group={g} />
            ))}
            <a href={routes.searchName} aria-label="Search by community name" title="Search by community name" className="flex size-[46px] items-center justify-center rounded-[4px] hover:bg-bs-subtle">
              <SearchIcon size={20} />
            </a>
          </nav>

          <div className="hidden items-center gap-2 tablet:flex">
            <a href={routes.saved} className={btn.secondary}>
              <Heart size={16} /> Saved
              <SavedCount />
            </a>
            <a href={cta.href} className={btn.primary}>
              {cta.label}
            </a>
          </div>

          <div className="ml-4 flex items-center gap-2 desktop:hidden">
            <div className="relative">
              <a
                href={routes.searchName}
                aria-label="Search by community name"
                className="flex size-10 items-center justify-center rounded-full text-bs-text hover:bg-bs-subtle"
              >
                <SearchIcon size={20} />
              </a>
              {tip && (
                <div
                  role="tooltip"
                  className="absolute right-[-48px] top-[calc(100%+8px)] z-40 w-[194px] rounded-[4px] bg-[#353535] px-3 py-[6px] text-center font-body text-[14px] leading-[18px] text-white"
                >
                  <span className="absolute right-[60px] top-[-6px] size-3 rotate-45 bg-[#353535]" />
                  Have a community in mind? Search it by name.
                </div>
              )}
            </div>
            <button
              type="button"
              aria-label="Open Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full text-bs-text hover:bg-bs-subtle"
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
            <div className="flex items-center justify-between border-b border-bs-btn-border px-6 py-2">
              <BrandLogo />
              <button
                type="button"
                aria-label="Close Menu"
                onClick={() => setMenuOpen(false)}
                className="flex size-10 cursor-pointer items-center justify-center rounded-full text-bs-text hover:bg-bs-subtle"
              >
                <CloseIcon size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-6 px-6 py-6">
              {menuGroups.map((g) => (
                <div key={g.title}>
                  <p className="mb-2 font-body text-[13px] font-medium uppercase tracking-[0.08em] text-bs-muted">
                    {g.title}
                  </p>
                  <ul>
                    {g.links.map(([label, href]) => (
                      <li key={label}>
                        <a href={href} className="block py-2 font-body text-[16px] text-bs-text hover:underline">
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="flex flex-col gap-2 tablet:hidden">
                <a href={routes.saved} className={btn.secondary}>
                  <Heart size={16} /> Saved
                  <SavedCount />
                </a>
                <a href={cta.href} className={btn.primary}>
                  {cta.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
