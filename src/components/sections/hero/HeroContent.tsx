import type { Profile } from "@/types";

export function HeroContent({ profile }: { profile: Profile }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[.18em] text-blue-700">Independent mind. Engineering mindset.</p>
      <h1 className="font-display text-[clamp(3.2rem,7vw,6.8rem)] font-bold leading-[.94] tracking-[-.075em] text-[#171916]">
        Hello,<br/>I&apos;m <span className="hero-name-gradient">{profile.name}</span><span className="text-[#f06b3d]">.</span>
      </h1>
      <p className="mt-7 max-w-xl font-display text-xl font-medium leading-snug text-[#41463e] md:text-2xl">{profile.title}</p>
      <p className="mt-5 max-w-lg text-base leading-8 text-[#686c63] md:text-lg">{profile.overview}</p>
    </div>
  );
}