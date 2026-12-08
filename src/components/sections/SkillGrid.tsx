import { getSkills } from "@/services/skill.service";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Orbit } from "lucide-react";

export async function SkillGrid() {
  const { data: skills } = await getSkills();
  return (
    <section id="skills" className="portfolio-section">
      <div className="section-shell">
        <SectionHeading eyebrow="02 / The toolkit" title="Tools of the trade." />
        {!skills || skills.length === 0 ? (
          <p className="font-mono text-sm text-white/40">{"> no skills yet. add rows to the skills table."}</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {skills.map((skill,index) => (
              <Card key={skill.id} className="flex min-h-[155px] flex-col items-center justify-center gap-4 rounded-2xl p-5 text-center">
                <div className="relative grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-300/[0.12] to-violet-400/[0.08] shadow-[inset_0_1px_rgba(255,255,255,.08)]">
                  <div className="absolute inset-[-6px] rounded-[20px] border border-cyan-200/10"/>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={skill.icon} alt={skill.name} className="h-9 w-9 object-contain" loading="lazy"/>
                </div>
                <div><span className="block text-sm font-semibold text-slate-100">{skill.name}</span><span className="mt-1 block font-mono text-[9px] tracking-[.16em] text-slate-600">TECH / {String(index+1).padStart(2,"0")}</span></div>
              </Card>
            ))}
          </div>
        )}
        <div className="mt-8 flex items-center gap-2 font-mono text-[10px] tracking-[.18em] text-slate-500"><Orbit size={13} className="text-cyan-300"/> A GROWING ECOSYSTEM OF TECHNOLOGIES</div>
      </div>
    </section>
  );
}