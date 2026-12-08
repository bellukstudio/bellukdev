import { getProfile } from "@/services/profile.service";
import { HeroContent } from "@/components/sections/hero/HeroContent";
import { HeroImage } from "@/components/sections/hero/HeroImage";
import { HeroButtons } from "@/components/sections/hero/HeroButtons";
import { HeroScene } from "@/components/sections/hero/HeroScene";
import { ScrollIndicator } from "@/components/sections/hero/ScrollIndicator";

export async function Hero() {
  const { data: profile, error } = await getProfile();

  if (error || !profile) {
    return (
      <section className="relative flex min-h-screen items-center justify-center px-6">
        <p className="font-mono text-neon-green/70">
          {"> profile not found. seed the `profiles` table in Supabase."}
        </p>
      </section>
    );
  }

  return (
    <section id="hero" className="hero-section relative flex min-h-[92vh] items-center overflow-hidden px-6 pb-20 pt-28 md:min-h-screen">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
        <div className="order-2 lg:order-1">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.06] px-4 py-2 text-xs font-medium tracking-[0.18em] text-emerald-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_12px_#6ee7b7]" />
            AVAILABLE FOR OPPORTUNITIES
          </div>
          <HeroContent profile={profile} />
          <HeroButtons profile={profile} />
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs tracking-[0.16em] text-white/40">
            <span>BASED IN INDONESIA</span>
            <span>SOFTWARE ENGINEER</span>
            <span>BUILDING FOR THE WEB</span>
          </div>
        </div>
        <div className="relative order-1 mx-auto flex aspect-square w-full max-w-[560px] items-center justify-center lg:order-2">
          <div className="hero-orbit-glow absolute inset-[12%] rounded-full" />
          <HeroScene />
          <div className="absolute bottom-[8%] left-[2%] z-10 hidden rounded-2xl border border-white/10 bg-[#08121b]/80 px-4 py-3 shadow-2xl backdrop-blur-xl sm:block">
            <p className="text-[10px] tracking-[0.2em] text-cyan-200/60">CURRENT FOCUS</p>
            <p className="mt-1 text-sm font-medium text-white">Crafting digital experiences</p>
          </div>
          <div className="absolute right-[1%] top-[15%] z-10 hidden rounded-2xl border border-white/10 bg-[#08121b]/80 px-4 py-3 shadow-2xl backdrop-blur-xl sm:block">
            <p className="text-[10px] tracking-[0.2em] text-violet-200/60">STACK</p>
            <p className="mt-1 text-sm font-medium text-white">Mobile · Web · Backend</p>
          </div>
          <div className="absolute z-20 bottom-[14%] right-[10%]">
            <HeroImage src={profile.photo} alt={profile.name} />
          </div>
        </div>
      </div>
      <ScrollIndicator />
    </section>
  );
}