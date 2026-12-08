import { getProfile } from "@/services/profile.service";
import { HeroContent } from "@/components/sections/hero/HeroContent";
import { HeroImage } from "@/components/sections/hero/HeroImage";
import { HeroButtons } from "@/components/sections/hero/HeroButtons";
import { HeroScene } from "@/components/sections/hero/HeroScene";
import { ScrollIndicator } from "@/components/sections/hero/ScrollIndicator";
import { ArrowDown, Code2, Layers3, Sparkles } from "lucide-react";

export async function Hero() {
  const { data: profile, error } = await getProfile();

  if (error || !profile) {
    return (
      <section className="relative flex min-h-screen items-center justify-center px-6">
        <p className="font-mono text-neon-green/70">{"> profile not found. seed the profiles table in Supabase."}</p>
      </section>
    );
  }

  return (
    <section id="hero" className="hero-section relative flex items-center overflow-hidden px-6 pb-20 pt-28 md:pt-32">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="absolute left-1/2 top-1/2 -z-0 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/[0.06]" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[.92fr_1.08fr]">
        <div className="order-2 lg:order-1">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-4 py-2 text-[10px] font-medium tracking-[.2em] text-emerald-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_12px_#6ee7b7]" />
            AVAILABLE FOR OPPORTUNITIES
          </div>
          <HeroContent profile={profile} />
          <HeroButtons profile={profile} />
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-3">
            <div className="hero-glass rounded-2xl p-4"><Code2 className="mb-3 text-cyan-300" size={19}/><p className="text-xs font-semibold text-white">Development</p><p className="mt-1 text-[10px] text-slate-400">Web & mobile</p></div>
            <div className="hero-glass rounded-2xl p-4"><Layers3 className="mb-3 text-violet-300" size={19}/><p className="text-xs font-semibold text-white">Architecture</p><p className="mt-1 text-[10px] text-slate-400">Backend systems</p></div>
            <div className="hero-glass rounded-2xl p-4"><Sparkles className="mb-3 text-cyan-200" size={19}/><p className="text-xs font-semibold text-white">Experience</p><p className="mt-1 text-[10px] text-slate-400">Product focused</p></div>
          </div>
        </div>

        <div className="relative order-1 mx-auto flex aspect-square w-full max-w-[650px] items-center justify-center lg:order-2">
          <div className="hero-orbit-glow absolute inset-[8%] rounded-full" />
          <div className="absolute inset-[7%] rounded-full border border-cyan-200/[0.08] shadow-[inset_0_0_80px_rgba(34,211,238,.04)]" />
          <HeroScene />
          <div className="hero-glass float-orbit absolute left-[1%] top-[18%] z-10 hidden rounded-2xl px-4 py-3 sm:block">
            <p className="font-mono text-[9px] tracking-[.2em] text-cyan-200/65">INTERACTIVE OBJECT</p>
            <p className="mt-1 text-xs font-semibold text-white">Move to explore <span className="text-cyan-300">↗</span></p>
          </div>
          <div className="hero-glass float-orbit absolute bottom-[15%] right-[1%] z-10 hidden rounded-2xl px-4 py-3 sm:block" style={{animationDelay:"-2.4s"}}>
            <p className="font-mono text-[9px] tracking-[.2em] text-violet-200/65">DIGITAL UNIVERSE</p>
            <p className="mt-1 text-xs font-semibold text-white">Ideas into reality</p>
          </div>
          <div className="absolute bottom-[3%] left-[50%] z-20 -translate-x-1/2 scale-[.62] sm:bottom-[7%] sm:left-auto sm:right-[8%] sm:translate-x-0 sm:scale-75">
            <HeroImage src={profile.photo} alt={profile.name} />
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 font-mono text-[9px] tracking-[.25em] text-white/35 md:flex"><ArrowDown size={13}/> SCROLL TO EXPLORE</div>
      <ScrollIndicator />
    </section>
  );
}