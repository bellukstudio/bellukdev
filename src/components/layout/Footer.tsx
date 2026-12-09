import Link from "next/link";

export function Footer() {
  return (
    <footer className="portfolio-footer border-t border-black/10 bg-[#e9e4da] px-6 py-9">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <Link href="#hero" className="font-display text-sm font-bold tracking-tight text-[#171916]">LUKMAN<span className="text-[#244de0]">.DEV</span></Link>
        <p className="font-mono text-center text-[9px] tracking-[.12em] text-[#686c63]">DESIGNED WITH INTENTION · BUILT WITH CODE · {new Date().getFullYear()}</p>
        <Link href="#hero" className="font-mono text-[10px] text-[#686c63] transition-colors hover:text-[#244de0]">BACK TO TOP ↑</Link>
      </div>
    </footer>
  );
}
