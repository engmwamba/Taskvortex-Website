"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { demoStats } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
function AnimatedNumber({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.4 });
  const reducedMotion = useReducedMotion();
  const [value,setValue] = useState(0);
  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) { setValue(target); return; }
    let frame = 0;
    const start = performance.now();
    const duration = 1200;
    const tick = (now: number) => { const progress = Math.min((now-start)/duration, 1); const eased = 1 - Math.pow(1-progress, 3); setValue(Math.round(target*eased)); if (progress<1) frame=requestAnimationFrame(tick); };
    frame=requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  },[visible,target,reducedMotion]);
  return <span ref={ref} aria-label={`${target.toLocaleString("en-US")}`} aria-live="off">{value.toLocaleString("en-US")}</span>;
}
export function Stats() {
  return <section className="section relative overflow-hidden bg-[#0c1536]"><div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(23,111,241,.2),transparent_60%)]"/><div className="shell relative"><SectionHeading label="PLATFORM IN NUMBERS" title="Built for a growing community." description="The figures below are illustrative placeholders. Live statistics will only be published when they can be verified." center/><div className="grid grid-cols-2 overflow-hidden rounded-[24px] border border-[#2c4a85] bg-[#12244e]/70 sm:grid-cols-4">{demoStats.map(({ title, value, suffix, icon: Icon }, i) => <div key={title} className={`p-5 text-center sm:p-8 ${i%2===0 ? "border-r border-white/10" : ""} ${i<2 ? "border-b border-white/10 sm:border-b-0" : ""} ${i!==3 ? "sm:border-r" : ""}`}><Icon size={27} className="mx-auto mb-4 text-cyan"/><p className="text-[25px] font-black tracking-tight sm:text-[34px]"><AnimatedNumber target={value}/>{suffix}</p><h3 className="mt-2 text-[12px] font-semibold text-white/90 sm:text-[13px]">{title}</h3><span className="mt-2 block text-[10px] uppercase tracking-wide text-cyan">Demonstration data</span></div>)}</div></div></section>;
}
