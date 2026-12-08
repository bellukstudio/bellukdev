import { getProfile } from "@/services/profile.service";
import { HeroContent } from "@/components/sections/hero/HeroContent";
import { HeroImage } from "@/components/sections/hero/HeroImage";
import { HeroButtons } from "@/components/sections/hero/HeroButtons";
import { HeroScene } from "@/components/sections/hero/HeroScene";
import { ArrowDown, ArrowUpRight, CircleDot } from "lucide-react";

export async function Hero() {
  const { data: profile, error } = await getProfile();
  if (error || !profile) return <section className="flex min-h-screen items-center justify-center px-6"><p className="font-mono text-sm text-slate-500">Profile not found. Please seed the profiles table in Supabase.</p></section>;

  return (
    <section id="hero" className="hero-section relative flex items-center overflow-hidden">
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[.92fr_1.08fr]">
        <div className="order-2 lg:order-1">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/55 px-4 py-2 text-[10px] font-semibold tracking-[.16em] text-slate-600 shadow-sm">
            <CircleDot size={12} className="text-emerald-600"/> OPEN TO COLLABORATION
          </div>
          <HeroContent profile={profile}/>
          <HeroButtons profile={profile}/>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-black/10 pt-6 font-mono text-[10px] tracking-[.12em] text-slate-500">
            <span>BASED IN INDONESIA</span><span>SOFTWARE ENGINEER</span><span>WEB · MOBILE · BACKEND</span>
          </div>
        </div>
        <div className="relative order-1 mx-auto flex aspect-square w-full max-w-[650px] items-center justify-center lg:order-2">
          <div className="hero-orbit-glow"/>
          <div className="absolute inset-[8%] rounded-full border border-blue-900/[0.09]"/>
          <HeroScene/>
          <div className="hero-glass float-orbit absolute left-[2%] top-[18%] z-10 hidden rounded-2xl px-4 py-3 sm:block">
            <p className="font-mono text-[9px] tracking-[.16em] text-slate-500">DESIGN PRINCIPLE</p><p className="mt-1 text-xs font-semibold text-slate-900">Clarity over complexity</p>
          </div>
          <div className="hero-glass float-orbit absolute bottom-[13%] right-[1%] z-10 hidden rounded-2xl px-4 py-3 sm:block" style={{animationDelay:"-3s"}}>
            <p className="font-mono text-[9px] tracking-[.16em] text-slate-500">CURRENT MODE</p><p className="mt-1 text-xs font-semibold text-slate-900">Building useful things ↗</p>
          </div>
          {profile.photo && <div className="absolute bottom-[2%] left-[50%] z-20 -translate-x-1/2 scale-[.58] sm:bottom-[4%] sm:left-auto sm:right-[5%] sm:translate-x-0 sm:scale-[.68]"><HeroImage src={profile.photo} alt={profile.name}/></div>}
        </div>
      </div>
      <a href="#overview" className="absolute bottom-8 left-6 z-20 hidden items-center gap-2 font-mono text-[10px] tracking-[.14em] text-slate-500 transition-colors hover:text-blue-700 md:flex"><ArrowDown size={14}/> SCROLL TO EXPLORE</a>
      <span className="absolute bottom-8 right-8 hidden font-mono text-[10px] text-slate-400 md:block">01 — 05</span>
    </section>
  );
}