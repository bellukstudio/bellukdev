"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  const cardRef=useRef<HTMLDivElement>(null);
  function handlePointerMove(event:PointerEvent<HTMLDivElement>){
    if(event.pointerType!=="mouse"||!cardRef.current)return;
    const rect=cardRef.current.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width,y=(event.clientY-rect.top)/rect.height;
    cardRef.current.style.setProperty("--pointer-x",`${x*100}%`);
    cardRef.current.style.setProperty("--pointer-y",`${y*100}%`);
    cardRef.current.style.transform=`perspective(1000px) rotateX(${(.5-y)*4}deg) rotateY(${(x-.5)*5}deg) translateY(-4px)`;
  }
  function reset(){if(cardRef.current)cardRef.current.style.transform="perspective(1000px) rotateX(0) rotateY(0) translateY(0)";}
  return <div ref={cardRef} onPointerMove={handlePointerMove} onPointerLeave={reset} className={cn("portfolio-card group relative overflow-hidden",className)}>{children}</div>;
}