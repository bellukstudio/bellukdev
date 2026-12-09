import Image from "next/image";
import { getExperiences } from "@/services/experience.service";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BriefcaseBusiness } from "lucide-react";

function formatDate(date: string | null) {
  if (!date) return "Present";
  return new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}
type DescriptionBlock = { heading: string | null; lines: string[] };
function parseDescription(description: string): DescriptionBlock[] {
  const lines = description.split("\n").map((line) => line.trim()).filter(Boolean);
  const blocks: DescriptionBlock[] = [];
  let current: DescriptionBlock | null = null;
  for (const line of lines) {
    const headingMatch = line.match(/^#{1,6}\s*(.+)$/);
    if (headingMatch) { current = { heading: headingMatch[1].replace(/:$/, "").trim(), lines: [] }; blocks.push(current); }
    else if (current) current.lines.push(line);
    else { current = { heading: null, lines: [line] }; blocks.push(current); }
  }
  return blocks;
}
function ExperienceDescription({ description }: { description: string }) {
  return <div className="experience-description mt-4 space-y-4">{parseDescription(description).map((block,index)=><div key={index}>
    {block.heading && <h4 className="experience-description-heading font-mono text-xs font-semibold uppercase tracking-wider">{block.heading}</h4>}
    {block.lines.length > 1 ? <ul className="experience-description-list mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed">{block.lines.map((line,i)=><li className="experience-description-copy" key={i}>{line}</li>)}</ul> : <p className="experience-description-copy mt-2 text-sm leading-7">{block.lines[0]}</p>}
  </div>)}</div>;
}
export async function ExperienceTimeline() {
  const { data: experiences } = await getExperiences();
  return (
    <section id="experience" className="portfolio-section">
      <div className="section-shell max-w-5xl">
        <SectionHeading eyebrow="04 / The journey" title="Experience in motion." />
        {!experiences || experiences.length === 0 ? <p className="font-mono text-sm text-white/40">{"> no experience yet. add rows to the experiences table."}</p> : (
          <ol className="relative ml-3 border-l border-cyan-300/20 pl-8 md:ml-8 md:pl-12">
            {experiences.map((exp,index)=>(
              <li key={exp.id} className="relative mb-8 last:mb-0">
                <span className="absolute -left-[41px] top-7 grid h-5 w-5 place-items-center rounded-full border border-cyan-200/40 bg-[#07111d] shadow-[0_0_25px_rgba(34,211,238,.25)] md:-left-[57px]"><span className="h-1.5 w-1.5 rounded-full bg-cyan-200"/></span>
                <div className="hero-glass rounded-[1.5rem] p-6 md:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-center gap-4">
                      {exp.logo ? <div className="experience-logo-frame relative h-12 w-12 shrink-0 overflow-hidden rounded-xl"><Image src={exp.logo} alt={exp.company} fill className="object-contain p-1"/></div> : <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cyan-200/15 bg-cyan-200/[0.06] text-cyan-200"><BriefcaseBusiness size={20}/></div>}
                      <div><h3 className="experience-role font-display text-base md:text-lg">{exp.position}</h3><p className="experience-company mt-1 text-sm">{exp.company}</p></div>
                    </div>
                    <span className="experience-date w-fit rounded-full border border-violet-300/20 bg-violet-300/[0.06] px-3 py-1.5 font-mono text-[10px]">{formatDate(exp.startDate)} — {formatDate(exp.endDate)}</span>
                  </div>
                  <div className="mt-5 border-t border-white/[0.08] pt-2"><ExperienceDescription description={exp.description}/></div>
                </div>
                <span className="experience-index absolute -left-[40px] top-1 font-mono text-[9px] text-slate-600 md:-left-[56px]">0{index+1}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}