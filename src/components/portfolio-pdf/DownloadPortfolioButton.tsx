"use client";

import { useState } from "react";
import { jsPDF } from "jspdf";
import { FileDown, Loader2 } from "lucide-react";
import type { Experience, Profile, Project, Skill } from "@/types";

type Props = {
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
};

const MARGIN = 18;
const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const ACCENT = [36, 77, 224] as const;
const INK = [20, 20, 20] as const;
const MUTED = [95, 95, 95] as const;

function formatDate(date: string | null) {
  if (!date) return "Present";
  return new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function DownloadPortfolioButton({ profile, skills, projects, experiences }: Props) {
  const [isGenerating, setIsGenerating] = useState(false);

  async function handleDownload() {
    setIsGenerating(true);
    try {
      const doc = new jsPDF({ unit: "mm", format: "a4" });
      let y = MARGIN;
      const ensureSpace = (next: number) => {
        if (y + next > PAGE_HEIGHT - MARGIN) {
          doc.addPage();
          y = MARGIN;
        }
      };
      const heading = (text: string) => {
        ensureSpace(12);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(...INK);
        doc.text(text, MARGIN, y);
        y += 2;
        doc.setDrawColor(...ACCENT);
        doc.setLineWidth(0.5);
        doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
        y += 7;
      };
      const paragraph = (text: string, size = 10, color: readonly [number, number, number] = MUTED) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(size);
        doc.setTextColor(...color);
        const lines: string[] = doc.splitTextToSize(text, CONTENT_WIDTH);
        for (const line of lines) {
          ensureSpace(6);
          doc.text(line, MARGIN, y);
          y += 5.5;
        }
      };

      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(...INK);
      doc.text(profile.name, MARGIN, y);
      y += 9;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(13);
      doc.setTextColor(...ACCENT);
      doc.text(profile.title, MARGIN, y);
      y += 7;
      const contactBits = [profile.email, profile.github, profile.linkedin].filter(Boolean) as string[];
      if (contactBits.length) {
        doc.setFontSize(9.5);
        doc.setTextColor(...MUTED);
        doc.text(contactBits.join("   |   "), MARGIN, y);
        y += 8;
      } else y += 4;

      if (profile.overview) { heading("Overview"); paragraph(profile.overview); y += 4; }
      if (skills.length) { heading("Skills"); paragraph(skills.map((s) => s.name).join("  ·  ")); y += 4; }
      if (experiences.length) {
        heading("Experience");
        experiences.forEach((exp) => {
          ensureSpace(10);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(11);
          doc.setTextColor(...INK);
          doc.text(`${exp.position} · ${exp.company}`, MARGIN, y);
          y += 5;
          doc.setFont("helvetica", "italic");
          doc.setFontSize(9);
          doc.setTextColor(...ACCENT);
          doc.text(`${formatDate(exp.startDate)} — ${formatDate(exp.endDate)}`, MARGIN, y);
          y += 5.5;
          paragraph(exp.description, 9.5);
          y += 4;
        });
      }
      if (projects.length) {
        heading("Projects");
        projects.forEach((project) => {
          ensureSpace(10);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(11);
          doc.setTextColor(...INK);
          doc.text(project.title, MARGIN, y);
          y += 5.5;
          paragraph(project.description, 9.5);
          if (project.techStack.length) paragraph(`Tech: ${project.techStack.join(", ")}`, 8.5, ACCENT);
          const links = [project.github, project.demo].filter(Boolean) as string[];
          if (links.length) paragraph(links.join("   |   "), 8.5);
          y += 4;
        });
      }
      doc.save(`${profile.name.toLowerCase().replace(/\\s+/g, "-")}-portfolio.pdf`);
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={isGenerating}
      aria-label={isGenerating ? "Generating portfolio PDF" : "Download portfolio PDF"}
      className="portfolio-download-fab"
    >
      <span className="portfolio-download-icon" aria-hidden="true">
        {isGenerating ? <Loader2 size={19} className="animate-spin" /> : <FileDown size={19} />}
      </span>
      <span>{isGenerating ? "Preparing PDF…" : "Download Portfolio PDF"}</span>
    </button>
  );
}
