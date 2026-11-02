import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, Twitter } from "lucide-react";
import { Brand } from "./Header";
import { site } from "@/config/site";

const groups = [
  { title: "Quick Links", links: [{ text: "The Work", href: "/#work" }, { text: "How It Works", href: "/#how-it-works" }, { text: "Membership", href: "/#membership" }, { text: "FAQ", href: "/#faq" }] },
  { title: "Important Links", links: [{ text: "About the platform", href: "/how-it-works" }, { text: "Announcements", href: "/blog" }, { text: "Privacy Policy", href: "/privacy" }, { text: "Terms & Conditions", href: "/terms" }] },
  { title: "Account Links", links: [{ text: "Login", href: "/login" }, { text: "Register", href: "/register" }, { text: "Browse Work", href: "/jobs" }, { text: "Contact Support", href: "/contact" }] },
];
export function Footer() {
  return <footer className="relative border-t border-white/10 bg-[#050920] pt-16">
    <div className="shell grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.2fr] lg:gap-8">
      <div><Brand /><p className="mt-6 max-w-[280px] text-[13px] leading-7 text-quiet">A thoughtfully designed place to discover digital work, grow practical skills and manage assignments when the platform launches.</p><div className="mt-5 flex gap-2.5" aria-label="Social profiles not yet configured">{[Facebook, Instagram, Twitter, Linkedin].map((Icon,i) => <span key={i} title="Social channel not configured" className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-quiet/65"><Icon size={16} aria-hidden="true"/></span>)}</div><p className="mt-3 text-[11px] text-quiet/70">Social profiles coming soon.</p></div>
      {groups.map(group => <div key={group.title}><h3 className="mb-6 text-[14px] font-bold">{group.title}</h3><ul className="space-y-3.5">{group.links.map(link => <li key={link.href+link.text}><Link className="group inline-flex items-center gap-1 text-[13px] text-quiet transition hover:text-cyan" href={link.href}>{link.text}<ArrowUpRight className="opacity-0 transition group-hover:opacity-100" size={12}/></Link></li>)}</ul></div>)}
      <div><h3 className="mb-6 text-[14px] font-bold">Contact Information</h3><p className="text-[13px] leading-7 text-quiet">Support channels will be published once the platform is ready.</p><Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-cyan"><Mail size={16}/> Contact the team</Link><p className="mt-3 text-[11px] text-quiet/60">No active support mailbox has been configured.</p></div>
    </div>
    <div className="border-t border-white/10"><div className="shell flex flex-col gap-3 py-6 text-[12px] text-quiet sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getUTCFullYear()} {site.name}. All rights reserved. <span className="ml-1 text-cyan/80">Demonstration website.</span></p><div className="flex gap-5"><Link href="/privacy" className="hover:text-white">Privacy Policy</Link><Link href="/terms" className="hover:text-white">Terms & Conditions</Link></div></div></div>
  </footer>;
}
