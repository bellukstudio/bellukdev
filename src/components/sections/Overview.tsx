import { getProfile } from "@/services/profile.service";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Compass, Lightbulb, Workflow } from "lucide-react";

export async function Overview() {
  const { data: profile } = await getProfile();
  if (!profile) return null;
  return (
    <section id="overview" className="portfolio-section">
      <div className="section-shell">
        <SectionHeading eyebrow="01 / The person behind the code" title="Beyond the interface." />
        <div className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
          <div className="hero-glass relative overflow-hidden rounded-[2rem] p-7 md:p-10">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-400/[0.08] blur-3xl"/>
            <p className="relative max-w-3xl text-lg leading-9 text-slate-200 md:text-2xl md:leading-[1.8]">{profile.overview}</p>
            <div className="mt-9 flex items-center gap-3 font-mono text-[10px] tracking-[.18em] text-cyan-200/65"><span className="h-px w-8 bg-cyan-300/60"/> APPROACH · BUILD · ITERATE</div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {[{icon:Compass,title:"Curiosity",desc:"Exploring better ways to solve real problems."},{icon:Lightbulb,title:"Creativity",desc:"Turning ideas into useful digital products."},{icon:Workflow,title:"Engineering",desc:"Building maintainable and thoughtful systems."}].map(({icon:Icon,title,desc},index)=>(
              <div key={title} className="hero-glass flex items-center gap-4 rounded-2xl p-5 transition-transform duration-300 hover:translate-x-1">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/[0.07] text-cyan-200"><Icon size={21}/></div>
                <div><p className="font-display text-sm text-white">{title}</p><p className="mt-1 text-xs leading-5 text-slate-400">{desc}</p></div>
                <span className="ml-auto self-start font-mono text-[10px] text-slate-600">0{index+1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}