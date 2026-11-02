"use client";
import { useState } from "react";
import { Send, ShieldAlert } from "lucide-react";
import { isValidEmail } from "@/lib/utils";
export function ContactForm() {
  const [values, setValues] = useState({ name:"", email:"", subject:"", message:"" });
  const [notice, setNotice] = useState("");
  const [error, setError] = useState(false);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const valid = values.name.trim().length>=2 && isValidEmail(values.email.trim()) && values.subject.trim().length>=3 && values.message.trim().length>=12;
    setError(!valid);
    setNotice(valid ? "Message fields validated. Demo mode: nothing has been sent or stored; please do not use this form for time-sensitive enquiries." : "Please enter your name, a valid email, a subject and a message of at least 12 characters.");
    if (valid) setValues({ name:"", email:"", subject:"", message:"" });
  }
  return <form onSubmit={submit} noValidate className="card-panel space-y-5 p-6 sm:p-9"><div className="flex items-start gap-2 rounded-xl border border-amber-300/20 bg-amber-200/5 p-4 text-[12px] leading-6 text-amber-100"><ShieldAlert size={18} className="mt-1 shrink-0"/> Demonstration form: no messages are delivered. The support channel is not yet connected.</div>
    <div className="grid gap-5 sm:grid-cols-2"><div><label htmlFor="contact-name" className="text-[13px] font-semibold">Full name</label><input id="contact-name" autoComplete="name" value={values.name} onChange={e=>setValues(v=>({...v,name:e.target.value}))} className="field mt-2" placeholder="Your full name" required/></div><div><label htmlFor="contact-email" className="text-[13px] font-semibold">Email address</label><input id="contact-email" type="email" autoComplete="email" value={values.email} onChange={e=>setValues(v=>({...v,email:e.target.value}))} className="field mt-2" placeholder="you@example.com" required/></div></div>
    <div><label htmlFor="contact-subject" className="text-[13px] font-semibold">Subject</label><input id="contact-subject" value={values.subject} onChange={e=>setValues(v=>({...v,subject:e.target.value}))} className="field mt-2" placeholder="What can we help with?" required/></div>
    <div><label htmlFor="contact-message" className="text-[13px] font-semibold">Message</label><textarea id="contact-message" value={values.message} onChange={e=>setValues(v=>({...v,message:e.target.value}))} className="field mt-2 min-h-[145px] resize-y" placeholder="Tell us a little more..." required/></div>
    <button type="submit" className="btn-primary">Validate Message <Send size={16}/></button><p role={error?"alert":"status"} aria-live="polite" className={`text-[12px] leading-6 ${error?"text-rose-300":"text-cyan"}`}>{notice}</p>
  </form>;
}
