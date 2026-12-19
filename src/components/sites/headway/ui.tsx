import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[4px] border font-grotesk font-medium text-[16px] leading-[22px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hw-green cursor-pointer";

export const btn = {
  primary: cn(base, "border-transparent bg-hw-green px-4 py-[6px] text-white hover:bg-[#084428]"),
  secondary: cn(base, "border-hw-btn-border bg-white px-4 py-[6px] text-hw-text hover:bg-hw-subtle"),
  dark: cn(base, "border-transparent bg-hw-dark px-4 py-[6px] text-white hover:bg-black"),
};

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-grotesk text-[14px] font-bold uppercase leading-[18px] tracking-[0.08em] text-hw-muted",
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
    <Tag className={cn("font-honey text-[28px] font-normal leading-8 tracking-[-0.02em] text-hw-text tablet:text-[32px] tablet:leading-9", className)}>
      {children}
    </Tag>
  );
}
