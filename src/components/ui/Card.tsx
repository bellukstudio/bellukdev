"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    cardRef.current.style.setProperty("--pointer-x", `${x * 100}%`);
    cardRef.current.style.setProperty("--pointer-y", `${y * 100}%`);
    cardRef.current.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-5px)`;
  }

  function resetTilt() {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0)";
  }

  return (
    <div ref={cardRef} onPointerMove={handlePointerMove} onPointerLeave={resetTilt}
      className={cn("portfolio-card group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-slate-950/55 shadow-[0_16px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl", className)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-cyan-200/40 to-transparent" />
      {children}
    </div>
  );
}