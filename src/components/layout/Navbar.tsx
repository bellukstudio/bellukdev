import Link from "next/link";
import { SITE } from "@/constants/site";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="portfolio-nav mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3 md:px-7">
        <Link href="#hero" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#244de0] font-display text-sm font-bold text-white shadow-[0_5px_15px_rgba(36,77,224,.25)]">L.</span>
          <span className="font-display text-sm font-bold tracking-[-.04em] text-[#171916]">LUKMAN<span className="text-[#244de0]">.DEV</span></span>
        </Link>
        <ul className="hidden items-center gap-7 md:flex">
          {SITE.navLinks.map((link)=><li key={link.href}><Link href={link.href} className="portfolio-nav-link font-mono text-[10px] font-medium tracking-[.06em]">{link.label}</Link></li>)}
        </ul>
        <Link href="#contact" className="rounded-xl bg-[#171916] px-4 py-2.5 font-mono text-[10px] font-medium tracking-wider text-white transition-transform hover:-translate-y-0.5">LET&apos;S TALK ↗</Link>
      </nav>
    </header>
  );
}