export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-heading">
      <p className="section-kicker">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 md:text-base">A closer look at the craft, tools, and experiences behind the work.</p>
      <div className="section-rule mt-5 h-px w-16 bg-gradient-to-r from-neon-blue to-transparent" />
    </div>
  );
}