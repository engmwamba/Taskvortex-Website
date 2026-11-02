import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
export function PageHero({ label, title, description }: { label: string; title: string; description: string }) {
  return <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(ellipse_at_80%_0%,rgba(21,126,255,.23),transparent_52%),linear-gradient(135deg,#0c1438,#070c28)] py-20 sm:py-24"><div className="shell relative z-10 text-center"><span className="eyebrow">{label}</span><h1 className="mx-auto mt-5 max-w-[900px] text-4xl font-extrabold tracking-[-.04em] sm:text-5xl lg:text-6xl">{title}</h1><p className="mx-auto mt-5 max-w-[650px] text-[15px] leading-7 text-quiet">{description}</p><div className="mt-7 flex items-center justify-center gap-2 text-xs text-quiet"><Link href="/" className="inline-flex items-center gap-1.5 hover:text-cyan"><Home size={14}/> Home</Link><ChevronRight size={14}/><span className="text-cyan">{title}</span></div></div></section>;
}
