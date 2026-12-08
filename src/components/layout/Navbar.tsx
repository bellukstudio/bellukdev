import Link from "next/link";
import { SITE } from "@/constants/site";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="portfolio-nav mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3 md:px-7">
        <Link href="#hero" className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-cyan-200/25 bg-cyan-200/[0.08] font-mono text-xs font-bold text-cyan-100 shadow-[0_0_22px_rgba(34,211,238,.1)]">&lt;/&gt;</span>
          <span className="font-display text-sm tracking-wide text-white">BELLUK<span className="text-cyan-300">.DEV</span></span>
        </Link>
        <ul className="hidden items-center gap-7 md:flex">
          {SITE.navLinks.map((link) => <li key={link.href}><Link href={link.href} className="portfolio-nav-link font-mono text-[11px] tracking-[.08em] text-slate-400">{link.label}</Link></li>)}
        </ul>
        <Link href="#contact" className="rounded-xl border border-cyan-200/25 bg-cyan-200/[0.08] px-4 py-2 font-mono text-[10px] tracking-wider text-cyan-100 transition-colors hover:bg-cyan-200/[0.15]">LET&apos;S TALK ↗</Link>
      </nav>
    </header>
  );
}