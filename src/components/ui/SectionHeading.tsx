export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-heading">
      <p className="section-kicker">{eyebrow}</p>
      <h2>{title}</h2>
      <div className="section-rule mt-5 h-px w-16 bg-gradient-to-r from-neon-blue to-transparent" />
    </div>
  );
}