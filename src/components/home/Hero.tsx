import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Laptop2, PlayCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return <section className="relative isolate overflow-hidden bg-[#080d2b]">
    <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_18%,rgba(5,106,239,.28),transparent_38%),radial-gradient(circle_at_15%_85%,rgba(19,68,184,.14),transparent_45%)]"/>
    <div className="shell relative grid items-center gap-8 pb-12 pt-14 sm:pt-20 lg:min-h-[670px] lg:grid-cols-[.91fr_1.09fr] lg:gap-4 lg:pb-20 lg:pt-16">
      <Reveal className="relative z-20 max-w-[570px]"><span className="eyebrow"><span className="size-1.5 rounded-full bg-cyan shadow-[0_0_12px_#35c9f5]"/> WORK FROM ANYWHERE</span>
        <h1 className="mt-6 text-[40px] font-extrabold leading-[1.12] tracking-[-.055em] sm:text-[58px] lg:text-[58px] xl:text-[65px]">Turn Your Skills Into <span className="bg-gradient-to-r from-[#45d5ff] via-[#27b2fb] to-[#1885ff] bg-clip-text text-transparent">Real Opportunities.</span></h1>
        <h2 className="mt-5 text-[19px] font-bold leading-snug text-white/95 sm:text-[24px]">Get Paid for the Work You Complete.</h2>
        <p className="mt-5 max-w-[510px] text-[15px] leading-[1.85] text-quiet">Discover flexible online assignments, build your skills, submit quality work, and manage your earnings through one convenient platform.</p>
        <div className="mt-8 flex flex-wrap gap-3.5"><Link href="/register" className="btn-primary group"><span>Start Earning</span><ArrowRight size={17} className="transition group-hover:translate-x-0.5"/></Link><Link href="/#how-it-works" className="btn-outline"><PlayCircle size={19}/> How It Works</Link></div>
        <div className="mt-9 flex flex-wrap gap-4 text-[11px] font-medium text-quiet sm:gap-6 sm:text-xs"><span className="inline-flex items-center gap-2"><ShieldCheck size={17} className="text-cyan"/> Thoughtful safeguards</span><span className="inline-flex items-center gap-2"><Laptop2 size={17} className="text-cyan"/> Flexible work</span><span className="inline-flex items-center gap-2"><CheckCircle2 size={17} className="text-cyan"/> Quality-first process</span></div>
      </Reveal>
      <div className="relative mx-auto w-full max-w-[680px] lg:h-[530px] lg:max-w-none">
        <div className="pointer-events-none absolute -right-16 top-[10%] h-[75%] w-[95%] rounded-full bg-[#0866df]/25 blur-[75px]"/>
        <div className="relative h-[340px] overflow-hidden rounded-[28px] border border-white/10 bg-[#102048] shadow-[0_24px_70px_rgba(0,0,0,.35)] sm:h-[460px] lg:absolute lg:inset-0 lg:h-auto lg:rounded-[40px]">
          <Image src="/images/freelancer-hero.webp" alt="Professional freelancer using a laptop in a warmly lit home office with a vibrant orange chair" fill sizes="(max-width: 768px) 100vw, 54vw" className="object-cover object-[66%_center]" priority />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08102b]/40 via-transparent to-transparent"/>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#07102d]/60 to-transparent"/>
        </div>
        <div className="absolute -bottom-5 left-3 flex items-center gap-3 rounded-2xl border border-white/20 bg-[#0e1940]/85 px-4 py-3 shadow-subtle backdrop-blur-xl sm:bottom-5 lg:-left-7"><span className="flex size-9 items-center justify-center rounded-xl bg-cyan/15"><CheckCircle2 className="text-cyan" size={21}/></span><span><span className="block text-[12px] font-bold">Your work. Your progress.</span><span className="block text-[10px] text-quiet">Built around skill and consistency</span></span></div>
      </div>
    </div>
  </section>;
}
