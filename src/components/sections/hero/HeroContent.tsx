import type { Profile } from "@/types";

export function HeroContent({ profile }: { profile: Profile }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-4 font-mono text-sm tracking-[0.22em] text-cyan-300/80">
        {"< hello, world />"}
      </p>
      <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl">
        I&apos;m <span className="hero-name-gradient">{profile.name}</span>
      </h1>
      <p className="mt-5 max-w-xl text-xl font-medium text-cyan-100/90 md:text-2xl">
        {profile.title}
      </p>
      <p className="mt-6 max-w-xl text-base leading-8 text-slate-300/70 md:text-lg">
        {profile.overview}
      </p>
    </div>
  );
}