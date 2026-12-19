import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[4px] border font-body font-medium text-[16px] leading-[22px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bs-green cursor-pointer";

export const btn = {
  primary: cn(base, "border-transparent bg-bs-green px-4 py-[6px] text-white hover:bg-[#084428]"),
  secondary: cn(base, "border-bs-btn-border bg-white px-4 py-[6px] text-bs-text hover:bg-bs-subtle"),
  dark: cn(base, "border-transparent bg-bs-dark px-4 py-[6px] text-white hover:bg-black"),
};

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-body text-[14px] font-bold uppercase leading-[18px] tracking-[0.08em] text-bs-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function Heading({
  children,
  className,
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className={cn("font-display text-[28px] font-normal leading-8 tracking-[-0.02em] text-bs-text tablet:text-[32px] tablet:leading-9", className)}>
      {children}
    </Tag>
  );
}
