"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { SITE } from "@/constants/site";

export function Navbar() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    setIsDark(next);
    try {
      window.localStorage.setItem("lukman-theme", next ? "dark" : "light");
    } catch {
      // Theme still changes for this session when storage is unavailable.
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="portfolio-nav mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 py-3 md:px-7">
        <Link href="#hero" className="flex shrink-0 items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#244de0] font-display text-sm font-bold text-white shadow-[0_5px_15px_rgba(36,77,224,.25)]">L.</span>
          <span className="font-display text-sm font-bold tracking-[-.04em] text-[#171916]">LUKMAN<span className="text-[#244de0]">.DEV</span></span>
        </Link>
        <ul className="hidden items-center gap-7 md:flex">
          {SITE.navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="portfolio-nav-link font-mono text-[10px] font-medium tracking-[.06em]">{link.label}</Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            title={isDark ? "Light mode" : "Dark mode"}
          >
            {isDark ? <Sun size={17} strokeWidth={1.9} /> : <Moon size={17} strokeWidth={1.9} />}
          </button>
          <Link href="#contact" className="portfolio-nav-cta rounded-xl bg-[#171916] px-3 py-2.5 font-mono text-[10px] font-medium tracking-wider text-white transition-transform hover:-translate-y-0.5 sm:px-4">LET&apos;S TALK ↗</Link>
        </div>
      </nav>
    </header>
  );
}
