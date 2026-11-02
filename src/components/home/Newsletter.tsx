"use client";
import { useState } from "react";
import { ArrowRight, Mail, Send } from "lucide-react";
import { isValidEmail } from "@/lib/utils";
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState(false);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValidEmail(email.trim())) { setInvalid(true); setMessage("Please enter a valid email address."); return; }
    setInvalid(false); setMessage("Demonstration only: your email was validated but was not stored or subscribed."); setEmail("");
  }
  return <section className="relative overflow-hidden border-y border-white/10 bg-[linear-gradient(108deg,#122f69,#0d1d46)] py-14 sm:py-16"><div className="shell grid gap-8 lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:gap-16"><div className="flex items-start gap-4"><span className="hidden size-14 shrink-0 items-center justify-center rounded-xl border border-cyan/40 bg-cyan/15 text-cyan sm:flex"><Mail size={27}/></span><div><h2 className="text-[26px] font-extrabold tracking-tight sm:text-[32px]">Stay informed, stay ahead.</h2><p className="mt-3 max-w-[520px] text-[13px] leading-7 text-quiet">Get ready for updates on new learning resources and the future launch of available work.</p></div></div><form onSubmit={submit} noValidate><label htmlFor="newsletter-email" className="mb-2 block text-xs font-semibold">Your email address</label><div className="flex flex-col gap-3 sm:flex-row"><input id="newsletter-email" type="email" autoComplete="email" value={email} onChange={e => { setEmail(e.target.value); setMessage(""); setInvalid(false); }} aria-invalid={invalid} aria-describedby="newsletter-message" placeholder="you@example.com" className="field flex-1" required/><button className="btn-primary shrink-0" type="submit">Subscribe <Send size={16}/></button></div><p id="newsletter-message" role="status" aria-live="polite" className={`mt-2 min-h-[24px] text-xs ${invalid ? "text-rose-300" : "text-cyan"}`}>{message || "Demo only — no email addresses are collected or stored."}</p></form></div></section>;
}
