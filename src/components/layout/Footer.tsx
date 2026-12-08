import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] px-6 py-9">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <Link href="#hero" className="font-display text-sm tracking-wide text-white">BELLUK<span className="text-cyan-300">.DEV</span></Link>
        <p className="font-mono text-[10px] tracking-[.12em] text-slate-500">CRAFTED WITH NEXT.JS · THREE.JS · SUPABASE <span className="text-cyan-300">— {new Date().getFullYear()}</span></p>
        <Link href="#hero" className="font-mono text-[10px] text-slate-500 transition-colors hover:text-cyan-200">BACK TO TOP ↑</Link>
      </div>
    </footer>
  );
}