import { cn } from "@/utils/cn";
import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "ghost";
  children: ReactNode;
  className?: string;
  target?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({ href, variant = "primary", children, className, target, type = "button", disabled, onClick }: ButtonProps) {
  const styles = cn(
    "inline-flex items-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-semibold tracking-wide transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244de0]",
    variant === "primary" && "portfolio-button-primary border border-[#171916] bg-[#171916] text-white shadow-[0_8px_20px_rgba(23,25,22,.14)] hover:-translate-y-0.5 hover:bg-[#244de0] hover:border-[#244de0]",
    variant === "ghost" && "border border-black/15 bg-white/45 text-[#30352e] hover:-translate-y-0.5 hover:border-[#244de0]/40 hover:bg-white/80 hover:text-[#244de0]",
    className
  );
  if (href) return <Link href={href} target={target} className={styles}>{children}</Link>;
  return <button type={type} disabled={disabled} onClick={onClick} className={styles}>{children}</button>;
}