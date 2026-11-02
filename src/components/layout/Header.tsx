"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/config/site";

const navItems = [
  { label: "The Work", href: "/#work" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Membership", href: "/#membership" },
  { label: "FAQ", href: "/#faq" },
];
export function Brand({ compact = false }: { compact?: boolean }) {
  const tokens = site.name.trim().split(/\s+/);
  const highlight = tokens.pop() || site.name;
  const prefix = tokens.join(" ");
  return <Link href="/" className="group inline-flex shrink-0 items-center gap-2.5" aria-label={`${site.name} homepage`}>
    <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M4 12C13 1 22 4 31 4L23 12C16 12 11 15 8 19L4 12Z" fill="#35C9F5"/><path d="M8 23C16 12 24 14 35 13L28 22C22 21 16 25 13 31L8 23Z" fill="#149BFF"/><path d="M18 34C24 24 29 25 37 25L31 34H18Z" fill="#60E0FD"/></svg>
    <span className="leading-tight"><span className="block text-[17px] font-extrabold tracking-[-.035em]">{prefix && `${prefix} `}<span className="text-cyan">{highlight}</span></span>{!compact && <span className="block text-[9px] font-medium tracking-[.09em] text-quiet">WORK WITHOUT BOUNDARIES</span>}</span>
  </Link>;
}
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  return <>
    <a href="#main-content" className="sr-only z-[100] rounded bg-electric px-3 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-3">Skip to main content</a>
    <header className="sticky top-0 z-50 border-b border-white/[.075] bg-[#080d2b]/95 backdrop-blur-xl">
      <div className="shell flex h-[76px] items-center justify-between gap-5 lg:h-[86px]">
        <Brand />
        <nav className="hidden items-center gap-7 xl:gap-10 lg:flex" aria-label="Main navigation">
          {navItems.map(item => <Link key={item.label} href={item.href} className="text-[13px] font-semibold text-[#d7e1f8] transition-colors hover:text-cyan">{item.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="rounded-lg border border-white/30 px-5 py-2.5 text-[13px] font-semibold text-white transition hover:border-cyan hover:bg-white/5">Login</Link>
          <Link href="/register" className="inline-flex items-center gap-1.5 rounded-lg bg-electric px-5 py-2.5 text-[13px] font-bold shadow-blue transition hover:bg-cyan">Register <ArrowUpRight size={15}/></Link>
        </div>
        <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 lg:hidden" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-controls="mobile-menu" aria-expanded={menuOpen}>{menuOpen ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
      <AnimatePresence initial={false}>
        {menuOpen && <motion.nav id="mobile-menu" key="menu" initial={reducedMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={reducedMotion ? undefined : { opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden border-t border-white/10 bg-base lg:hidden" aria-label="Mobile navigation"><div className="shell flex flex-col gap-1 py-4">
          {navItems.map(item => <Link onClick={() => setMenuOpen(false)} key={item.label} href={item.href} className="rounded-lg px-3 py-3 text-sm font-semibold text-white/90 hover:bg-white/10">{item.label}</Link>)}
          <div className="mt-2 grid grid-cols-2 gap-3"><Link onClick={() => setMenuOpen(false)} href="/login" className="btn-outline text-center">Login</Link><Link onClick={() => setMenuOpen(false)} href="/register" className="btn-primary">Register</Link></div>
          {pathname !== "/" && <p className="px-3 pt-3 text-xs text-quiet">Use the navigation links to explore the homepage sections.</p>}
        </div></motion.nav>}
      </AnimatePresence>
    </header>
  </>;
}
