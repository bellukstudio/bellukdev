"use client";

import Image from "next/image";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-[22px]">
      <div className="project-cover relative w-full overflow-hidden">
        <div className="project-cover-backdrop" aria-hidden="true">
          {project.image && (
            <Image src={project.image} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw" className="project-cover-backdrop-image" />
          )}
        </div>
        <div className="project-cover-inner relative flex h-full w-full items-center justify-center">
          {project.image ? (
            <Image
              src={project.image}
              alt={`Cover ${project.title}`}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
              className="project-cover-image"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 font-mono text-xs tracking-[.18em] text-[#777b72]">
              <span className="text-3xl font-display font-bold text-[#244de0]">L.</span>
              <span>PROJECT PREVIEW</span>
            </div>
          )}
        </div>
        <span className="project-cover-label">
          {project.featured ? "FEATURED PROJECT" : "SELECTED WORK"}
        </span>
        <span className="project-cover-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-[#171916]">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-[#686c63]">{project.description}</p>
        {project.techStack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => <span key={tech} className="project-tech-chip">{tech}</span>)}
          </div>
        )}
        {(project.github || project.demo) && (
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-black/10 pt-4">
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link"><Github size={15} /> Source code</a>}
            {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link"><ExternalLink size={15} /> Live preview</a>}
          </div>
        )}
      </div>
    </Card>
  );
}
