import Image from "next/image";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-[1.6rem]">
      <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.08] bg-slate-900/80">
        {project.image ? (
          <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
        ) : (
          <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(34,211,238,.12),transparent_65%)] font-mono text-xs text-white/30">PROJECT PREVIEW</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080d16] via-transparent to-transparent"/>
        <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/35 px-3 py-1 font-mono text-[9px] tracking-[.15em] text-cyan-100 backdrop-blur-md">{project.featured ? "FEATURED PROJECT" : "SELECTED WORK"}</span>
        <ArrowUpRight className="absolute bottom-4 right-5 text-white/70" size={20}/>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg leading-snug text-white">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">{project.description}</p>
        {project.techStack.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{project.techStack.map((tech) => <span key={tech} className="rounded-full border border-cyan-300/15 bg-cyan-300/[0.05] px-3 py-1 font-mono text-[10px] text-cyan-100/75">{tech}</span>)}</div>}
        <div className="mt-6 flex gap-5 border-t border-white/[0.08] pt-4">
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-slate-400 transition-colors hover:text-cyan-200"><Github size={14}/> Source code</a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-slate-400 transition-colors hover:text-cyan-200"><ExternalLink size={14}/> Live preview</a>}
        </div>
      </div>
    </Card>
  );
}