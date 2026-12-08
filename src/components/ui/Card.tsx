import { cn } from "@/utils/cn";
import type { ReactNode } from "react";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-slate-950/55 shadow-[0_16px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl",
        "transition-all duration-500 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-[0_24px_70px_rgba(34,211,238,0.09)]",
        "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-cyan-200/30 before:to-transparent",
        className
      )}
    >
      {children}
    </div>
  );
}